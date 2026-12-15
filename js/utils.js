/**
 * ============================================================================
 * UTILITAS UNDANGAN — URL GUEST, KALENDER .ICS, CLIPBOARD, REVEAL & AUDIO
 * ============================================================================
 */

window.UndanganUtils = (function () {
  let toastTimer = null;

  /**
   * Mengambil nama tamu dari query string ?to=Nama+Tamu (atau cadangan ?nama=Nama+Tamu)
   * menggunakan URLSearchParams dengan fallback aman, termasuk menangani '&' yang tidak di-encode
   * pada penulisan link manual seperti ?to=SeptianSahrul&DindaGunawan.
   */
  function getGuestNameFromUrl(fallbackName) {
    const safeFallback =
      typeof fallbackName === "string" && fallbackName.trim().length > 0
        ? fallbackName.trim()
        : "Tamu Undangan";

    try {
      const search = window.location.search || "";
      const params = new URLSearchParams(search);
      const normalize = (val) =>
        String(val || "")
          .replace(/\+/g, " ")
          .replace(/\s+/g, " ")
          .trim();

      const decodeSegment = (raw) => {
        try {
          return normalize(decodeURIComponent(raw));
        } catch (_) {
          return normalize(raw);
        }
      };

      const readParamWithUnencodedAmp = (key) => {
        const rawParts = search.replace(/^\?/, "").split("&");
        const prefix = key + "=";
        const collected = [];
        let capturing = false;

        for (let i = 0; i < rawParts.length; i += 1) {
          const part = rawParts[i];
          if (!capturing) {
            if (part.toLowerCase().startsWith(prefix.toLowerCase())) {
              capturing = true;
              const val = decodeSegment(part.slice(prefix.length));
              if (val) collected.push(val);
            }
          } else {
            if (part.includes("=")) break;
            const extra = decodeSegment(part);
            if (extra) collected.push(extra);
          }
        }

        if (collected.length > 0) return collected.join(" & ");
        return normalize(params.get(key));
      };

      const primary = readParamWithUnencodedAmp("to");
      const secondary = readParamWithUnencodedAmp("nama");
      return primary || secondary || safeFallback;
    } catch (_) {
      return safeFallback;
    }
  }

  /**
   * Menampilkan toast notifikasi editorial yang tipis.
   */
  function showToast(message) {
    const toast = document.getElementById("editorial-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-shown");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-shown");
    }, 2600);
  }

  /**
   * Menyalin teks ke clipboard dengan fallback execCommand.
   */
  async function copyToClipboard(text) {
    const cleanText = String(text || "").trim();
    if (!cleanText) return false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(cleanText);
        return true;
      } catch (_) {
        // Lanjut ke fallback textarea
      }
    }

    const helper = document.createElement("textarea");
    helper.value = cleanText;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.left = "-9999px";
    document.body.appendChild(helper);
    helper.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (_) {
      copied = false;
    }
    document.body.removeChild(helper);
    return copied;
  }

  /**
   * Mengonversi tanggal ISO ke format UTC YYYYMMDDTHHMMSSZ untuk file .ics.
   */
  function toIcsUtcString(isoDate) {
    const d = new Date(isoDate);
    if (Number.isNaN(d.getTime())) return "";
    const pad = (n) => String(n).padStart(2, "0");
    return (
      d.getUTCFullYear() +
      pad(d.getUTCMonth() + 1) +
      pad(d.getUTCDate()) +
      "T" +
      pad(d.getUTCHours()) +
      pad(d.getUTCMinutes()) +
      pad(d.getUTCSeconds()) +
      "Z"
    );
  }

  /**
   * Menghasilkan tautan langsung untuk menambahkan acara ke Google Calendar tamu.
   */
  function buildGoogleCalendarUrl(eventData) {
    const dtStart = toIcsUtcString(eventData.startISO);
    const dtEnd = toIcsUtcString(eventData.endISO);
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: eventData.title || "",
      dates: `${dtStart}/${dtEnd}`,
      details: eventData.description || "",
      location: eventData.location || "",
      ctz: "Asia/Jakarta",
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  /**
   * Menghasilkan dan mengunduh file kalender .ics (RFC 5545).
   */
  function downloadIcsCalendar(eventData) {
    const dtStart = toIcsUtcString(eventData.startISO);
    const dtEnd = toIcsUtcString(eventData.endISO);
    const dtStamp = toIcsUtcString(new Date().toISOString());

    const escapeIcs = (str) =>
      String(str || "")
        .replace(/\\/g, "\\\\")
        .replace(/;/g, "\\;")
        .replace(/,/g, "\\,")
        .replace(/\n/g, "\\n");

    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Undangan Nusantara Heritage//ID",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:undangan-${Date.now()}@nusantara-heritage.local`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:${escapeIcs(eventData.title)}`,
      `DESCRIPTION:${escapeIcs(eventData.description)}`,
      `LOCATION:${escapeIcs(eventData.location)}`,
      "STATUS:CONFIRMED",
      "END:VEVENT",
      "END:VCALENDAR",
    ];

    const blob = new Blob([lines.join("\r\n")], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "simpan-jadwal-pernikahan.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /**
   * Memformat tanggal ucapan agar ringkas dan terbaca rapi.
   */
  function formatWishDate(isoString) {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return "Baru saja";
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  /**
   * Menginisialisasi scroll-reveal halus (translateY(12px) + opacity)
   * dengan dukungan prefers-reduced-motion.
   */
  function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /**
   * Kontroler Audio Latar:
   * - Memakai file audio dari `config.audio.src` jika tersedia.
   * - Jika kosong/gagal muat, memainkan alunan pentatonik Laras Pelog lembut
   *   via Web Audio API agar tetap berfungsi mulus tanpa file eksternal.
   */
  function createAudioController(audioConfig) {
    let isPlaying = false;
    let htmlAudio = null;
    let audioCtx = null;
    let synthTimer = null;
    let masterGain = null;

    const pelogNotesHz = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
    let stepIndex = 0;
    const motif = [0, 2, 3, 4, 2, 1, 3, 0, 4, 5, 3, 2];

    if (audioConfig && audioConfig.src) {
      htmlAudio = new Audio(audioConfig.src);
      htmlAudio.loop = true;
      htmlAudio.preload = "metadata";
      htmlAudio.volume = 0.78;
    }

    function playSoftPelogNote() {
      if (!audioCtx || !masterGain || !isPlaying) return;
      const now = audioCtx.currentTime;
      const freq = pelogNotesHz[motif[stepIndex % motif.length]];
      stepIndex += 1;

      const osc = audioCtx.createOscillator();
      const harmonic = audioCtx.createOscillator();
      const noteGain = audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      harmonic.type = "triangle";
      harmonic.frequency.setValueAtTime(freq * 2, now);

      const harmonicGain = audioCtx.createGain();
      harmonicGain.gain.setValueAtTime(0.08, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.11, now + 0.32);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

      osc.connect(noteGain);
      harmonic.connect(harmonicGain);
      harmonicGain.connect(noteGain);
      noteGain.connect(masterGain);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + 3.6);
      harmonic.stop(now + 3.6);
    }

    function startSynth() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      if (!audioCtx) {
        audioCtx = new AudioCtx();
        const filter = audioCtx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 900;
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.25;
        masterGain.connect(filter);
        filter.connect(audioCtx.destination);
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      playSoftPelogNote();
      if (synthTimer) window.clearInterval(synthTimer);
      synthTimer = window.setInterval(playSoftPelogNote, 2400);
      return true;
    }

    function stopSynth() {
      if (synthTimer) {
        window.clearInterval(synthTimer);
        synthTimer = null;
      }
      if (audioCtx && audioCtx.state === "running") {
        audioCtx.suspend();
      }
    }

    async function play() {
      if (isPlaying) return true;
      isPlaying = true;

      if (htmlAudio) {
        try {
          await htmlAudio.play();
          return true;
        } catch (_) {
          // Fallback ke synth jika file lokal belum ada atau diblokir
        }
      }
      const started = startSynth();
      if (!started) isPlaying = false;
      return isPlaying;
    }

    function pause() {
      isPlaying = false;
      if (htmlAudio) htmlAudio.pause();
      stopSynth();
    }

    async function toggle() {
      if (isPlaying) {
        pause();
        return false;
      }
      await play();
      return isPlaying;
    }

    return {
      play,
      pause,
      toggle,
      getIsPlaying: () => isPlaying,
    };
  }

  return {
    getGuestNameFromUrl,
    showToast,
    copyToClipboard,
    buildGoogleCalendarUrl,
    downloadIcsCalendar,
    formatWishDate,
    initScrollReveal,
    createAudioController,
  };
})();
