import { addDays, todayLocal, weekdayOf, zonedToIso } from './time.js';
import { fromTable } from './geo.js';

/** Deterministic RNG so the demo practice looks the same on every fresh install. */
function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SUBURB_ROUTES = {
  'p-1': [['bondi', 'bondi junction', 'waverley'], ['randwick', 'coogee', 'clovelly'], ['paddington', 'darlinghurst', 'surry hills']],
  'p-2': [['maroubra', 'matraville', 'malabar'], ['kogarah', 'rockdale', 'hurstville'], ['randwick', 'kensington', 'kingsford']],
  'p-3': [['chatswood', 'lane cove', 'artarmon'], ['mosman', 'neutral bay', 'cremorne'], ['north sydney', 'st leonards', 'waverton']],
  'p-4': [['newtown', 'erskineville', 'alexandria'], ['leichhardt', 'annandale', 'balmain'], ['marrickville', 'dulwich hill', 'ashfield']],
};

const CLIENT_SUBURBS = [
  'bondi', 'bondi junction', 'waverley', 'randwick', 'coogee', 'clovelly', 'paddington',
  'darlinghurst', 'surry hills', 'maroubra', 'matraville', 'kogarah', 'rockdale', 'hurstville',
  'chatswood', 'lane cove', 'mosman', 'north sydney', 'st leonards', 'newtown', 'erskineville',
  'alexandria', 'leichhardt', 'balmain', 'marrickville', 'dulwich hill', 'ashfield', 'mascot',
  'zetland', 'waterloo', 'malabar', 'artarmon', 'neutral bay', 'cremorne', 'waverton',
  'annandale', 'kensington', 'kingsford',
];

const FIRST_NAMES = ['Ava', 'Noah', 'Mia', 'Liam', 'Zoe', 'Ethan', 'Ruby', 'Jack', 'Ivy', 'Oscar', 'Grace', 'Leo', 'Chloe', 'Henry', 'Isla', 'Mason', 'Amelia', 'Lucas', 'Harper', 'Oliver', 'Ella', 'Hugo', 'Sophie', 'Max'];
const LAST_NAMES = ['Nguyen', 'Smith', 'Patel', 'Williams', 'Chen', 'Brown', 'Kaur', 'Wilson', 'Taylor', 'Singh', 'Lee', 'Martin', 'Anderson', 'Thompson', 'White', 'Walker', 'Harris', 'Clarke', 'Kelly', 'Ryan'];

const titleCase = (value) => String(value).replace(/\b\w/g, (c) => c.toUpperCase());

export function seedData() {
  const rand = mulberry32(20260101);
  const pick = (list) => list[Math.floor(rand() * list.length)];

  const locations = CLIENT_SUBURBS.map((suburb, index) => {
    const point = fromTable(suburb) || { lat: -33.8688, lng: 151.2093 };
    return {
      id: `loc-${index + 1}`,
      title: `${titleCase(suburb)} client area`,
      address: `${1 + Math.floor(rand() * 120)} ${pick(['Oxford', 'Bondi', 'Anzac', 'Victoria', 'Crown', 'Park'])} St`,
      suburb: titleCase(suburb),
      state: 'NSW',
      postcode: String(2000 + Math.floor(rand() * 200)),
      lat: point.lat,
      lng: point.lng,
      source: 'demo',
    };
  });

  const practitioners = [
    { id: 'p-1', firstname: 'Maya', lastname: 'Chen', title: 'Ms', profession: 'Physiotherapist', email: 'maya@coastalallied.example', colour: '#0f766e', workDays: [1, 2, 3, 4, 5], baseSuburb: 'bondi' },
    { id: 'p-2', firstname: 'Daniel', lastname: 'Okafor', title: 'Mr', profession: 'Occupational Therapist', email: 'daniel@coastalallied.example', colour: '#b45309', workDays: [1, 2, 4, 5], baseSuburb: 'maroubra' },
    { id: 'p-3', firstname: 'Priya', lastname: 'Raman', title: 'Ms', profession: 'Speech Pathologist', email: 'priya@coastalallied.example', colour: '#1d4ed8', workDays: [1, 3, 5], baseSuburb: 'chatswood' },
    { id: 'p-4', firstname: 'Tom', lastname: 'Whitfield', title: 'Mr', profession: 'Psychologist', email: 'tom@coastalallied.example', colour: '#7c3aed', workDays: [2, 3, 4], baseSuburb: 'newtown' },
  ].map((p) => {
    const point = fromTable(p.baseSuburb);
    return { ...p, baseLat: point?.lat ?? null, baseLng: point?.lng ?? null };
  });

  const services = [
    { id: 'svc-1', name: 'Physiotherapy – initial', durationMinutes: 60, price: 165 },
    { id: 'svc-2', name: 'Physiotherapy – follow-up', durationMinutes: 45, price: 110 },
    { id: 'svc-3', name: 'Occupational therapy – home visit', durationMinutes: 60, price: 193 },
    { id: 'svc-4', name: 'Speech pathology session', durationMinutes: 45, price: 175 },
    { id: 'svc-5', name: 'Psychology session', durationMinutes: 50, price: 220 },
  ];

  const patients = [];
  const appointments = [];
  let appointmentId = 1;
  let patientId = 1;

  const start = addDays(todayLocal(), -35);
  const days = 57; // 5 weeks back, 3 weeks forward

  for (const practitioner of practitioners) {
    const routes = SUBURB_ROUTES[practitioner.id] || [['bondi']];
    for (let offset = 0; offset < days; offset += 1) {
      const date = addDays(start, offset);
      const weekday = weekdayOf(date);
      if (!practitioner.workDays.includes(weekday)) continue;
      if (rand() < 0.12) continue; // day off / admin day

      const route = pick(routes);
      const visits = 2 + Math.floor(rand() * 3); // 2-4 visits, clustered so travel is realistic
      let minutes = 8 * 60 + Math.floor(rand() * 60);

      for (let v = 0; v < visits; v += 1) {
        const suburb = route[Math.min(v, route.length - 1)];
        const location = locations.find((l) => l.suburb.toLowerCase() === suburb) || pick(locations);
        const service = practitioner.profession.startsWith('Physio')
          ? pick([services[0], services[1]])
          : practitioner.profession.startsWith('Occupational')
            ? services[2]
            : practitioner.profession.startsWith('Speech')
              ? services[3]
              : services[4];

        const patient = {
          id: `pat-${patientId}`,
          firstname: pick(FIRST_NAMES),
          lastname: pick(LAST_NAMES),
          email: `client${patientId}@example.com`,
          phone: `04${String(10000000 + Math.floor(rand() * 89999999)).slice(0, 8)}`,
          locationId: location.id,
        };
        patients.push(patient);
        patientId += 1;

        const startIso = zonedToIso(date, `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`);
        const endMinutes = minutes + service.durationMinutes;
        const endIso = zonedToIso(date, `${String(Math.floor(endMinutes / 60)).padStart(2, '0')}:${String(endMinutes % 60).padStart(2, '0')}`);

        appointments.push({
          id: `apt-${appointmentId}`,
          practitionerId: practitioner.id,
          locationId: location.id,
          patientId: patient.id,
          serviceId: service.id,
          start: startIso,
          end: endIso,
          status: date < todayLocal() ? 'Completed' : null,
          source: 'demo',
          note: null,
        });
        appointmentId += 1;

        minutes = endMinutes + 15 + Math.floor(rand() * 25); // travel gap between visits
        if (minutes > 16 * 60) break;
      }
    }
  }

  return {
    version: 1,
    mode: 'demo',
    createdAt: new Date().toISOString(),
    settings: {
      practiceName: 'Coastal Allied Health',
      timezone: 'Australia/Sydney',
      workdayStart: '08:00',
      workdayEnd: '17:00',
      slotMinutes: 60,
      bookingHorizonDays: 14,
      roadFactor: 1.35,
      ratePerKm: 0.88,
      travelBufferMinutes: 20,
    },
    practitioners,
    locations,
    services,
    patients,
    appointments,
    bookings: [],
    geocache: {},
    splose: { lastSyncAt: null, counts: null, lastError: null },
  };
}
