import { addDays, localDate, localTime, minutesFromTime, timeFromMinutes, todayLocal, weekdayOf, zonedToIso, dayLabel } from './time.js';
import { geocode, pointOf, roadKm, roundKm } from './geo.js';

const ACTIVE_BOOKING = new Set(['pending', 'confirmed']);

function serviceFor(db, serviceId) {
  return db.services.find((s) => s.id === serviceId) || db.services[0] || { id: 'svc-default', name: 'Session', durationMinutes: 60 };
}

function busyFor(db, practitionerId, date) {
  const dayStart = zonedToIso(date, '00:00');
  const dayEnd = zonedToIso(addDays(date, 1), '00:00');
  const locationById = new Map(db.locations.map((l) => [l.id, l]));

  const fromAppointments = db.appointments
    .filter(
      (a) =>
        a.practitionerId === practitionerId &&
        a.status !== 'Cancelled' &&
        a.start >= dayStart &&
        a.start < dayEnd,
    )
    .map((a) => ({
      start: a.start,
      end: a.end,
      suburb: locationById.get(a.locationId)?.suburb || 'Unknown',
      point: pointOf(locationById.get(a.locationId)),
    }));

  const fromBookings = db.bookings
    .filter(
      (b) =>
        b.practitionerId === practitionerId &&
        ACTIVE_BOOKING.has(b.status) &&
        b.start >= dayStart &&
        b.start < dayEnd,
    )
    .map((b) => ({
      start: b.start,
      end: b.end,
      suburb: b.client.suburb || 'Client',
      point: b.client.lat && b.client.lng ? { lat: b.client.lat, lng: b.client.lng } : null,
    }));

  return [...fromAppointments, ...fromBookings].sort((a, b) => a.start.localeCompare(b.start));
}

/** Extra km needed to fit a client at `point` into the practitioner's day. */
function insertionKm(stops, point, atIndex, base, factor) {
  const prev = atIndex > 0 ? stops[atIndex - 1].point : base;
  const next = atIndex < stops.length ? stops[atIndex].point : base;
  if (!point) return null;
  if (!prev || !next) return null;
  if (stops.length === 0) return roundKm(roadKm(prev, point, factor) + roadKm(point, next, factor));
  const direct = roadKm(prev, next, factor);
  const via = roadKm(prev, point, factor) + roadKm(point, next, factor);
  return roundKm(Math.max(0, via - direct));
}

export async function findAvailability(db, query) {
  const settings = db.settings;
  const factor = Number(settings.roadFactor) || 1.35;
  const buffer = Number(settings.travelBufferMinutes ?? 20);
  const duration = Number(serviceFor(db, query.serviceId).durationMinutes) || 60;
  const from = query.from || addDays(todayLocal(), 1);
  const to = query.to || addDays(from, Number(settings.bookingHorizonDays) || 14);

  const client = await geocode(
    { suburb: query.suburb, postcode: query.postcode, state: query.state || 'NSW', address: query.address },
    { cache: db.geocache },
  );
  if (!client) {
    return {
      client: null,
      days: [],
      durationMinutes: duration,
      error: `We don't recognise “${query.suburb || query.postcode || 'that area'}” yet. Try a nearby suburb, or add coordinates for it in Splose.`,
    };
  }

  const startMin = minutesFromTime(settings.workdayStart || '08:00');
  const endMin = minutesFromTime(settings.workdayEnd || '17:00');
  const step = Math.max(15, Math.round((Number(settings.slotMinutes) || 60) / 2));
  const earliest = Date.now() + 2 * 60 * 60 * 1000;

  const practitioners = db.practitioners.filter(
    (p) => !query.practitionerId || query.practitionerId === 'any' || p.id === query.practitionerId,
  );

  const options = [];

  for (const practitioner of practitioners) {
    const base = isFinite(practitioner.baseLat)
      ? { lat: Number(practitioner.baseLat), lng: Number(practitioner.baseLng) }
      : null;

    for (let date = from; date <= to; date = addDays(date, 1)) {
      const weekday = weekdayOf(date);
      if (!(practitioner.workDays || []).includes(weekday)) continue;

      const stops = busyFor(db, practitioner.id, date).map((stop) => ({
        ...stop,
        startMin: minutesFromTime(localTime(stop.start)),
        endMin: minutesFromTime(localTime(stop.end)),
      }));

      const slots = [];
      for (let start = startMin; start + duration <= endMin; start += step) {
        const end = start + duration;
        const iso = zonedToIso(date, timeFromMinutes(start));
        if (new Date(iso).getTime() < earliest) continue;

        const clash = stops.some((stop) => start < stop.endMin + buffer && end + buffer > stop.startMin);
        if (clash) continue;

        const atIndex = stops.filter((stop) => stop.startMin < start).length;
        const extraKm = insertionKm(stops, { lat: client.lat, lng: client.lng }, atIndex, base, factor);

        slots.push({
          start: iso,
          end: zonedToIso(date, timeFromMinutes(end)),
          time: timeFromMinutes(start),
          extraKm,
        });
      }

      if (!slots.length) continue;

      const nearest = stops
        .filter((stop) => stop.point)
        .map((stop) => ({
          time: localTime(stop.start),
          suburb: stop.suburb,
          km: roundKm(roadKm(stop.point, { lat: client.lat, lng: client.lng }, factor)),
        }))
        .sort((a, b) => a.km - b.km)[0];

      const rankedSlots = slots.sort((a, b) => {
        const ak = a.extraKm ?? 9999;
        const bk = b.extraKm ?? 9999;
        return ak - bk || a.start.localeCompare(b.start);
      });

      options.push({
        date,
        label: dayLabel(date),
        practitioner: {
          id: practitioner.id,
          name: `${practitioner.firstname} ${practitioner.lastname}`.trim(),
          profession: practitioner.profession,
          colour: practitioner.colour,
        },
        extraKm: rankedSlots[0].extraKm,
        nearby: nearest || null,
        visitsThatDay: stops.length,
        slots: rankedSlots.slice(0, 6),
      });
    }
  }

  options.sort((a, b) => {
    const ak = a.extraKm ?? 9999;
    const bk = b.extraKm ?? 9999;
    return ak - bk || a.date.localeCompare(b.date);
  });

  return {
    client: { suburb: client.suburb, postcode: client.postcode, lat: client.lat, lng: client.lng, source: client.source },
    durationMinutes: duration,
    from,
    to,
    days: options.slice(0, Number(query.limitDays) || 12),
  };
}

export async function createBooking(db, payload) {
  const required = ['practitionerId', 'start', 'firstname', 'lastname'];
  for (const field of required) {
    if (!payload[field]) {
      const error = new Error(`Missing ${field}.`);
      error.status = 400;
      throw error;
    }
  }

  const practitioner = db.practitioners.find((p) => p.id === payload.practitionerId);
  if (!practitioner) {
    const error = new Error('That practitioner is not available.');
    error.status = 400;
    throw error;
  }

  const service = serviceFor(db, payload.serviceId);
  const duration = Number(service.durationMinutes) || 60;
  const date = localDate(payload.start);
  const clash = busyFor(db, practitioner.id, date).some(
    (stop) => payload.start < stop.end && payload.end > stop.start,
  );
  if (clash) {
    const error = new Error('That time was just taken. Please choose another slot.');
    error.status = 409;
    throw error;
  }

  const point = payload.suburb
    ? await geocode({ suburb: payload.suburb, postcode: payload.postcode, state: 'NSW' }, { cache: db.geocache })
    : null;

  const reference = `BK-${Date.now().toString(36).slice(-4).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`;
  const booking = {
    id: `bkg-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    reference,
    practitionerId: practitioner.id,
    serviceId: service.id,
    start: payload.start,
    end: payload.end || zonedToIso(date, timeFromMinutes(minutesFromTime(localTime(payload.start)) + duration)),
    extraKm: payload.extraKm ?? null,
    status: 'pending',
    createdAt: new Date().toISOString(),
    sploseAppointmentId: null,
    sploseLocationId: payload.sploseLocationId || null,
    client: {
      firstname: payload.firstname,
      lastname: payload.lastname,
      email: payload.email || '',
      phone: payload.phone || '',
      address: payload.address || '',
      suburb: payload.suburb || '',
      postcode: payload.postcode || '',
      notes: payload.notes || '',
      lat: point?.lat ?? null,
      lng: point?.lng ?? null,
    },
  };

  db.bookings.push(booking);
  return booking;
}

export function confirmBooking(db, booking) {
  if (booking.status === 'confirmed') return booking;
  const service = serviceFor(db, booking.serviceId);
  db.appointments.push({
    id: `apt-booking-${booking.id}`,
    practitionerId: booking.practitionerId,
    locationId: null,
    patientId: null,
    serviceId: service.id,
    start: booking.start,
    end: booking.end,
    status: null,
    source: 'booking',
    bookingId: booking.id,
    note: booking.client.notes || null,
  });
  booking.status = 'confirmed';
  booking.confirmedAt = new Date().toISOString();
  return booking;
}
