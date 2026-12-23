import { addDays, dayLabel, localDate, localTime, zonedToIso } from './time.js';
import { pointOf, roadKm, roundKm } from './geo.js';

const BASE_LOCATION = (practitioner) => {
  if (!isFinite(practitioner?.baseLat) || !isFinite(practitioner?.baseLng)) return null;
  const point = { lat: Number(practitioner.baseLat), lng: Number(practitioner.baseLng) };
  return { label: 'Home base', point };
};

/**
 * Distance travelled per practitioner between consecutive client visits.
 * Distances are straight-line km inflated by the practice's road factor, so the
 * numbers are an estimate of driving distance rather than a routed measurement.
 */
export function buildTravelReport(db, { from, to, practitionerId = 'all', includeBase = true }) {
  const settings = db.settings;
  const factor = Number(settings.roadFactor) || 1.35;
  const rate = Number(settings.ratePerKm) || 0;
  const locationById = new Map(db.locations.map((l) => [l.id, l]));
  const patientById = new Map(db.patients.map((p) => [p.id, p]));

  const fromIso = zonedToIso(from, '00:00');
  const toIso = zonedToIso(addDays(to, 1), '00:00');

  const practitioners = db.practitioners
    .filter((p) => practitionerId === 'all' || p.id === practitionerId)
    .map((practitioner) => {
      const appointments = db.appointments
        .filter(
          (a) =>
            a.practitionerId === practitioner.id &&
            a.status !== 'Cancelled' &&
            a.start >= fromIso &&
            a.start < toIso,
        )
        .sort((a, b) => a.start.localeCompare(b.start));

      const byDay = new Map();
      for (const appointment of appointments) {
        const date = localDate(appointment.start);
        if (!byDay.has(date)) byDay.set(date, []);
        byDay.get(date).push(appointment);
      }

      const base = includeBase ? BASE_LOCATION(practitioner) : null;
      const days = [];

      for (const [date, dayAppointments] of [...byDay.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
        const stops = dayAppointments.map((appointment) => {
          const location = locationById.get(appointment.locationId) || null;
          const patient = patientById.get(appointment.patientId) || null;
          return {
            appointmentId: appointment.id,
            time: localTime(appointment.start),
            suburb: location?.suburb || 'Unknown',
            patient: patient ? `${patient.firstname} ${patient.lastname}` : '',
            point: pointOf(location),
          };
        });

        const legs = [];
        const route = [];
        if (base) route.push({ ...base, kind: 'base' });
        stops.forEach((stop) => route.push({ ...stop, kind: 'visit' }));
        if (base) route.push({ ...base, kind: 'base' });

        for (let i = 0; i < route.length - 1; i += 1) {
          const a = route[i];
          const b = route[i + 1];
          if (!a.point || !b.point) continue;
          const km = roundKm(roadKm(a.point, b.point, factor));
          if (km < 0.1) continue;
          legs.push({
            from: a.kind === 'base' ? 'Home base' : `${a.suburb} (${a.time})`,
            to: b.kind === 'base' ? 'Home base' : `${b.suburb} (${b.time})`,
            km,
          });
        }

        const km = roundKm(legs.reduce((sum, leg) => sum + leg.km, 0));
        days.push({
          date,
          label: dayLabel(date),
          appointments: stops.length,
          km,
          legs,
          stops: stops.map(({ point, ...rest }) => rest),
        });
      }

      const totalKm = roundKm(days.reduce((sum, day) => sum + day.km, 0));
      const totalAppointments = days.reduce((sum, day) => sum + day.appointments, 0);
      return {
        practitioner: {
          id: practitioner.id,
          name: `${practitioner.firstname} ${practitioner.lastname}`.trim(),
          profession: practitioner.profession,
          colour: practitioner.colour,
        },
        days,
        totalKm,
        totalAppointments,
        daysWorked: days.length,
        kmPerAppointment: totalAppointments ? roundKm(totalKm / totalAppointments) : 0,
        estimatedCost: Math.round(totalKm * rate * 100) / 100,
      };
    });

  const totals = practitioners.reduce(
    (acc, row) => ({
      km: roundKm(acc.km + row.totalKm),
      appointments: acc.appointments + row.totalAppointments,
      days: acc.days + row.daysWorked,
      cost: Math.round((acc.cost + row.estimatedCost) * 100) / 100,
    }),
    { km: 0, appointments: 0, days: 0, cost: 0 },
  );

  return {
    from,
    to,
    includeBase,
    roadFactor: factor,
    ratePerKm: rate,
    practitioners,
    totals,
  };
}
