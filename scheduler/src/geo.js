/**
 * Distance + location helpers.
 *
 * Practitioners travel between client addresses, so the app needs coordinates for
 * each location. Splose only stores a street address, suburb, state and postcode,
 * so we resolve coordinates from a built-in table of common Australian suburbs and
 * fall back to OpenStreetMap's Nominatim geocoder (cached in the store).
 */

// suburb -> [lat, lng]. Deliberately a compact table of common metro suburbs; the
// geocoder covers anything else.
const SUBURBS = {
  bondi: [-33.8915, 151.2767],
  'bondi beach': [-33.8908, 151.2743],
  'bondi junction': [-33.8923, 151.2506],
  randwick: [-33.9143, 151.241],
  coogee: [-33.9205, 151.2557],
  maroubra: [-33.9501, 151.2395],
  matraville: [-33.9612, 151.2312],
  malabar: [-33.9613, 151.2529],
  kensington: [-33.9069, 151.2225],
  kingsford: [-33.9235, 151.2288],
  clovelly: [-33.9122, 151.2666],
  bronte: [-33.9037, 151.2698],
  waverley: [-33.9019, 151.2545],
  paddington: [-33.8845, 151.2295],
  'surry hills': [-33.8845, 151.211],
  darlinghurst: [-33.8792, 151.2194],
  'potts point': [-33.8692, 151.2246],
  redfern: [-33.8931, 151.2047],
  newtown: [-33.8983, 151.1793],
  marrickville: [-33.9107, 151.1555],
  leichhardt: [-33.8833, 151.1555],
  balmain: [-33.858, 151.1805],
  glebe: [-33.879, 151.1875],
  chatswood: [-33.7969, 151.183],
  artarmon: [-33.8093, 151.1872],
  'lane cove': [-33.8151, 151.1673],
  'neutral bay': [-33.8333, 151.2175],
  cremorne: [-33.8273, 151.2263],
  waverton: [-33.8443, 151.1987],
  'north sydney': [-33.839, 151.2071],
  mosman: [-33.829, 151.2441],
  manly: [-33.7969, 151.2855],
  'dee why': [-33.7537, 151.2964],
  'seaforth': [-33.7993, 151.2441],
  parramatta: [-33.8149, 151.0011],
  ryde: [-33.8147, 151.1062],
  epping: [-33.7726, 151.0819],
  hurstville: [-33.9677, 151.1031],
  kogarah: [-33.9645, 151.1336],
  rockdale: [-33.9522, 151.1378],
  sutherland: [-34.0314, 151.0575],
  cronulla: [-34.0575, 151.1526],
  miranda: [-34.0358, 151.1008],
  penshurst: [-33.9648, 151.0883],
  bankstown: [-33.9181, 151.0349],
  strathfield: [-33.873, 151.0836],
  burwood: [-33.8774, 151.1031],
  auburn: [-33.8493, 151.0334],
  liverpool: [-33.9205, 150.9239],
  blacktown: [-33.7713, 150.9064],
  penrith: [-33.751, 150.694],
  hornsby: [-33.7042, 151.0997],
  gordon: [-33.755, 151.1525],
  'st leonards': [-33.8226, 151.1919],
  mascot: [-33.9297, 151.1889],
  alexandria: [-33.9042, 151.1944],
  zetland: [-33.908, 151.2075],
  waterloo: [-33.8983, 151.2073],
  erskineville: [-33.907, 151.2005],
  annandale: [-33.8815, 151.1703],
  ashfield: [-33.8893, 151.1246],
  'dulwich hill': [-33.9053, 151.1393],
};

const ROAD_FACTOR = Number(process.env.ROAD_FACTOR || 1.35);
const GEOCODE_TIMEOUT_MS = 4000;

function normaliseSuburb(suburb) {
  return String(suburb || '')
    .toLowerCase()
    .replace(/\b(nsw|vic|qld|sa|wa|tas|act|nt)\b/g, '')
    .replace(/[^a-z\s'-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function haversineKm(a, b) {
  if (!a || !b || !isFinite(a.lat) || !isFinite(b.lat)) return 0;
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Road distance estimate: straight line inflated by a configurable factor. */
export function roadKm(a, b, factor = ROAD_FACTOR) {
  return haversineKm(a, b) * factor;
}

export function roundKm(km) {
  return Math.round(km * 10) / 10;
}

export function fromTable(suburb) {
  const key = normaliseSuburb(suburb);
  if (!key) return null;
  if (SUBURBS[key]) return { lat: SUBURBS[key][0], lng: SUBURBS[key][1], source: 'suburb-table' };
  // Try a loose match, e.g. "North Bondi" -> "bondi".
  const loose = Object.keys(SUBURBS).find((name) => key.includes(name));
  if (loose) return { lat: SUBURBS[loose][0], lng: SUBURBS[loose][1], source: 'suburb-table' };
  return null;
}

async function nominatim(address) {
  if (process.env.ENABLE_GEOCODING === '0') return null;
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=au&q=${encodeURIComponent(address)}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), GEOCODE_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'mobile-allied-health-scheduler/1.0 (practice admin)' },
    });
    if (!res.ok) return null;
    const rows = await res.json();
    if (!Array.isArray(rows) || rows.length === 0) return null;
    return { lat: Number(rows[0].lat), lng: Number(rows[0].lon), source: 'geocoder' };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Resolve a location to coordinates.
 * @param {{suburb?:string, postcode?:string, state?:string, address?:string}} location
 * @param {{cache?:object}} [options] optional cache object persisted by the caller
 */
export async function geocode(location, options = {}) {
  const suburb = String(location.suburb || '').trim();
  const postcode = String(location.postcode || '').trim();
  const state = String(location.state || 'NSW').trim();
  if (!suburb && !postcode) return null;

  const cacheKey = [suburb, postcode, state].join('|').toLowerCase();
  const cache = options.cache;
  if (cache && cache[cacheKey]) return cache[cacheKey];

  let hit = fromTable(suburb);
  if (!hit) {
    const query = [location.address, suburb, state, postcode, 'Australia'].filter(Boolean).join(', ');
    hit = await nominatim(query);
  }
  if (!hit) return null;

  const result = { lat: hit.lat, lng: hit.lng, source: hit.source, suburb, postcode, state };
  if (cache) cache[cacheKey] = result;
  return result;
}

export function pointOf(location) {
  if (!location) return null;
  if (isFinite(location.lat) && isFinite(location.lng)) return { lat: Number(location.lat), lng: Number(location.lng) };
  return fromTable(location.suburb);
}
