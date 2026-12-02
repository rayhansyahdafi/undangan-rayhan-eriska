/**
 * ============================================================================
 * ORNAMEN FINE LINE-ART NUSANTARA (SVG CUSTOM — STROKE-WIDTH 1PX)
 * ============================================================================
 * Seluruh ornamen menggunakan garis tipis 1px tanpa gradien metalik agar
 * menyatu sebagai cetakan undangan fine-art di atas kertas kapas.
 */

window.UndanganOrnaments = (function () {
  /**
   * Siluet fine line-art Gunungan & lengkung Archway untuk sampul (Cover Screen).
   */
  function createCoverGununganArchSvg(nuansaAdat) {
    const isArchDominant = nuansaAdat === "minang" || nuansaAdat === "nusantara-netral";
    const innerTopCurve = isArchDominant
      ? `<path d="M52 210 C52 105, 130 56, 180 34 C230 56, 308 105, 308 210" stroke="currentColor" stroke-width="1" fill="none" vector-effect="non-scaling-stroke"/>`
      : `<path d="M56 225 C58 145, 118 82, 180 28 C242 82, 302 145, 304 225" stroke="currentColor" stroke-width="1" fill="none" vector-effect="non-scaling-stroke"/>`;

    return `
      <svg viewBox="0 0 360 620" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Bingkai Lengkung Utama -->
        <path d="M22 598 L22 192 C22 98, 96 42, 180 14 C264 42, 338 98, 338 192 L338 598 Z"
              stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"/>
        <!-- Garis Gunungan Dalam -->
        ${innerTopCurve}
        <!-- Aksentuasi Puncak Gunungan Halus -->
        <path d="M180 14 L180 46" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"/>
        <path d="M180 46 L187 56 L180 66 L173 56 Z" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"/>
        <!-- Garis Horizon Bawah Tipis -->
        <line x1="48" y1="572" x2="312" y2="572" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"/>
        <circle cx="180" cy="572" r="3" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"/>
      </svg>
    `;
  }

  /**
   * Monogram custom SVG inisial mempelai dalam bingkai belah ketupat / segel klasik.
   */
  function createMonogramSvg(couple) {
    const first = (couple?.groom?.shortName || "R").trim().charAt(0).toUpperCase();
    const second = (couple?.bride?.shortName || "E").trim().charAt(0).toUpperCase();

    return `
      <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="20" y="20" width="56" height="56" transform="rotate(45 48 48)"
              stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"/>
        <circle cx="48" cy="48" r="32"
                stroke="currentColor" stroke-width="1" stroke-dasharray="2 3" vector-effect="non-scaling-stroke"/>
        <path d="M48 8 L48 16 M48 80 L48 88 M8 48 L16 48 M80 48 L88 48"
              stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"/>
        <text x="36" y="54" text-anchor="middle"
              font-family="Cormorant Garamond, Georgia, serif" font-size="22" font-style="italic"
              fill="currentColor">${first}</text>
        <text x="48" y="51" text-anchor="middle"
              font-family="Cormorant Garamond, Georgia, serif" font-size="13"
              fill="currentColor" opacity="0.8">&amp;</text>
        <text x="60" y="54" text-anchor="middle"
              font-family="Cormorant Garamond, Georgia, serif" font-size="22" font-style="italic"
              fill="currentColor">${second}</text>
      </svg>
    `;
  }

  /**
   * Pembatas antarbagian (Gunungan mini / simetri wajik tipis).
   */
  function createSectionDividerSvg() {
    return `
      <svg width="42" height="20" viewBox="0 0 42 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M21 2 L28 10 L21 18 L14 10 Z" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"/>
        <circle cx="21" cy="10" r="1.5" fill="currentColor"/>
        <path d="M4 10 L11 10 M31 10 L38 10" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"/>
      </svg>
    `;
  }

  /**
   * Watermark sudut Motif Batik Kawung geometris (digunakan pada opacity 0.04-0.06).
   */
  function createKawungCornerSvg() {
    return `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke">
          <!-- Unit Kawung 1 (Sudut Kanan Atas) -->
          <ellipse cx="110" cy="30" rx="18" ry="8" transform="rotate(45 110 30)"/>
          <ellipse cx="110" cy="30" rx="18" ry="8" transform="rotate(-45 110 30)"/>
          <circle cx="110" cy="30" r="3"/>
          <!-- Unit Kawung 2 -->
          <ellipse cx="64" cy="30" rx="16" ry="7" transform="rotate(45 64 30)"/>
          <ellipse cx="64" cy="30" rx="16" ry="7" transform="rotate(-45 64 30)"/>
          <circle cx="64" cy="30" r="2.5"/>
          <!-- Unit Kawung 3 -->
          <ellipse cx="110" cy="76" rx="16" ry="7" transform="rotate(45 110 76)"/>
          <ellipse cx="110" cy="76" rx="16" ry="7" transform="rotate(-45 110 76)"/>
          <circle cx="110" cy="76" r="2.5"/>
          <!-- Unit Kawung 4 (Pudar diagonal) -->
          <ellipse cx="64" cy="76" rx="12" ry="5.5" transform="rotate(45 64 76)" opacity="0.6"/>
          <ellipse cx="64" cy="76" rx="12" ry="5.5" transform="rotate(-45 64 76)" opacity="0.6"/>
        </g>
      </svg>
    `;
  }

  return {
    createCoverGununganArchSvg,
    createMonogramSvg,
    createSectionDividerSvg,
    createKawungCornerSvg,
  };
})();
