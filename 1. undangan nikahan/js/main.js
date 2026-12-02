/**
 * ============================================================================
 * ENTRYPOINT UTAMA — MENGORKESTRASI SELURUH SEKSI DARI `weddingConfig`
 * ============================================================================
 */

(function () {
  const config = window.weddingConfig;
  const Sections = window.UndanganSections;
  const Utils = window.UndanganUtils;

  if (!config) {
    console.error("weddingConfig tidak ditemukan.");
    return;
  }

  // Terapkan pilihan aksen warna dari weddingConfig ("emerald" | "maroon")
  if (config.accentTone === "maroon") {
    document.documentElement.setAttribute("data-accent", "maroon");
  }

  // Perbarui judul tab browser sesuai nama panggilan mempelai
  document.title = `Undangan Pernikahan ${config.couple.groom.shortName} & ${config.couple.bride.shortName}`;

  const guestName = Utils.getGuestNameFromUrl(config.cover.defaultGuestName);
  const audioController = Utils.createAudioController(config.audio);
  const audioButton = document.getElementById("audio-toggle");
  const audioUi = Sections.setupAudioToggle(audioButton, config, audioController);

  // Render seluruh section secara modular
  Sections.renderCover(
    document.getElementById("cover-curtain"),
    config,
    function () {
      audioUi.activateAfterCover();
    }
  );

  Sections.renderOpening(document.getElementById("section-opening"), config);
  Sections.renderCouple(document.getElementById("section-couple"), config);
  Sections.renderSchedule(document.getElementById("section-schedule"), config);
  Sections.renderStoryAndGallery(
    document.getElementById("section-story-gallery"),
    config
  );
  Sections.renderRsvp(
    document.getElementById("section-rsvp"),
    config,
    guestName
  );
  Sections.renderGift(document.getElementById("section-gift"), config);
  Sections.renderClosing(document.getElementById("section-closing"), config);

  // Aktifkan animasi scroll-reveal organik
  Utils.initScrollReveal();
})();
