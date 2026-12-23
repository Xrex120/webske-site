const TZ = 'Australia/Sydney';

export async function api(path, options = {}) {
  const response = await fetch(path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }
  if (!response.ok) {
    const error = new Error(payload?.error || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return payload;
}

export const esc = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const dateFmt = new Intl.DateTimeFormat('en-AU', { timeZone: TZ, weekday: 'short', day: 'numeric', month: 'short' });
const timeFmt = new Intl.DateTimeFormat('en-AU', { timeZone: TZ, hour: 'numeric', minute: '2-digit', hour12: true });

export const fmtDay = (iso) => dateFmt.format(new Date(iso));
export const fmtTime = (iso) => timeFmt.format(new Date(iso));
export const fmtKm = (km) => `${(Math.round((Number(km) || 0) * 10) / 10).toFixed(1)} km`;
export const fmtMoney = (amount) => `$${(Math.round((Number(amount) || 0) * 100) / 100).toFixed(2)}`;
export const initials = (name) =>
  String(name || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

export function todayIso() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}

export function monthStartIso() {
  return `${todayIso().slice(0, 7)}-01`;
}

/** Mark the current page in the sidebar nav. */
export function markNav() {
  const path = location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('.nav a').forEach((link) => {
    const href = link.getAttribute('href').replace(/\/$/, '') || '/';
    link.classList.toggle('active', href === path);
  });
}

export function toast(message, kind = 'info') {
  const host = document.getElementById('toast') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'toast' }));
  host.innerHTML = `<div class="notice ${kind}" style="box-shadow:var(--shadow);margin-bottom:14px">${esc(message)}</div>`;
  if (kind !== 'bad') setTimeout(() => { if (host.textContent === message) host.innerHTML = ''; }, 6000);
}

export function navMarkup(practiceName) {
  return `
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">CA</div>
        <div>
          <div class="brand-name">${esc(practiceName || 'Mobile Allied Health')}</div>
          <div class="brand-sub">Scheduling</div>
        </div>
      </div>
      <nav class="nav">
        <a href="/"><span class="nav-dot"></span>Dashboard</a>
        <a href="/travel"><span class="nav-dot"></span>Travel report</a>
        <a href="/bookings"><span class="nav-dot"></span>Bookings</a>
        <a href="/splose"><span class="nav-dot"></span>Splose</a>
        <a href="/book"><span class="nav-dot"></span>Public booking</a>
      </nav>
      <div class="sidebar-foot">
        <strong>Mobile visits</strong>
        Travel is estimated from straight-line distance × road factor.
      </div>
    </aside>`;
}
