import { api, esc, markNav, navMarkup, toast } from './common.js';

const $ = (id) => document.getElementById(id);
const SETTING_FIELDS = [
  'practiceName',
  'workdayStart',
  'workdayEnd',
  'slotMinutes',
  'travelBufferMinutes',
  'bookingHorizonDays',
  'roadFactor',
  'ratePerKm',
];

function renderStatus(status) {
  $('conn-pill').className = `pill ${status.connected ? 'ok' : 'warn'}`;
  $('conn-pill').innerHTML = `<span class="dot"></span>${status.connected ? 'API key set' : 'No API key'}`;

  const counts = status.counts || {};
  $('status').innerHTML = `
    <div class="stack" style="gap:10px">
      <div class="row-between">
        <span class="small muted">Data source</span>
        <strong>${status.mode === 'live' ? 'Live Splose' : 'Demo practice'}</strong>
      </div>
      <div class="row-between">
        <span class="small muted">Last sync</span>
        <strong>${status.lastSyncAt ? esc(new Date(status.lastSyncAt).toLocaleString('en-AU')) : 'Never'}</strong>
      </div>
      <div class="row-between">
        <span class="small muted">Appointments in range</span>
        <strong>${esc(counts.appointments ?? 0)}</strong>
      </div>
      <div class="row-between">
        <span class="small muted">Practitioners / locations / services</span>
        <strong>${esc(counts.practitioners ?? 0)} / ${esc(counts.locations ?? 0)} / ${esc(counts.services ?? 0)}</strong>
      </div>
    </div>
    ${
      status.connected
        ? ''
        : `<div class="notice warn" style="margin-top:14px">The API key is stored as the <span class="mono">SPLOSE_API_KEY</span> secret. Until it is added, everything runs on demo data.</div>`
    }
    ${status.lastError ? `<div class="notice bad" style="margin-top:12px">Last error: ${esc(status.lastError)}</div>` : ''}
  `;
}

function fillSettings(settings) {
  for (const field of SETTING_FIELDS) {
    const input = $(field);
    if (input) input.value = settings[field] ?? '';
  }
}

async function refresh() {
  const status = await api('/api/splose/status');
  renderStatus(status);
  return status;
}

async function boot() {
  try {
    const [summary, settings] = await Promise.all([api('/api/summary'), api('/api/settings')]);
    document.title = `Splose · ${summary.practiceName}`;
    $('nav').outerHTML = navMarkup(summary.practiceName);
    markNav();
    $('mode-pill').className = `pill ${summary.mode === 'live' ? 'live' : 'demo'}`;
    $('mode-pill').innerHTML = `<span class="dot"></span>${summary.mode === 'live' ? 'Live Splose data' : 'Demo data'}`;
    fillSettings(settings);
    await refresh();
  } catch (error) {
    toast(`Could not load Splose settings: ${error.message}`, 'bad');
  }
}

$('sync-btn').addEventListener('click', async () => {
  const button = $('sync-btn');
  button.disabled = true;
  $('sync-result').innerHTML = '<div class="notice info">Talking to Splose…</div>';
  try {
    const result = await api('/api/splose/sync', { method: 'POST' });
    const missing = result.missingCoords ? ` ${result.missingCoords} location(s) had no coordinates, so they are left out of distance totals.` : '';
    $('sync-result').innerHTML = `<div class="notice info">Imported ${esc(result.counts.appointments)} appointments, ${esc(result.counts.practitioners)} practitioners and ${esc(result.counts.locations)} locations.${esc(missing)}</div>`;
    await refresh();
  } catch (error) {
    $('sync-result').innerHTML = `<div class="notice ${error.status === 400 ? 'warn' : 'bad'}">${esc(error.message)}</div>`;
    await refresh();
  } finally {
    button.disabled = false;
  }
});

$('settings-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const values = Object.fromEntries(new FormData(form).entries());
  const payload = {};
  for (const field of SETTING_FIELDS) {
    payload[field] = ['slotMinutes', 'travelBufferMinutes', 'bookingHorizonDays', 'roadFactor', 'ratePerKm'].includes(field)
      ? Number(values[field])
      : values[field];
  }
  try {
    const settings = await api('/api/settings', { method: 'PATCH', body: payload });
    fillSettings(settings);
    toast('Settings saved.');
    await refresh();
  } catch (error) {
    toast(error.message, 'bad');
  }
});

$('reset-btn').addEventListener('click', async () => {
  if (!confirm('Replace the current data with the sample practice? Bookings and any edits made here will be lost.')) return;
  try {
    await api('/api/demo/reset', { method: 'POST' });
    toast('Demo data restored.');
    const settings = await api('/api/settings');
    fillSettings(settings);
    await refresh();
  } catch (error) {
    toast(error.message, 'bad');
  }
});

boot();
