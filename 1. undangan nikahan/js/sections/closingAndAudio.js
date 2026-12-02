/**
 * ============================================================================
 * MODUL 8: PENUTUP & KONTROL MUSIK MENGAMBANG (FLOATING AUDIO TOGGLE)
 * ============================================================================
 */

window.UndanganSections = window.UndanganSections || {};

window.UndanganSections.renderClosing = function (container, config) {
  const Ornaments = window.UndanganOrnaments;
  const closing = config.closing;

  container.innerHTML = `
    <div class="kawung-watermark kawung-watermark--br" aria-hidden="true">
      ${Ornaments.createKawungCornerSvg()}
    </div>
    <div class="section-inner reveal">
      <p class="closing-message">${closing.message}</p>
      <p class="closing-greeting">${closing.closingGreeting}</p>

      <p class="closing-families-label">${closing.familiesLabel}</p>
      <p class="closing-families">${closing.familiesText}</p>

      <div class="closing-monogram">
        ${Ornaments.createMonogramSvg(config.couple)}
      </div>
      <p class="closing-couple-sign">
        ${config.couple.groom.shortName} &amp; ${config.couple.bride.shortName}
      </p>

      <p class="closing-craft-note">${closing.craftNote}</p>
    </div>
  `;
};

window.UndanganSections.setupAudioToggle = function (buttonEl, config, audioController) {
  const labelEl = buttonEl.querySelector("#audio-toggle-label");

  function syncUi() {
    const playing = audioController.getIsPlaying();
    buttonEl.classList.toggle("is-playing", playing);
    buttonEl.setAttribute("aria-pressed", String(playing));
    labelEl.textContent = playing
      ? config.audio.labelPlaying
      : config.audio.labelPaused;
  }

  buttonEl.addEventListener("click", async function () {
    await audioController.toggle();
    syncUi();
  });

  return {
    activateAfterCover: async function () {
      buttonEl.classList.add("is-ready");
      await audioController.play();
      syncUi();
    },
  };
};
