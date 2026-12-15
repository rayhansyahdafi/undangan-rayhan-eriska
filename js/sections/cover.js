/**
 * ============================================================================
 * MODUL 1: SAMPUL (COVER SCREEN)
 * ============================================================================
 */

window.UndanganSections = window.UndanganSections || {};

window.UndanganSections.renderCover = function (container, config, onOpen, guestNameArg) {
  if (!container) return;
  const { Ornaments, Utils } = {
    Ornaments: window.UndanganOrnaments,
    Utils: window.UndanganUtils,
  };

  const guestName =
    guestNameArg || Utils.getGuestNameFromUrl(config.cover.defaultGuestName);
  const brideShort = config.couple.bride.shortName;
  const groomShort = config.couple.groom.shortName;

  container.innerHTML = `
    <div class="cover-frame">
      <div class="cover-arch-bg">
        ${Ornaments.createCoverGununganArchSvg(config.nuansaAdat)}
      </div>

      <div class="cover-top">
        <p class="cover-eyebrow" id="cover-eyebrow"></p>
        <div class="cover-monogram">
          ${Ornaments.createMonogramSvg(config.couple)}
        </div>
      </div>

      <div class="cover-middle">
        <h1 class="cover-names">
          <span id="cover-bride-name"></span>
          <span class="cover-amp">&amp;</span>
          <span id="cover-groom-name"></span>
        </h1>
        <p class="cover-meta tabular" id="cover-meta"></p>
      </div>

      <div class="cover-bottom">
        <div class="cover-guest-box">
          <p class="cover-guest-prefix" id="cover-guest-prefix"></p>
          <p class="cover-guest-name" id="cover-guest-name"></p>
        </div>
        <button type="button" class="btn-editorial btn-editorial--cover" id="open-invitation-btn">
          <span id="cover-open-label"></span>
        </button>
      </div>
    </div>
  `;

  container.querySelector("#cover-eyebrow").textContent = config.cover.eyebrow;
  container.querySelector("#cover-bride-name").textContent = groomShort;
  container.querySelector("#cover-groom-name").textContent = brideShort;
  container.querySelector("#cover-meta").textContent =
    `${config.cover.dateSummary}  •  ${config.cover.citySummary}`;
  container.querySelector("#cover-guest-prefix").textContent =
    config.cover.guestPrefix;
  container.querySelector("#cover-guest-name").textContent = guestName;
  container.querySelector("#cover-open-label").textContent =
    config.cover.openButtonLabel;

  const openBtn = container.querySelector("#open-invitation-btn");
  openBtn.addEventListener("click", function () {
    container.classList.add("is-opened");
    container.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
    if (typeof onOpen === "function") onOpen(guestName);
  });
};
