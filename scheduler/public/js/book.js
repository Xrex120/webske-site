import { api, esc, fmtDay, fmtTime, toast } from './common.js';

const $ = (id) => document.getElementById(id);
const state = { step: 1, services: [], practitioners: [], availability: null, choice: null, booking: null };

const STEP_LABELS = ['Your area', 'Choose a time', 'Your details'];

function setStep(step) {
  state.step = step;
  const labels = state.step === 4 ? ['Your area', 'Choose a time', 'Confirmed'] : STEP_LABELS;
  $('steps').innerHTML = labels
    .map((label, index) => `<span class="step ${index + 1 === Math.min(state.step, 3) ? 'active' : ''}">${index + 1} · ${esc(label)}</span>`)
    .join('');
}

function kmLabel(extraKm) {
  if (extraKm === null || extraKm === undefined) return '<span class="km-badge zero">Distance unknown</span>';
  if (extraKm <= 0.05) return '<span class="km-badge zero">No extra travel</span>';
  return `<span class="km-badge">+${extraKm.toFixed(1)} km</span>`;
}

function renderStep1(error) {
  setStep(1);
  const serviceOptions = state.services
    .map((service) => `<option value="${esc(service.id)}">${esc(service.name)} · ${esc(service.durationMinutes)} min</option>`)
    .join('');
  const practitionerOptions =
    '<option value="any">First available therapist</option>' +
    state.practitioners.map((p) => `<option value="${esc(p.id)}">${esc(`${p.firstname} ${p.lastname}`.trim())} · ${esc(p.profession)}</option>`).join('');

  $('stage').innerHTML = `<div class="card">
    <form id="area-form" class="stack">
      <div class="form-row two">
        <div>
          <label class="field" for="suburb">Suburb</label>
          <input id="suburb" name="suburb" placeholder="e.g. Randwick" autocomplete="address-level2" required />
        </div>
        <div>
          <label class="field" for="postcode">Postcode</label>
          <input id="postcode" name="postcode" placeholder="2031" inputmode="numeric" autocomplete="postal-code" />
        </div>
      </div>
      <div class="form-row two">
        <div>
          <label class="field" for="serviceId">What do you need?</label>
          <select id="serviceId" name="serviceId">${serviceOptions}</select>
        </div>
        <div>
          <label class="field" for="practitionerId">Therapist</label>
          <select id="practitionerId" name="practitionerId">${practitionerOptions}</select>
        </div>
      </div>
      ${error ? `<div class="notice bad">${esc(error)}</div>` : ''}
      <div class="row-between">
        <span class="small muted">Appointments run for the length of the service you pick.</span>
        <button class="btn" type="submit">Find times</button>
      </div>
    </form>
  </div>`;
}

function renderStep2() {
  setStep(2);
  const data = state.availability;
  const heading = `<div class="row-between" style="margin-bottom:12px">
      <div>
        <h2>Times near ${esc(data.client.suburb)}</h2>
        <div class="small muted">Ranked by how little extra driving each time adds for the therapist.</div>
      </div>
      <button class="btn ghost small" id="back-btn" type="button">Change area</button>
    </div>`;

  if (!data.days.length) {
    $('stage').innerHTML = `<div class="card">${heading}<div class="empty">No open times in the next two weeks. Try a different therapist or call the practice.</div></div>`;
    $('back-btn').addEventListener('click', () => renderStep1());
    return;
  }

  const options = data.days
    .map((option, index) => {
      const nearby = option.nearby
        ? `<div class="small muted">Already nearby: ${esc(option.nearby.suburb)} at ${esc(option.nearby.time)} · ${esc(option.nearby.km.toFixed(1))} km away</div>`
        : '<div class="small muted">No other visits that day — this is a dedicated trip.</div>';
      const slots = option.slots
        .map(
          (slot) =>
            `<button class="slot" type="button" data-index="${index}" data-start="${esc(slot.start)}">${esc(fmtTime(slot.start))}</button>`,
        )
        .join('');
      return `<div class="option ${index === 0 ? 'best' : ''}">
        <div class="option-head">
          <div>
            <div class="option-day">${esc(fmtDay(`${option.date}T02:00:00.000Z`))}</div>
            <div class="small muted">${esc(option.practitioner.name)} · ${esc(option.practitioner.profession)} · ${option.visitsThatDay} other visit${option.visitsThatDay === 1 ? '' : 's'}</div>
          </div>
          ${kmLabel(option.extraKm)}
        </div>
        ${nearby}
        <div class="slots">${slots}</div>
      </div>`;
    })
    .join('');

  $('stage').innerHTML = `<div class="card">${heading}${options}</div>`;
  $('back-btn').addEventListener('click', () => renderStep1());

  $('stage').querySelectorAll('.slot').forEach((button) => {
    button.addEventListener('click', () => {
      const option = data.days[Number(button.dataset.index)];
      const slot = option.slots.find((s) => s.start === button.dataset.start);
      state.choice = { option, slot };
      renderStep3();
    });
  });
}

function renderStep3(error) {
  setStep(3);
  const { option, slot } = state.choice;
  const service = state.services.find((s) => s.id === state.serviceId);
  $('stage').innerHTML = `<div class="card stack">
    <div class="summary-box">
      <div class="row-between">
        <div>
          <div style="font-weight:650">${esc(fmtDay(slot.start))} at ${esc(fmtTime(slot.start))}</div>
          <div class="small muted">${esc(option.practitioner.name)} · ${esc(service?.name || 'Home visit')}</div>
        </div>
        <button class="btn ghost small" id="back-btn" type="button">Change time</button>
      </div>
    </div>

    <form id="details-form" class="stack">
      <div class="form-row two">
        <div>
          <label class="field" for="firstname">First name</label>
          <input id="firstname" name="firstname" autocomplete="given-name" required />
        </div>
        <div>
          <label class="field" for="lastname">Last name</label>
          <input id="lastname" name="lastname" autocomplete="family-name" required />
        </div>
      </div>
      <div class="form-row two">
        <div>
          <label class="field" for="email">Email</label>
          <input id="email" name="email" type="email" autocomplete="email" />
        </div>
        <div>
          <label class="field" for="phone">Mobile</label>
          <input id="phone" name="phone" inputmode="tel" autocomplete="tel" />
        </div>
      </div>
      <div>
        <label class="field" for="address">Street address</label>
        <input id="address" name="address" autocomplete="street-address" placeholder="Where should we come to?" />
      </div>
      <div>
        <label class="field" for="notes">Anything we should know? (optional)</label>
        <textarea id="notes" name="notes" placeholder="Parking, access, what you'd like help with…"></textarea>
      </div>
      ${error ? `<div class="notice bad">${esc(error)}</div>` : ''}
      <div class="row-between">
        <span class="small muted">You'll get a reference number straight away; the practice confirms by phone or email.</span>
        <button class="btn" type="submit">Request this time</button>
      </div>
    </form>
  </div>`;

  $('back-btn').addEventListener('click', () => renderStep2());
  $('details-form').addEventListener('submit', submitBooking);
}

async function submitBooking(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  const values = Object.fromEntries(new FormData(form).entries());
  const { option, slot } = state.choice;
  try {
    const booking = await api('/api/bookings', {
      method: 'POST',
      body: {
        practitionerId: option.practitioner.id,
        serviceId: state.serviceId,
        start: slot.start,
        end: slot.end,
        extraKm: slot.extraKm ?? option.extraKm ?? null,
        suburb: state.suburb,
        postcode: state.postcode,
        ...values,
      },
    });
    state.booking = booking;
    renderSuccess(booking);
  } catch (error) {
    if (error.status === 409) {
      toast('That time was just taken — here are the latest openings.', 'warn');
      await loadAvailability();
      renderStep2();
      return;
    }
    toast(error.message, 'bad');
    button.disabled = false;
  }
}

function renderSuccess(booking) {
  setStep(4);
  $('stage').innerHTML = `<div class="card">
    <div class="notice info" style="margin-bottom:16px"><strong>Request sent.</strong> Reference ${esc(booking.reference)}</div>
    <div class="stack">
      <div>
        <div class="kpi-label">When</div>
        <div style="font-weight:650">${esc(fmtDay(booking.start))} at ${esc(fmtTime(booking.start))}</div>
      </div>
      <div>
        <div class="kpi-label">Where</div>
        <div>${esc(booking.client.address || 'Your address')}${booking.client.suburb ? `, ${esc(booking.client.suburb)}` : ''}</div>
      </div>
      <div class="small muted">The practice will confirm this visit. Quote ${esc(booking.reference)} if you need to change it.</div>
      <button class="btn ghost" id="again" type="button">Book another visit</button>
    </div>
  </div>`;
  $('again').addEventListener('click', () => {
    state.choice = null;
    state.booking = null;
    renderStep1();
  });
}

async function loadAvailability() {
  const params = new URLSearchParams({
    suburb: state.suburb,
    postcode: state.postcode || '',
    serviceId: state.serviceId,
    practitionerId: state.practitionerId || 'any',
  });
  state.availability = await api(`/api/availability?${params.toString()}`);
  return state.availability;
}

async function boot() {
  try {
    const [services, practitioners, summary] = await Promise.all([
      api('/api/services'),
      api('/api/practitioners'),
      api('/api/summary'),
    ]);
    state.services = services;
    state.practitioners = practitioners;
    $('practice-name').textContent = summary.practiceName;
    renderStep1();
  } catch (error) {
    $('stage').innerHTML = `<div class="card"><div class="notice bad">${esc(error.message)}</div></div>`;
  }
}

$('stage').addEventListener('submit', async (event) => {
  if (event.target.id !== 'area-form') return;
  event.preventDefault();
  const form = event.target;
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  button.textContent = 'Looking…';
  const values = Object.fromEntries(new FormData(form).entries());
  state.suburb = String(values.suburb || '').trim();
  state.postcode = String(values.postcode || '').trim();
  state.serviceId = values.serviceId;
  state.practitionerId = values.practitionerId;
  try {
    const availability = await loadAvailability();
    if (!availability.days.length) {
      renderStep2();
      return;
    }
    renderStep2();
  } catch (error) {
    renderStep1(error.message);
  }
});

boot();
