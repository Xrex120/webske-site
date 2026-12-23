import { geocode } from './geo.js';

const BASE = 'https://api.splose.com/v1';
const COLOURS = ['#0f766e', '#b45309', '#1d4ed8', '#7c3aed', '#be123c', '#0369a1', '#4d7c0f', '#a16207'];

export class SploseError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.name = 'SploseError';
    this.status = status;
  }
}

export function hasApiKey() {
  return Boolean((process.env.SPLOSE_API_KEY || '').trim());
}

async function request(pathname, params = {}) {
  const key = (process.env.SPLOSE_API_KEY || '').trim();
  if (!key) {
    throw new SploseError('No Splose API key is configured yet. Add SPLOSE_API_KEY under Secrets, then sync again.', 400);
  }

  const url = new URL(BASE + pathname);
  for (const [name, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') url.searchParams.set(name, value);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  let response;
  try {
    response = await fetch(url, {
      signal: controller.signal,
      headers: { Authorization: `Bearer ${key}`, Accept: 'application/json' },
    });
  } catch (error) {
    const reason = error.name === 'AbortError' ? 'the request timed out' : error.message;
    throw new SploseError(`Could not reach Splose — ${reason}.`, 502);
  } finally {
    clearTimeout(timer);
  }

  if (response.status === 401) {
    throw new SploseError('Splose rejected the API key (401 Unauthorized). Check the key under Secrets.', 401);
  }
  if (response.status === 429) {
    throw new SploseError('Splose rate limit reached (60 calls per minute). Try again shortly.', 429);
  }
  if (!response.ok) {
    let detail = '';
    try {
      const body = await response.json();
      detail = body?.message || body?.error || '';
    } catch {
      /* non-JSON error body */
    }
    throw new SploseError(`Splose returned ${response.status}${detail ? `: ${detail}` : ''}.`, response.status);
  }
  return response.json();
}

/** Follow Splose pagination (id_gt) until the last page. */
async function pageAll(pathname, params = {}, { maxPages = 30 } = {}) {
  const rows = [];
  let cursor = null;
  for (let page = 0; page < maxPages; page += 1) {
    const body = await request(pathname, cursor ? { ...params, id_gt: cursor } : params);
    const data = Array.isArray(body?.data) ? body.data : [];
    rows.push(...data);
    const lastId = data.length ? data[data.length - 1].id : null;
    if (!body?.links?.nextPage || lastId === null || lastId === undefined) break;
    cursor = lastId;
  }
  return rows;
}

async function post(pathname, body) {
  const key = (process.env.SPLOSE_API_KEY || '').trim();
  if (!key) throw new SploseError('No Splose API key is configured yet.', 400);
  const response = await fetch(BASE + pathname, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  });
  const text = await response.text();
  let parsed = null;
  try {
    parsed = text ? JSON.parse(text) : null;
  } catch {
    parsed = null;
  }
  if (!response.ok) {
    throw new SploseError(`Splose rejected the request (${response.status})${parsed?.message ? `: ${parsed.message}` : ''}.`, response.status);
  }
  return parsed;
}

const idOf = (row) => (row && typeof row === 'object' && row.data && row.data.id ? row.data.id : row?.id);

/**
 * Pull the practice's practitioners, locations, services, patients and
 * appointments from Splose into the local store. Runs sequentially to stay
 * inside Splose's 60 calls/minute rate limit.
 */
export async function sync(db) {
  if (!hasApiKey()) {
    throw new SploseError('No Splose API key is configured yet. Add SPLOSE_API_KEY under Secrets, then sync again.', 400);
  }

  const startedAt = new Date().toISOString();
  const now = Date.now();
  const windowFrom = new Date(now - 90 * 86400000).toISOString();
  const windowTo = new Date(now + 30 * 86400000).toISOString();

  const rawPractitioners = await pageAll('/practitioners');
  const rawLocations = await pageAll('/locations');
  const rawServices = await pageAll('/services');
  const rawPatients = await pageAll('/patients', {}, { maxPages: 10 });
  const rawAppointments = await pageAll('/appointments', { start_gt: windowFrom, start_lt: windowTo }, { maxPages: 30 });

  const activePractitioners = rawPractitioners.filter((p) => !p.archived && !p.deletedAt);
  const practitioners = activePractitioners.map((p, index) => ({
    id: `splose-p-${p.id}`,
    sploseId: p.id,
    firstname: p.firstname || '',
    lastname: p.lastname || '',
    title: p.title || '',
    profession: p.profession || p.roleName || 'Practitioner',
    email: p.email || '',
    colour: COLOURS[index % COLOURS.length],
    // Splose does not expose rosters through the API, so bookings assume Mon–Fri.
    workDays: [1, 2, 3, 4, 5],
    baseSuburb: '',
    baseLat: null,
    baseLng: null,
  }));

  const locations = [];
  for (const raw of rawLocations.filter((l) => !l.archived && !l.deletedAt)) {
    const point = await geocode(
      { suburb: raw.suburb, postcode: raw.postalCode, state: raw.state, address: raw.address },
      { cache: db.geocache },
    );
    locations.push({
      id: `splose-l-${raw.id}`,
      sploseId: raw.id,
      title: raw.title || raw.suburb || `Location ${raw.id}`,
      address: raw.address || '',
      suburb: raw.suburb || '',
      state: raw.state || '',
      postcode: raw.postalCode || '',
      lat: point?.lat ?? null,
      lng: point?.lng ?? null,
      source: 'splose',
    });
  }

  const services = rawServices.filter((s) => !s.archived && !s.deletedAt).map((s) => ({
    id: `splose-s-${s.id}`,
    sploseId: s.id,
    name: s.name || `Service ${s.id}`,
    durationMinutes: Number(s.duration) || 60,
    price: Number(s.price) || null,
  }));

  const patients = rawPatients.map((p) => ({
    id: `splose-pt-${p.id}`,
    sploseId: p.id,
    firstname: p.firstname || '',
    lastname: p.lastname || '',
    email: p.email || '',
    phone: p.phone || '',
    locationId: null,
  }));

  const appointments = rawAppointments
    .filter((a) => !a.deletedAt)
    .map((a) => {
      const patient = a.appointmentPatients?.[0] || null;
      return {
        id: `splose-a-${a.id}`,
        sploseId: a.id,
        practitionerId: a.practitionerId ? `splose-p-${a.practitionerId}` : null,
        locationId: a.locationId ? `splose-l-${a.locationId}` : null,
        patientId: patient?.patientId ? `splose-pt-${patient.patientId}` : null,
        serviceId: a.serviceId ? `splose-s-${a.serviceId}` : null,
        start: a.start,
        end: a.end,
        status: patient?.status || null,
        source: 'splose',
        note: a.note || null,
      };
    })
    .filter((a) => a.practitionerId);

  db.practitioners = practitioners;
  db.locations = locations;
  db.services = services;
  db.patients = patients;
  db.appointments = appointments;
  db.mode = 'live';
  db.splose = {
    lastSyncAt: startedAt,
    counts: {
      practitioners: practitioners.length,
      locations: locations.length,
      services: services.length,
      patients: patients.length,
      appointments: appointments.length,
    },
    lastError: null,
  };

  const missingCoords = locations.filter((l) => !isFinite(l.lat)).length;
  return { ...db.splose, missingCoords };
}

/** Create the patient (and appointment) for a booking in Splose. */
export async function pushBooking(db, booking) {
  if (!hasApiKey()) {
    throw new SploseError('Connect Splose first — no API key is configured.', 400);
  }
  if (booking.sploseAppointmentId) {
    return { alreadySent: true, appointmentId: booking.sploseAppointmentId };
  }

  const practitioner = db.practitioners.find((p) => p.id === booking.practitionerId);
  const service = db.services.find((s) => s.id === booking.serviceId);
  if (!practitioner?.sploseId) throw new SploseError('This booking is not linked to a Splose practitioner. Run a Splose sync first.', 400);
  if (!service?.sploseId) throw new SploseError('This booking is not linked to a Splose service. Run a Splose sync first.', 400);

  const patient = await post('/patients', {
    firstname: booking.client.firstname,
    lastname: booking.client.lastname,
    email: booking.client.email || undefined,
    phone: booking.client.phone || undefined,
    extraInfo: booking.client.notes || undefined,
  });
  const patientId = idOf(patient);
  if (!patientId) throw new SploseError('Splose created the patient but did not return an id.', 502);

  const locationId = booking.sploseLocationId || practitioner.sploseLocationId;
  if (!locationId) throw new SploseError('Pick a Splose location for this booking before sending it.', 400);

  const appointment = await post('/appointments', {
    start: booking.start,
    end: booking.end,
    serviceId: service.sploseId,
    locationId,
    practitionerId: practitioner.sploseId,
    patientId,
    note: booking.client.notes || undefined,
  });
  const appointmentId = idOf(appointment);

  return { patientId, appointmentId, locationId };
}
