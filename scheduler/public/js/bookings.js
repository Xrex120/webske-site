import { api, esc, fmtDay, fmtKm, fmtTime, markNav, navMarkup, toast } from './common.js';

const $ = (id) => document.getElementById(id);
let bookings = [];
let practitioners = [];

const STATUS_PILL = {
  pending: '<span class="pill warn">Pending</span>',
  confirmed: '<span class="pill ok">Confirmed</span>',
  cancelled: '<span class="pill muted">Cancelled</span>',
};

function renderCounts() {
  const pending = bookings.filter((b) => b.status === 'pending').length;
  const confirmed = bookings.filter((b) => b.status === 'confirmed').length;
  const sent = bookings.filter((b) => b.sploseAppointmentId).length;
  const km = bookings.filter((b) => b.status !== 'cancelled').reduce((sum, b) => sum + (Number(b.extraKm) || 0), 0);
  const cards = [
    { label: 'Pending', value: pending, note: 'Awaiting your review' },
    { label: 'Confirmed', value: confirmed, note: 'On the calendar' },
    { label: 'Sent to Splose', value: sent, note: sent ? 'Synced appointments' : 'None yet' },
    { label: 'Extra travel avoided', value: fmtKm(km), note: 'Across live requests' },
  ];
  $('counts').innerHTML = cards
    .map(
      (card) => `<div class="kpi"><div class="kpi-label">${esc(card.label)}</div><div class="kpi-value">${esc(card.value)}</div><div class="kpi-note">${esc(card.note)}</div></div>`,
    )
    .join('');
}

function renderTable() {
  if (!bookings.length) {
    $('table').innerHTML = '<div class="empty">No booking requests yet. Share the <a href="/book">public booking page</a> with clients.</div>';
    return;
  }
  const sorted = bookings.slice().sort((a, b) => a.start.localeCompare(b.start));
  $('table').innerHTML = `<table>
    <thead><tr><th>Client</th><th>When</th><th>Where</th><th>Therapist</th><th class="num">Extra km</th><th>Status</th><th></th></tr></thead>
    <tbody>
      ${sorted
        .map((booking) => {
          const practitioner = practitioners.find((p) => p.id === booking.practitionerId);
          const actions = [];
          if (booking.status === 'pending') {
            actions.push(`<button class="btn small" data-action="confirm" data-id="${esc(booking.id)}">Confirm</button>`);
          }
          if (booking.status !== 'cancelled' && !booking.sploseAppointmentId) {
            actions.push(`<button class="btn ghost small" data-action="splose" data-id="${esc(booking.id)}">Send to Splose</button>`);
          }
          if (booking.status !== 'cancelled') {
            actions.push(`<button class="btn danger small" data-action="cancel" data-id="${esc(booking.id)}">Cancel</button>`);
          }
          return `<tr>
            <td>
              <strong>${esc(`${booking.client.firstname} ${booking.client.lastname}`.trim())}</strong>
              <div class="small muted">${esc(booking.reference)} · ${esc(booking.client.phone || booking.client.email || 'no contact')}</div>
            </td>
            <td>${esc(fmtDay(booking.start))}<div class="small muted">${esc(fmtTime(booking.start))} – ${esc(fmtTime(booking.end))}</div></td>
            <td>${esc(booking.client.suburb || '—')}<div class="small muted">${esc(booking.client.address || '')}</div></td>
            <td>${esc(practitioner ? `${practitioner.firstname} ${practitioner.lastname}`.trim() : '—')}</td>
            <td class="num mono">${booking.extraKm === null || booking.extraKm === undefined ? '—' : esc(booking.extraKm.toFixed(1))}</td>
            <td>${STATUS_PILL[booking.status] || esc(booking.status)}${booking.sploseAppointmentId ? '<div class="small muted">in Splose</div>' : ''}</td>
            <td class="num"><div style="display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap">${actions.join('')}</div></td>
          </tr>`;
        })
        .join('')}
    </tbody>
  </table>`;
}

async function act(id, action) {
  try {
    if (action === 'splose') {
      const result = await api(`/api/bookings/${id}/send-to-splose`, { method: 'POST' });
      toast(`Created Splose appointment #${result.appointmentId} for patient #${result.patientId}.`);
    } else {
      await api(`/api/bookings/${id}/${action}`, { method: 'POST' });
      toast(action === 'confirm' ? 'Booking confirmed and added to the calendar.' : 'Booking cancelled.');
    }
    await load();
  } catch (error) {
    toast(error.message, 'bad');
  }
}

async function load() {
  [bookings, practitioners] = await Promise.all([api('/api/bookings'), api('/api/practitioners')]);
  renderCounts();
  renderTable();
  $('hint').textContent = `${bookings.length} request${bookings.length === 1 ? '' : 's'}`;
}

async function boot() {
  try {
    const summary = await api('/api/summary');
    document.title = `Bookings · ${summary.practiceName}`;
    $('nav').outerHTML = navMarkup(summary.practiceName);
    markNav();
    await load();
  } catch (error) {
    toast(`Could not load bookings: ${error.message}`, 'bad');
  }
}

$('table').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  button.disabled = true;
  act(button.dataset.id, button.dataset.action).finally(() => {
    button.disabled = false;
  });
});

boot();
