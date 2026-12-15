/**
 * ============================================================================
 * MODUL 2 & 3: PEMBUKA DOA & PROFIL MEMPELAI (STAGGERED EDITORIAL)
 * ============================================================================
 */

window.UndanganSections = window.UndanganSections || {};

window.UndanganSections.renderOpening = function (container, config, guestNameArg) {
  if (!container) return;
  const Ornaments = window.UndanganOrnaments;
  const Utils = window.UndanganUtils;
  const guestName =
    guestNameArg || Utils.getGuestNameFromUrl(config.cover.defaultGuestName);
  const greetingMap = config.opening.greetingByNuansa || {};
  const greeting =
    greetingMap[config.nuansaAdat] ||
    greetingMap["nusantara-netral"] ||
    "";

  container.innerHTML = `
    <div class="kawung-watermark kawung-watermark--tr" aria-hidden="true">
      ${Ornaments.createKawungCornerSvg()}
    </div>
    <div class="section-inner reveal">
      <div class="opening-monogram">
        ${Ornaments.createMonogramSvg(config.couple)}
      </div>
      <p class="opening-greeting" id="opening-greeting"></p>
      <p class="opening-guest">Kepada Yth. <span id="opening-guest-name"></span></p>
      <p class="opening-intro" id="opening-intro"></p>
      <figure class="opening-quote">
        <blockquote id="opening-quote-text"></blockquote>
        <figcaption id="opening-quote-source"></figcaption>
      </figure>
    </div>
  `;

  container.querySelector("#opening-greeting").textContent = greeting;
  container.querySelector("#opening-guest-name").textContent = guestName;
  container.querySelector("#opening-intro").textContent = config.opening.introText;
  container.querySelector("#opening-quote-text").textContent =
    config.opening.quoteText;
  container.querySelector("#opening-quote-source").textContent =
    config.opening.quoteSource;
};

window.UndanganSections.renderCouple = function (container, config) {
  const Ornaments = window.UndanganOrnaments;
  const { bride, groom } = config.couple;

  function buildPersonMarkup(person, roleLabel, modifierClass) {
    return `
      <article class="couple-block ${modifierClass} reveal">
        <figure class="couple-arch-figure">
          <div class="couple-arch-line" aria-hidden="true"></div>
          <div class="couple-arch-frame">
            <img src="${person.photo}" alt="${person.photoAlt}" loading="lazy"
                 onerror="this.style.opacity='0.15'"/>
          </div>
        </figure>
        <div class="couple-details">
          <p class="couple-role">${roleLabel}</p>
          <h3 class="couple-name">${person.fullName}</h3>
          <p class="couple-parents">
            ${person.childOrder} dari<br/>
            ${person.fatherName} &amp; ${person.motherName}
          </p>
          <p class="couple-origin">${[person.origin, person.instagram].filter(Boolean).join(" &bull; ")}</p>
        </div>
      </article>
    `;
  }

  container.innerHTML = `
    <div class="section-inner">
      <header class="couple-header reveal">
        <div class="ornament-divider">
          ${Ornaments.createSectionDividerSvg()}
        </div>
        <p class="eyebrow">Mempelai</p>
        <h2 class="section-heading">Dua Nama yang <em>Menyatu</em></h2>
      </header>

      ${buildPersonMarkup(groom, "Mempelai Pria", "couple-block--first")}

      <div class="couple-conjunction reveal" aria-hidden="true">
        <span>dengan</span>
      </div>

      ${buildPersonMarkup(bride, "Mempelai Wanita", "couple-block--second")}
    </div>
  `;
};
