import { getDb, mutate, save } from './store.js';
import { seedData } from './seed.js';
import { buildTravelReport } from './travel.js';
import { createBooking, findAvailability, confirmBooking } from './booking.js';
import { hasApiKey, sync as sploseSync, pushBooking, SploseError } from './splose.js';
import { addDays, localDate, localTime, todayLocal, weekdayOf } from './time.js';

const MAX_BODY = 1024 * 100;

function json(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) {
      const error = new Error('Request body too large.');
      error.status = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  if (!chunks.length) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    const error = new Error('Invalid JSON body.');
    error.status = 400;
    throw error;
  }
}

const monthStart = () => `${todayLocal().slice(0, 7)}-01`;

function defaultRange(searchParams) {
  return {
    from: searchParams.get('from') || monthStart(),
    to: searchParams.get('to') || todayLocal(),
  };
}

async function summary(db) {
  const today = todayLocal();
  const todays = db.appointments.filter((a) => localDate(a.start) === today && a.status !== 'Cancelled');
  const weekStart = addDays(today, -weekdayOf(today) + 1);
  const week = db.appointments.filter(
    (a) => localDate(a.start) >= weekStart && localDate(a.start) <= addDays(weekStart, 6) && a.status !== 'Cancelled',
  );
  const travel = buildTravelReport(db, { from: monthStart(), to: today, includeBase: true });

  return {
    mode: db.mode,
    practiceName: db.settings.practiceName,
    today,
    counts: {
      practitioners: db.practitioners.length,
      locations: db.locations.length,
      patients: db.patients.length,
      appointmentsToday: todays.length,
      appointmentsThisWeek: week.length,
      pendingBookings: db.bookings.filter((b) => b.status === 'pending').length,
    },
    kmThisMonth: travel.totals.km,
    costThisMonth: travel.totals.cost,
    splose: {
      connected: hasApiKey(),
      lastSyncAt: db.splose?.lastSyncAt || null,
      lastError: db.splose?.lastError || null,
      counts: db.splose?.counts || null,
    },
    todaySchedule: db.practitioners.map((practitioner) => {
      const items = todays
        .filter((a) => a.practitionerId === practitioner.id)
        .sort((a, b) => a.start.localeCompare(b.start))
        .map((a) => {
          const location = db.locations.find((l) => l.id === a.locationId);
          return {
            time: localTime(a.start),
            endTime: localTime(a.end),
            suburb: location?.suburb || '—',
            service: db.services.find((s) => s.id === a.serviceId)?.name || 'Appointment',
          };
        });
      return {
        id: practitioner.id,
        name: `${practitioner.firstname} ${practitioner.lastname}`.trim(),
        profession: practitioner.profession,
        colour: practitioner.colour,
        appointments: items,
      };
    }),
    pendingBookings: db.bookings
      .filter((b) => b.status === 'pending')
      .sort((a, b) => a.start.localeCompare(b.start))
      .slice(0, 5)
      .map((b) => ({
        id: b.id,
        reference: b.reference,
        name: `${b.client.firstname} ${b.client.lastname}`.trim(),
        suburb: b.client.suburb,
        start: b.start,
        practitioner: db.practitioners.find((p) => p.id === b.practitionerId)?.firstname || '',
      })),
  };
}

export async function handleApi(req, res, url) {
  const { pathname } = url;
  const db = await getDb();
  const method = req.method || 'GET';

  if (pathname === '/api/health') return json(res, 200, { ok: true, mode: db.mode, time: new Date().toISOString() });

  if (pathname === '/api/summary') return json(res, 200, await summary(db));

  if (pathname === '/api/settings' && method === 'GET') return json(res, 200, db.settings);
  if (pathname === '/api/settings' && method === 'PATCH') {
    const patch = await readBody(req);
    const allowed = ['practiceName', 'workdayStart', 'workdayEnd', 'slotMinutes', 'bookingHorizonDays', 'roadFactor', 'ratePerKm', 'travelBufferMinutes'];
    await mutate((store) => {
      for (const key of allowed) {
        if (patch[key] !== undefined) store.settings[key] = patch[key];
      }
    });
    return json(res, 200, (await getDb()).settings);
  }

  if (pathname === '/api/practitioners') return json(res, 200, db.practitioners);
  if (pathname === '/api/locations') return json(res, 200, db.locations);
  if (pathname === '/api/services') return json(res, 200, db.services);

  if (pathname === '/api/appointments') {
    const from = url.searchParams.get('from');
    const to = url.searchParams.get('to');
    const practitionerId = url.searchParams.get('practitionerId');
    const rows = db.appointments
      .filter((a) => (practitionerId && practitionerId !== 'all' ? a.practitionerId === practitionerId : true))
      .filter((a) => (from ? localDate(a.start) >= from : true))
      .filter((a) => (to ? localDate(a.start) <= to : true))
      .sort((a, b) => a.start.localeCompare(b.start))
      .slice(0, 500);
    return json(res, 200, rows);
  }

  if (pathname === '/api/travel') {
    const range = defaultRange(url.searchParams);
    const report = buildTravelReport(db, {
      ...range,
      practitionerId: url.searchParams.get('practitionerId') || 'all',
      includeBase: url.searchParams.get('includeBase') !== 'false',
    });
    return json(res, 200, report);
  }

  if (pathname === '/api/availability') {
    const result = await findAvailability(db, {
      suburb: url.searchParams.get('suburb') || '',
      postcode: url.searchParams.get('postcode') || '',
      serviceId: url.searchParams.get('serviceId') || '',
      practitionerId: url.searchParams.get('practitionerId') || 'any',
      from: url.searchParams.get('from') || undefined,
      to: url.searchParams.get('to') || undefined,
      limitDays: Number(url.searchParams.get('limitDays')) || 12,
    });
    await save();
    return json(res, 200, result);
  }

  if (pathname === '/api/bookings' && method === 'GET') {
    return json(res, 200, db.bookings.slice().sort((a, b) => a.start.localeCompare(b.start)));
  }

  if (pathname === '/api/bookings' && method === 'POST') {
    const body = await readBody(req);
    const booking = await mutate((store) => createBooking(store, body));
    return json(res, 201, booking);
  }

  const bookingAction = pathname.match(/^\/api\/bookings\/([^/]+)\/(confirm|cancel|send-to-splose)$/);
  if (bookingAction) {
    const [, bookingId, action] = bookingAction;
    const booking = db.bookings.find((b) => b.id === bookingId || b.reference === bookingId);
    if (!booking) return json(res, 404, { error: 'Booking not found.' });

    if (action === 'confirm') {
      await mutate((store) => confirmBooking(store, store.bookings.find((b) => b.id === booking.id)));
      return json(res, 200, (await getDb()).bookings.find((b) => b.id === booking.id));
    }
    if (action === 'cancel') {
      await mutate((store) => {
        const target = store.bookings.find((b) => b.id === booking.id);
        target.status = 'cancelled';
        target.cancelledAt = new Date().toISOString();
        store.appointments = store.appointments.filter((a) => a.bookingId !== booking.id);
      });
      return json(res, 200, (await getDb()).bookings.find((b) => b.id === booking.id));
    }
    if (action === 'send-to-splose') {
      try {
        const result = await pushBooking(db, booking);
        await mutate((store) => {
          const target = store.bookings.find((b) => b.id === booking.id);
          target.sploseAppointmentId = result.appointmentId || null;
          target.sploseLocationId = result.locationId || target.sploseLocationId;
          target.sentToSploseAt = new Date().toISOString();
        });
        return json(res, 200, { ok: true, ...result });
      } catch (error) {
        if (error instanceof SploseError) return json(res, error.status || 502, { error: error.message });
        throw error;
      }
    }
  }

  if (pathname === '/api/splose/status') {
    return json(res, 200, {
      connected: hasApiKey(),
      mode: db.mode,
      lastSyncAt: db.splose?.lastSyncAt || null,
      lastError: db.splose?.lastError || null,
      counts: db.splose?.counts || {
        practitioners: db.practitioners.length,
        locations: db.locations.length,
        services: db.services.length,
        patients: db.patients.length,
        appointments: db.appointments.length,
      },
    });
  }

  if (pathname === '/api/splose/sync' && method === 'POST') {
    try {
      const result = await sploseSync(db);
      await save();
      return json(res, 200, { ok: true, ...result });
    } catch (error) {
      if (error instanceof SploseError) {
        await mutate((store) => {
          store.splose = { ...(store.splose || {}), lastError: error.message };
        });
        return json(res, error.status || 502, { error: error.message, connected: hasApiKey() });
      }
      throw error;
    }
  }

  if (pathname === '/api/demo/reset' && method === 'POST') {
    const fresh = seedData();
    await mutate((store) => {
      Object.keys(store).forEach((key) => delete store[key]);
      Object.assign(store, fresh);
    });
    return json(res, 200, { ok: true });
  }

  return json(res, 404, { error: `No route for ${method} ${pathname}` });
}
