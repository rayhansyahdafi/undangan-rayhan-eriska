/**
 * ============================================================================
 * MODUL 5: GALERI FOTO ASIMETRIS + MODAL LIGHTBOX
 * ============================================================================
 */

window.UndanganSections = window.UndanganSections || {};

window.UndanganSections.renderStoryAndGallery = function (container, config) {
  const Ornaments = window.UndanganOrnaments;
  const gallery = config.gallery;
  const romanNumerals = ["I", "II", "III", "IV", "V", "VI"];

  const galleryHtml = gallery.items
    .map((item, idx) => {
      const orientationClass =
        item.orientation === "landscape"
          ? "gallery-item--landscape"
          : "gallery-item--portrait";

      let placementClass = "gallery-item--wide";
      if (idx % 3 === 1) placementClass = "gallery-item--offset-left";
      if (idx % 3 === 2) placementClass = "gallery-item--offset-right";

      return `
        <figure class="gallery-item ${orientationClass} ${placementClass} reveal">
          <button type="button" class="gallery-trigger" data-gallery-index="${idx}"
                  aria-label="Perbesar foto: ${item.alt}">
            <img src="${item.src}" alt="${item.alt}" loading="lazy"/>
          </button>
          <figcaption class="gallery-caption">
            <span class="gallery-caption-num">${romanNumerals[idx] || idx + 1}</span>
            <span>${item.caption}</span>
          </figcaption>
        </figure>
      `;
    })
    .join("");

  container.innerHTML = `
    <div class="section-inner">
      <header class="gallery-header reveal">
        <div class="ornament-divider">
          ${Ornaments.createSectionDividerSvg()}
        </div>
        <p class="eyebrow">${gallery.eyebrow}</p>
        <h2 class="section-heading">${gallery.title}</h2>
      </header>

      <div class="gallery-editorial">
        ${galleryHtml}
      </div>
    </div>
  `;

  // Lightbox Modal Bindings
  const modal = document.getElementById("gallery-lightbox");
  const modalImg = document.getElementById("lightbox-img");
  const modalCaption = document.getElementById("lightbox-caption");
  const modalCounter = document.getElementById("lightbox-counter");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  let activeIndex = 0;

  function updateLightbox(index) {
    const total = gallery.items.length;
    activeIndex = (index + total) % total;
    const item = gallery.items[activeIndex];
    modalImg.src = item.src;
    modalImg.alt = item.alt;
    modalCaption.textContent = item.caption;
    modalCounter.textContent = `${romanNumerals[activeIndex] || activeIndex + 1} / ${total}`;
  }

  function openLightbox(index) {
    updateLightbox(index);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    closeBtn.focus();
  }

  function closeLightbox() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  container.querySelectorAll(".gallery-trigger").forEach((btn) => {
    btn.addEventListener("click", function () {
      const idx = Number(btn.getAttribute("data-gallery-index")) || 0;
      openLightbox(idx);
    });
  });

  if (modal && !modal.dataset.bound) {
    modal.dataset.bound = "true";
    closeBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", () => updateLightbox(activeIndex - 1));
    nextBtn.addEventListener("click", () => updateLightbox(activeIndex + 1));

    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") updateLightbox(activeIndex - 1);
      if (e.key === "ArrowRight") updateLightbox(activeIndex + 1);
    });
  }
};
