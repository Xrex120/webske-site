import { api, esc, fmtDay, fmtKm, fmtMoney, fmtTime, initials, markNav, navMarkup, toast } from './common.js';

const $ = (id) => document.getElementById(id);

function renderKpis(data) {
  const cards = [
    { label: 'Visits today', value: data.counts.appointmentsToday, note: `${data.counts.appointmentsThisWeek} this week` },
    { label: 'Km this month', value: fmtKm(data.kmThisMonth), note: `≈ ${fmtMoney(data.costThisMonth)} at the set rate` },
    { label: 'Pending bookings', value: data.counts.pendingBookings, note: data.counts.pendingBookings ? 'Waiting for review' : 'Nothing to review' },
    { label: 'Practitioners', value: data.counts.practitioners, note: `${data.counts.locations} client areas` },
  ];
  $('kpis').innerHTML = cards
    .map(
      (card) => `<div class="kpi">
        <div class="kpi-label">${esc(card.label)}</div>
        <div class="kpi-value">${esc(card.value)}</div>
        <div class="kpi-note">${esc(card.note)}</div>
      </div>`,
    )
    .join('');
}

function renderSchedule(data) {
  $('today-label').textContent = fmtDay(`${data.today}T02:00:00.000Z`);
  const rows = data.todaySchedule
    .map((practitioner) => {
      const items = practitioner.appointments.length
        ? practitioner.appointments
            .map(
              (item) => `<div class="row-between" style="padding:7px 0;border-top:1px solid #f0ede5">
                <div><span class="mono">${esc(item.time)}</span> <span class="muted small">${esc(item.suburb)}</span></div>
                <div class="small muted">${esc(item.service)}</div>
              </div>`,
            )
            .join('')
        : '<div class="small muted" style="padding:7px 0">No visits booked</div>';
      return `<div style="margin-bottom:14px">
        <div class="person" style="margin-bottom:4px">
          <div class="avatar" style="background:${esc(practitioner.colour || '#0f766e')}">${esc(initials(practitioner.name))}</div>
          <div>
            <div style="font-weight:600;font-size:0.92rem">${esc(practitioner.name)}</div>
            <div class="small muted">${esc(practitioner.profession)} · ${practitioner.appointments.length} visit${practitioner.appointments.length === 1 ? '' : 's'}</div>
          </div>
        </div>
        ${items}
      </div>`;
    })
    .join('');
  $('schedule').innerHTML = rows || '<div class="empty">No practitioners yet.</div>';
}

function renderSplose(data) {
  const { splose } = data;
  $('splose-pill').className = `pill ${splose.connected ? 'ok' : 'warn'}`;
  $('splose-pill').innerHTML = `<span class="dot"></span>${splose.connected ? 'API key set' : 'Not connected'}`;

  const counts = splose.counts;
  const countRows = counts
    ? `<table style="margin-top:8px">
        ${Object.entries(counts)
          .map(
            ([key, value]) => `<tr><td class="small muted" style="text-transform:capitalize">${esc(key)}</td><td class="num mono">${esc(value)}</td></tr>`,
          )
          .join('')}
      </table>`
    : '';

  $('splose-summary').innerHTML = `
    <div class="small">
      <div><strong>Mode:</strong> ${data.mode === 'live' ? 'Live Splose data' : 'Demo practice data'}</div>
      <div><strong>Last sync:</strong> ${splose.lastSyncAt ? esc(new Date(splose.lastSyncAt).toLocaleString('en-AU')) : 'Never'}</div>
    </div>
    ${counts ? `<div class="small muted" style="margin-top:10px">Synced records</div>${countRows}` : ''}
    ${splose.lastError ? `<div class="notice bad" style="margin-top:12px">${esc(splose.lastError)}</div>` : ''}
    ${!splose.connected ? `<div class="notice warn" style="margin-top:12px">No API key yet — the app is running on demo data so you can explore every feature.</div>` : ''}
  `;
}

function renderPending(bookings) {
  if (!bookings.length) {
    $('pending-bookings').innerHTML = '<div class="empty">No booking requests waiting. Share the <a href="/book">public booking page</a> to collect some.</div>';
    return;
  }
  $('pending-bookings').innerHTML = `<table>
    <thead><tr><th>Client</th><th>When</th><th>Suburb</th><th>Therapist</th><th></th></tr></thead>
    <tbody>
      ${bookings
        .map(
          (b) => `<tr>
            <td><strong>${esc(b.name)}</strong><div class="small muted">${esc(b.reference)}</div></td>
            <td>${esc(fmtDay(b.start))}<div class="small muted">${esc(fmtTime(b.start))}</div></td>
            <td>${esc(b.suburb || '—')}</td>
            <td>${esc(b.practitioner)}</td>
            <td class="num"><a class="small" href="/bookings">Review</a></td>
          </tr>`,
        )
        .join('')}
    </tbody>
  </table>`;
}

async function load() {
  try {
    const data = await api('/api/summary');
    document.title = `Dashboard · ${data.practiceName}`;
    $('nav').outerHTML = navMarkup(data.practiceName);
    markNav();
    $('mode-pill').className = `pill ${data.mode === 'live' ? 'live' : 'demo'}`;
    $('mode-pill').innerHTML = `<span class="dot"></span>${data.mode === 'live' ? 'Live Splose data' : 'Demo data'}`;
    renderKpis(data);
    renderSchedule(data);
    renderSplose(data);
    renderPending(data.pendingBookings);
  } catch (error) {
    toast(`Could not load the dashboard: ${error.message}`, 'bad');
  }
}

$('sync-btn').addEventListener('click', async () => {
  const button = $('sync-btn');
  button.disabled = true;
  $('sync-result').innerHTML = '<div class="notice info">Talking to Splose…</div>';
  try {
    const result = await api('/api/splose/sync', { method: 'POST' });
    $('sync-result').innerHTML = `<div class="notice info">Synced ${esc(result.counts.appointments)} appointments for ${esc(result.counts.practitioners)} practitioners.</div>`;
    await load();
  } catch (error) {
    $('sync-result').innerHTML = `<div class="notice ${error.status === 400 ? 'warn' : 'bad'}">${esc(error.message)}</div>`;
  } finally {
    button.disabled = false;
  }
});

load();
