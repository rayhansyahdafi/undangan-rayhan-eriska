/**
 * ============================================================================
 * MODUL 6 & 7: RSVP, BUKU UCAPAN (LOCALSTORAGE ADAPTER) & AMPLOP DIGITAL
 * ============================================================================
 */

window.UndanganSections = window.UndanganSections || {};

/**
 * Adapter Penyimpanan Ucapan.
 * Saat menyambungkan ke backend (Supabase, Firebase, atau REST API),
 * cukup ubah `loadWishes` dan `saveWish` di sini.
 */
function createWishStorageAdapter(storageKey, seedWishes) {
  function loadWishes() {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) return [...seedWishes];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0
        ? parsed
        : [...seedWishes];
    } catch (_) {
      return [...seedWishes];
    }
  }

  function saveWish(newWish) {
    const current = loadWishes();
    const updated = [newWish, ...current];
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch (_) {
      // Abaikan jika private mode menolak storage
    }
    return updated;
  }

  return { loadWishes, saveWish };
}

window.UndanganSections.renderRsvp = function (container, config, guestName) {
  const Utils = window.UndanganUtils;
  const rsvpCfg = config.rsvp;
  const storage = createWishStorageAdapter(
    rsvpCfg.storageKey,
    rsvpCfg.initialWishes || []
  );

  const prefillName =
    guestName && guestName !== config.cover.defaultGuestName ? guestName : "";

  const guestOptions = Array.from(
    { length: rsvpCfg.maxGuestsPerInvite || 4 },
    (_, i) => `<option value="${i + 1}">${i + 1} Orang</option>`
  ).join("");

  container.innerHTML = `
    <div class="section-inner">
      <header class="rsvp-header reveal">
        <p class="eyebrow">${rsvpCfg.eyebrow}</p>
        <h2 class="section-heading">${rsvpCfg.title}</h2>
        <p class="rsvp-subtitle">${rsvpCfg.subtitle}</p>
      </header>

      <form class="rsvp-form reveal" id="rsvp-form" novalidate>
        <div class="field-group">
          <label class="field-label" for="rsvp-name">Nama Lengkap</label>
          <input class="field-input" id="rsvp-name" name="name" type="text"
                 placeholder="Tuliskan nama Anda" required maxlength="80"/>
        </div>

        <div class="field-group">
          <span class="field-label">Konfirmasi Kehadiran</span>
          <div class="attendance-options">
            <div class="attendance-radio">
              <input type="radio" id="att-hadir" name="attendance" value="hadir" checked/>
              <label for="att-hadir">Hadir</label>
            </div>
            <div class="attendance-radio">
              <input type="radio" id="att-tidak" name="attendance" value="tidak-hadir"/>
              <label for="att-tidak">Tidak Hadir</label>
            </div>
          </div>
        </div>

        <div class="field-group guest-count-wrap" id="guest-count-wrap">
          <label class="field-label" for="rsvp-guests">Jumlah Tamu</label>
          <select class="field-select tabular" id="rsvp-guests" name="guests">
            ${guestOptions}
          </select>
        </div>

        <div class="field-group">
          <label class="field-label" for="rsvp-message">Ucapan &amp; Doa Restu</label>
          <textarea class="field-textarea" id="rsvp-message" name="message"
                    placeholder="Tuliskan doa dan ucapan hangat untuk kedua mempelai"
                    required maxlength="500"></textarea>
        </div>

        <button type="submit" class="btn-editorial">Kirim Konfirmasi &amp; Ucapan</button>
      </form>

      <div class="reveal">
        <div class="wishes-header">
          <h3 class="wishes-title">Buku Ucapan</h3>
          <span class="wishes-count tabular" id="wishes-count">0 Ucapan</span>
        </div>
        <ul class="wishes-list" id="wishes-list" aria-live="polite"></ul>
      </div>
    </div>
  `;

  const nameInput = container.querySelector("#rsvp-name");
  nameInput.value = prefillName;

  const form = container.querySelector("#rsvp-form");
  const guestWrap = container.querySelector("#guest-count-wrap");
  const guestSelect = container.querySelector("#rsvp-guests");
  const messageInput = container.querySelector("#rsvp-message");
  const wishesListEl = container.querySelector("#wishes-list");
  const wishesCountEl = container.querySelector("#wishes-count");

  function syncGuestField() {
    const isHadir = form.querySelector('input[name="attendance"]:checked').value === "hadir";
    guestWrap.classList.toggle("is-hidden", !isHadir);
  }

  form.querySelectorAll('input[name="attendance"]').forEach((radio) => {
    radio.addEventListener("change", syncGuestField);
  });
  syncGuestField();

  function renderWishes(items) {
    wishesCountEl.textContent = `${items.length} Ucapan`;
    wishesListEl.innerHTML = "";

    items.forEach((entry) => {
      const li = document.createElement("li");
      li.className = "wish-item";

      const top = document.createElement("div");
      top.className = "wish-top";

      const author = document.createElement("span");
      author.className = "wish-author";
      author.textContent = entry.name;

      const status = document.createElement("span");
      const isHadir = entry.attendance === "hadir";
      status.className = isHadir
        ? "wish-status tabular"
        : "wish-status wish-status--absent";
      status.textContent = isHadir
        ? `Hadir · ${entry.guests || 1} Tamu`
        : "Tidak Hadir";

      top.appendChild(author);
      top.appendChild(status);

      const msg = document.createElement("p");
      msg.className = "wish-message";
      msg.textContent = entry.message;

      const time = document.createElement("time");
      time.className = "wish-time tabular";
      time.dateTime = entry.createdAt;
      time.textContent = Utils.formatWishDate(entry.createdAt);

      li.appendChild(top);
      li.appendChild(msg);
      li.appendChild(time);
      wishesListEl.appendChild(li);
    });
  }

  renderWishes(storage.loadWishes());

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = nameInput.value.trim();
    const message = messageInput.value.trim();
    const attendance = form.querySelector('input[name="attendance"]:checked').value;
    const guests = attendance === "hadir" ? Number(guestSelect.value) || 1 : 0;

    if (!name || !message) {
      Utils.showToast("Mohon lengkapi nama dan ucapan Anda");
      return;
    }

    const updated = storage.saveWish({
      id: "wish-" + Date.now(),
      name,
      attendance,
      guests,
      message,
      createdAt: new Date().toISOString(),
    });

    renderWishes(updated);
    messageInput.value = "";
    Utils.showToast("Terima kasih, konfirmasi & ucapan Anda tersimpan");
  });
};

window.UndanganSections.renderGift = function (container, config) {
  const Utils = window.UndanganUtils;
  const gift = config.gift;

  const accountsHtml = gift.accounts
    .map(
      (acc, idx) => `
        <div class="gift-account-row">
          <div>
            <p class="gift-bank">${acc.bank}</p>
            <p class="gift-number tabular">${acc.accountNumber}</p>
            <p class="gift-holder">a.n. ${acc.accountHolder}</p>
          </div>
          <button type="button" class="btn-copy-account"
                  data-copy-number="${acc.accountNumber.replace(/\s+/g, "")}"
                  data-copy-label="${acc.bank}"
                  aria-label="Salin nomor rekening ${acc.bank} ${idx + 1}">
            Salin Rekening
          </button>
        </div>
      `
    )
    .join("");

  container.innerHTML = `
    <div class="section-inner reveal">
      <p class="eyebrow">${gift.eyebrow}</p>
      <h2 class="section-heading">${gift.title}</h2>
      <p class="gift-desc">${gift.description}</p>

      <button type="button" class="btn-editorial btn-editorial--outline"
              id="gift-toggle-btn" aria-expanded="false" aria-controls="gift-panel">
        ${gift.toggleOpenLabel}
      </button>

      <div class="gift-panel" id="gift-panel" aria-hidden="true">
        <div class="gift-panel-inner">
          <div class="gift-account-list">
            ${accountsHtml}
          </div>
        </div>
      </div>
    </div>
  `;

  const toggleBtn = container.querySelector("#gift-toggle-btn");
  const panel = container.querySelector("#gift-panel");

  toggleBtn.addEventListener("click", function () {
    const willOpen = !panel.classList.contains("is-open");
    panel.classList.toggle("is-open", willOpen);
    panel.setAttribute("aria-hidden", String(!willOpen));
    toggleBtn.setAttribute("aria-expanded", String(willOpen));
    toggleBtn.textContent = willOpen
      ? gift.toggleCloseLabel
      : gift.toggleOpenLabel;
  });

  container.querySelectorAll(".btn-copy-account").forEach((btn) => {
    btn.addEventListener("click", async function () {
      const accountNumber = btn.getAttribute("data-copy-number");
      const bankLabel = btn.getAttribute("data-copy-label");
      const ok = await Utils.copyToClipboard(accountNumber);
      Utils.showToast(
        ok
          ? `Nomor rekening ${bankLabel} disalin`
          : "Gagal menyalin nomor rekening"
      );
    });
  });
};
