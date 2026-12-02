/**
 * ============================================================================
 * MODUL 4: WAKTU & LOKASI (COUNTDOWN TABULAR, AKAD, RESEPSI & .ICS)
 * ============================================================================
 */

window.UndanganSections = window.UndanganSections || {};

window.UndanganSections.renderSchedule = function (container, config) {
  const Ornaments = window.UndanganOrnaments;
  const Utils = window.UndanganUtils;
  const ev = config.events;

  function renderEventItem(item) {
    return `
      <article class="event-item reveal">
        <div class="event-index tabular" aria-hidden="true">${item.indexLabel}</div>
        <div>
          <h3 class="event-title">${item.title}</h3>
          <p class="event-datetime tabular">${item.dayDate}</p>
          <p class="event-time tabular">${item.time}</p>
          <p class="event-venue">${item.venueName}</p>
          <p class="event-address">${item.address}</p>
          ${item.note ? `<p class="event-note">${item.note}</p>` : ""}
        </div>
      </article>
    `;
  }

  container.innerHTML = `
    <div class="kawung-watermark kawung-watermark--bl" aria-hidden="true">
      ${Ornaments.createKawungCornerSvg()}
    </div>
    <div class="section-inner">
      <header class="schedule-header reveal">
        <p class="eyebrow">${ev.sectionEyebrow}</p>
        <h2 class="section-heading">${ev.sectionTitle}</h2>
      </header>

      <div class="countdown-strip reveal" role="timer" aria-live="off">
        <div class="countdown-cell">
          <span class="countdown-value tabular" id="cd-days">00</span>
          <span class="countdown-unit">Hari</span>
        </div>
        <div class="countdown-cell">
          <span class="countdown-value tabular" id="cd-hours">00</span>
          <span class="countdown-unit">Jam</span>
        </div>
        <div class="countdown-cell">
          <span class="countdown-value tabular" id="cd-minutes">00</span>
          <span class="countdown-unit">Menit</span>
        </div>
        <div class="countdown-cell">
          <span class="countdown-value tabular" id="cd-seconds">00</span>
          <span class="countdown-unit">Detik</span>
        </div>
      </div>
      <p class="countdown-tz tabular reveal">${ev.countdownTimezoneLabel}</p>

      <div class="event-list">
        ${ev.akad ? renderEventItem(ev.akad) : ""}
        ${ev.resepsi ? renderEventItem(ev.resepsi) : ""}
      </div>

      <div class="schedule-actions reveal">
        <a href="${ev.googleMapsUrl}" target="_blank" rel="noopener noreferrer"
           class="btn-editorial">
          ${ev.mapsButtonLabel}
        </a>
        <a href="${Utils.buildGoogleCalendarUrl(ev.calendarEvent)}"
           target="_blank" rel="noopener noreferrer"
           class="btn-editorial btn-editorial--outline">
          ${ev.calendarButtonLabel}
        </a>
      </div>
    </div>
  `;

  // Live tabular countdown
  const daysEl = container.querySelector("#cd-days");
  const hoursEl = container.querySelector("#cd-hours");
  const minutesEl = container.querySelector("#cd-minutes");
  const secondsEl = container.querySelector("#cd-seconds");
  const targetMs = new Date(ev.targetCountdownISO).getTime();

  function updateCountdown() {
    const nowMs = Date.now();
    const diff = Math.max(0, targetMs - nowMs);
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);
};
