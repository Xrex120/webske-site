import { api, esc, fmtKm, fmtMoney, initials, markNav, monthStartIso, navMarkup, todayIso, toast } from './common.js';

const $ = (id) => document.getElementById(id);
let practitioners = [];

function renderTotals(report) {
  const { totals } = report;
  const perAppointment = totals.appointments ? totals.km / totals.appointments : 0;
  const cards = [
    { label: 'Total distance', value: fmtKm(totals.km), note: `${totals.appointments} visits` },
    { label: 'Visits', value: totals.appointments, note: `${totals.days} practitioner-days` },
    { label: 'Km per visit', value: fmtKm(perAppointment), note: 'Average across the period' },
    { label: 'Estimated cost', value: fmtMoney(totals.cost), note: `at ${fmtMoney(report.ratePerKm)}/km` },
  ];
  $('totals').innerHTML = cards
    .map(
      (card) => `<div class="kpi">
        <div class="kpi-label">${esc(card.label)}</div>
        <div class="kpi-value">${esc(card.value)}</div>
        <div class="kpi-note">${esc(card.note)}</div>
      </div>`,
    )
    .join('');
}

function renderPractitioner(row) {
  const days = row.days.length
    ? row.days
        .map(
          (day) => `<details>
            <summary>
              <span style="min-width:120px">${esc(day.label)}</span>
              <span class="tag">${day.appointments} visit${day.appointments === 1 ? '' : 's'}</span>
              <span class="km-badge">${esc(fmtKm(day.km))}</span>
            </summary>
            <table style="margin-top:8px">
              <thead><tr><th>Leg</th><th class="num">Km</th></tr></thead>
              <tbody>
                ${
                  day.legs.length
                    ? day.legs
                        .map(
                          (leg) => `<tr><td class="small">${esc(leg.from)} <span class="muted">→</span> ${esc(leg.to)}</td><td class="num mono">${esc(leg.km.toFixed(1))}</td></tr>`,
                        )
                        .join('')
                    : '<tr><td colspan="2" class="small muted">No travel recorded — visits were at the same address or coordinates are missing.</td></tr>'
                }
              </tbody>
            </table>
          </details>`,
        )
        .join('')
    : '<div class="empty">No visits in this period.</div>';

  return `<div class="card">
    <div class="row-between" style="margin-bottom:14px">
      <div class="person">
        <div class="avatar" style="background:${esc(row.practitioner.colour || '#0f766e')}">${esc(initials(row.practitioner.name))}</div>
        <div>
          <div style="font-weight:650">${esc(row.practitioner.name)}</div>
          <div class="small muted">${esc(row.practitioner.profession)} · ${row.daysWorked} day${row.daysWorked === 1 ? '' : 's'} on the road</div>
        </div>
      </div>
      <div style="display:flex;gap:22px;flex-wrap:wrap">
        <div><div class="kpi-label">Distance</div><div style="font-weight:650;font-size:1.25rem">${esc(fmtKm(row.totalKm))}</div></div>
        <div><div class="kpi-label">Per visit</div><div style="font-weight:650;font-size:1.25rem">${esc(fmtKm(row.kmPerAppointment))}</div></div>
        <div><div class="kpi-label">Cost</div><div style="font-weight:650;font-size:1.25rem">${esc(fmtMoney(row.estimatedCost))}</div></div>
      </div>
    </div>
    ${days}
  </div>`;
}

async function loadReport() {
  const params = new URLSearchParams({
    from: $('from').value,
    to: $('to').value,
    practitionerId: $('practitionerId').value,
    includeBase: $('includeBase').checked ? 'true' : 'false',
  });
  $('results').innerHTML = '<div class="card"><div class="empty">Calculating travel…</div></div>';
  try {
    const report = await api(`/api/travel?${params.toString()}`);
    renderTotals(report);
    $('results').innerHTML = report.practitioners.length
      ? report.practitioners.map(renderPractitioner).join('')
      : '<div class="card"><div class="empty">No practitioners matched that filter.</div></div>';
    $('method').textContent = `Distances are straight-line km between consecutive visits × ${report.roadFactor} road factor, with the practice's per-km rate applied for the cost column.`;
  } catch (error) {
    $('results').innerHTML = `<div class="card"><div class="notice bad">${esc(error.message)}</div></div>`;
  }
}

async function boot() {
  try {
    const [summary, list] = await Promise.all([api('/api/summary'), api('/api/practitioners')]);
    practitioners = list;
    document.title = `Travel report · ${summary.practiceName}`;
    $('nav').outerHTML = navMarkup(summary.practiceName);
    markNav();
    $('mode-pill').className = `pill ${summary.mode === 'live' ? 'live' : 'demo'}`;
    $('mode-pill').innerHTML = `<span class="dot"></span>${summary.mode === 'live' ? 'Live Splose data' : 'Demo data'}`;

    $('practitionerId').innerHTML =
      '<option value="all">All practitioners</option>' +
      practitioners.map((p) => `<option value="${esc(p.id)}">${esc(`${p.firstname} ${p.lastname}`.trim())}</option>`).join('');

    $('from').value = monthStartIso();
    $('to').value = todayIso();
    await loadReport();
  } catch (error) {
    toast(`Could not load the travel report: ${error.message}`, 'bad');
  }
}

$('filters').addEventListener('submit', (event) => {
  event.preventDefault();
  loadReport();
});
$('includeBase').addEventListener('change', loadReport);

boot();
