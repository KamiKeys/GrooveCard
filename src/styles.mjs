import { THEMES } from './themes.mjs';

const SANS = '-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif';
const MONO = 'ui-monospace,SFMono-Regular,Menlo,monospace';

const esc = (str) =>
  String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const clampProgress = (n) => Math.max(0, Math.min(100, Number.isFinite(Number(n)) ? Number(n) : 60));

function renderHeading(heading, headingColor, theme) {
  if (!heading) return { offsetY: 0, markup: '' };
  const color = headingColor || theme.fg;
  return {
    offsetY: 36,
    markup: `<text x="2" y="20" fill="${color}" font-family="${SANS}" font-size="16" font-weight="700">${esc(heading)}</text>`,
  };
}

export const STYLES = {
  vinyl({ title, artist, subtitle, theme, progress, coverDataUri, heading, headingColor }) {
    const t = THEMES[theme] || THEMES.emerald;
    const pct = clampProgress(progress);
    const barW = Math.round((338 * pct) / 100);
    const { offsetY, markup } = renderHeading(heading, headingColor, t);
    const H = 200 + offsetY;
    const cy = 86 + offsetY;
    const eqY = 146 + offsetY;

    const art = coverDataUri
      ? `<image href="${coverDataUri}" x="28" y="${cy - 56}" width="112" height="112" preserveAspectRatio="xMidYMid slice" clip-path="url(#dc)"/>`
      : `<g clip-path="url(#dc)">
<rect x="28" y="${cy - 56}" width="112" height="112" fill="url(#cov)"/>
<circle cx="102" cy="${cy - 22}" r="18" fill="${t.cover3}" opacity="0.65"/>
<path d="M24 ${cy + 20} Q62 ${cy - 14} 94 ${cy + 8} T144 ${cy} L144 ${cy + 60} L24 ${cy + 60} Z" fill="${t.cover2}" opacity="0.85"/>
<circle cx="84" cy="${cy}" r="46" stroke="#ffffff" stroke-opacity="0.14" fill="none"/>
<circle cx="84" cy="${cy}" r="34" stroke="#ffffff" stroke-opacity="0.12" fill="none"/>
</g>`;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 ${H}" width="390" height="${H}" fill="none">
<style>
@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes eq1{0%,100%{transform:scaleY(0.22)}50%{transform:scaleY(1)}}
@keyframes eq2{0%,100%{transform:scaleY(0.32)}50%{transform:scaleY(0.95)}}
@keyframes eq3{0%,100%{transform:scaleY(0.18)}50%{transform:scaleY(1)}}
.disc{transform-origin:84px ${cy}px;animation:spin 14s linear infinite}
.b1{transform-origin:332px ${eqY}px;animation:eq1 0.85s ease-in-out infinite}
.b2{transform-origin:340px ${eqY}px;animation:eq2 0.62s ease-in-out infinite 0.12s}
.b3{transform-origin:348px ${eqY}px;animation:eq3 0.92s ease-in-out infinite 0.25s}
.b4{transform-origin:356px ${eqY}px;animation:eq2 0.70s ease-in-out infinite 0.08s}
.b5{transform-origin:364px ${eqY}px;animation:eq1 0.88s ease-in-out infinite 0.20s}
</style>
<defs>
<linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" stop-color="${t.bg1}"/>
<stop offset="55%" stop-color="${t.bg2}"/>
<stop offset="100%" stop-color="${t.bg3}"/>
</linearGradient>
<linearGradient id="cov" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" stop-color="${t.cover1}"/>
<stop offset="100%" stop-color="${t.cover2}"/>
</linearGradient>
<clipPath id="dc"><circle cx="84" cy="${cy}" r="56"/></clipPath>
</defs>
${markup}
<rect x="0.5" y="${0.5 + offsetY}" width="389" height="199" rx="14" fill="url(#bg)" stroke="${t.stroke}"/>
<g class="disc">
<circle cx="84" cy="${cy}" r="58" fill="#0d1117" stroke="${t.stroke}" stroke-width="1.2"/>
${art}
<circle cx="84" cy="${cy}" r="56" stroke="#ffffff" stroke-opacity="0.2" stroke-width="1"/>
<circle cx="84" cy="${cy}" r="12" fill="${t.bg1}" stroke="${t.muted}" stroke-width="1.4"/>
<circle cx="84" cy="${cy}" r="3.5" fill="${t.fg}"/>
</g>
<text x="164" y="${72 + offsetY}" fill="${t.fg}" font-family="${SANS}" font-size="23" font-weight="700">${esc(title)}</text>
<text x="164" y="${96 + offsetY}" fill="${t.sub}" font-family="${SANS}" font-size="14" font-weight="500">${esc(artist)}</text>
<text x="164" y="${116 + offsetY}" fill="${t.muted}" font-family="${MONO}" font-size="12">${esc(subtitle)}</text>
<rect x="26" y="${168 + offsetY}" width="338" height="4" rx="2" fill="${t.trackBg}"/>
<rect x="26" y="${168 + offsetY}" width="${barW}" height="4" rx="2" fill="${t.accent}"/>
<rect class="b1" x="330" y="${124 + offsetY}" width="4.5" height="22" rx="2" fill="${t.accent}"/>
<rect class="b2" x="338" y="${124 + offsetY}" width="4.5" height="22" rx="2" fill="${t.accent}"/>
<rect class="b3" x="346" y="${124 + offsetY}" width="4.5" height="22" rx="2" fill="${t.accent}"/>
<rect class="b4" x="354" y="${124 + offsetY}" width="4.5" height="22" rx="2" fill="${t.accent}"/>
<rect class="b5" x="362" y="${124 + offsetY}" width="4.5" height="22" rx="2" fill="${t.accent}"/>
</svg>`;
  },

  cassette({ title, artist, subtitle, theme, progress, heading, headingColor }) {
    const t = THEMES[theme] || THEMES.emerald;
    const pct = clampProgress(progress);
    const barW = Math.round((106 * pct) / 100);
    const { offsetY, markup } = renderHeading(heading, headingColor, t);
    const H = 200 + offsetY;
    const ry = 123 + offsetY;
    const meta = [artist, subtitle].filter(Boolean).join(' · ');

    const reel = (cls, cx) => `<g class="${cls}">
<circle cx="${cx}" cy="${ry}" r="22" fill="#0f172a" stroke="${t.muted}" stroke-width="1.5"/>
<circle cx="${cx}" cy="${ry}" r="14" fill="none" stroke="${t.accent}" stroke-width="2" stroke-dasharray="4 4"/>
<circle cx="${cx}" cy="${ry}" r="7" fill="${t.bg1}" stroke="${t.fg}" stroke-width="1.5"/>
<line x1="${cx - 7}" y1="${ry}" x2="${cx + 7}" y2="${ry}" stroke="${t.fg}" stroke-width="1.5"/>
<line x1="${cx}" y1="${ry - 7}" x2="${cx}" y2="${ry + 7}" stroke="${t.fg}" stroke-width="1.5"/>
</g>`;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 ${H}" width="390" height="${H}" fill="none">
<style>
@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
.r1{transform-origin:112px ${ry}px;animation:spin 7s linear infinite}
.r2{transform-origin:278px ${ry}px;animation:spin 7s linear infinite}
</style>
<defs>
<linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" stop-color="${t.bg1}"/>
<stop offset="100%" stop-color="${t.bg3}"/>
</linearGradient>
</defs>
${markup}
<rect x="2" y="${2 + offsetY}" width="386" height="196" rx="16" fill="url(#bg)" stroke="${t.stroke}" stroke-width="2"/>
<circle cx="18" cy="${18 + offsetY}" r="4" fill="${t.trackBg}"/>
<circle cx="372" cy="${18 + offsetY}" r="4" fill="${t.trackBg}"/>
<circle cx="18" cy="${182 + offsetY}" r="4" fill="${t.trackBg}"/>
<circle cx="372" cy="${182 + offsetY}" r="4" fill="${t.trackBg}"/>
<rect x="26" y="${16 + offsetY}" width="338" height="62" rx="8" fill="${t.labelBg}"/>
<rect x="26" y="${16 + offsetY}" width="338" height="14" rx="4" fill="${t.accent}"/>
<text x="40" y="${51 + offsetY}" fill="${t.labelFg}" font-family="${SANS}" font-size="18" font-weight="700">${esc(title)}</text>
<text x="40" y="${69 + offsetY}" fill="${t.labelFg}" opacity="0.72" font-family="${MONO}" font-size="12">${esc(meta)}</text>
<text x="350" y="${51 + offsetY}" text-anchor="end" fill="${t.accent}" font-family="${MONO}" font-size="13" font-weight="700">SIDE A</text>
<rect x="54" y="${90 + offsetY}" width="282" height="66" rx="12" fill="#090d14" stroke="${t.stroke}" stroke-width="1.5"/>
<rect x="130" y="${106 + offsetY}" width="130" height="34" rx="4" fill="${t.bg2}" stroke="${t.trackBg}"/>
<rect x="142" y="${121 + offsetY}" width="106" height="4" rx="2" fill="${t.trackBg}"/>
<rect x="142" y="${121 + offsetY}" width="${barW}" height="4" rx="2" fill="${t.accent}"/>
${reel('r1', 112)}
${reel('r2', 278)}
<path d="M98 ${198 + offsetY} L112 ${168 + offsetY} H278 L292 ${198 + offsetY} Z" fill="${t.bg2}" stroke="${t.stroke}" stroke-width="1.5"/>
<circle cx="136" cy="${183 + offsetY}" r="5" fill="${t.bg1}" stroke="${t.stroke}"/>
<circle cx="254" cy="${183 + offsetY}" r="5" fill="${t.bg1}" stroke="${t.stroke}"/>
<rect x="176" y="${179 + offsetY}" width="38" height="8" rx="4" fill="${t.accent}" opacity="0.85"/>
</svg>`;
  },

  cd({ title, artist, subtitle, theme, progress, coverDataUri, heading, headingColor }) {
    const t = THEMES[theme] || THEMES.emerald;
    const pct = clampProgress(progress);
    const barW = Math.round((194 * pct) / 100);
    const { offsetY, markup } = renderHeading(heading, headingColor, t);
    const H = 200 + offsetY;
    const cy = 100 + offsetY;

    const face = coverDataUri
      ? `<image href="${coverDataUri}" x="26" y="${cy - 62}" width="124" height="124" preserveAspectRatio="xMidYMid slice" clip-path="url(#cc)"/>
<circle cx="88" cy="${cy}" r="62" fill="url(#holo)" opacity="0.28"/>`
      : `<circle cx="88" cy="${cy}" r="62" fill="url(#holo)"/>`;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 ${H}" width="390" height="${H}" fill="none">
<style>
@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
.disc{transform-origin:88px ${cy}px;animation:spin 10s linear infinite}
</style>
<defs>
<linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" stop-color="${t.bg1}"/>
<stop offset="100%" stop-color="${t.bg3}"/>
</linearGradient>
<linearGradient id="holo" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" stop-color="#e2e8f0"/>
<stop offset="24%" stop-color="#67e8f9"/>
<stop offset="50%" stop-color="#f9a8d4"/>
<stop offset="74%" stop-color="#fde68a"/>
<stop offset="100%" stop-color="#cbd5e1"/>
</linearGradient>
<linearGradient id="sh" x1="0%" y1="0%" x2="100%" y2="0%">
<stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
<stop offset="50%" stop-color="#ffffff" stop-opacity="0.5"/>
<stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
</linearGradient>
<clipPath id="cc"><circle cx="88" cy="${cy}" r="62"/></clipPath>
</defs>
${markup}
<rect x="0.5" y="${0.5 + offsetY}" width="389" height="199" rx="14" fill="url(#bg)" stroke="${t.stroke}"/>
<rect x="0.5" y="${0.5 + offsetY}" width="16" height="199" rx="6" fill="${t.trackBg}" opacity="0.45"/>
<g class="disc">
${face}
<g clip-path="url(#cc)">
<polygon points="88,${cy} 18,${cy - 60} 58,${cy - 72}" fill="url(#sh)"/>
<polygon points="88,${cy} 158,${cy + 60} 118,${cy + 72}" fill="url(#sh)"/>
<circle cx="88" cy="${cy}" r="48" stroke="#ffffff" stroke-opacity="0.32" fill="none"/>
<circle cx="88" cy="${cy}" r="34" stroke="#ffffff" stroke-opacity="0.22" fill="none"/>
</g>
<circle cx="88" cy="${cy}" r="62" stroke="#ffffff" stroke-opacity="0.45" stroke-width="1.2"/>
<circle cx="88" cy="${cy}" r="20" fill="${t.bg2}" fill-opacity="0.72" stroke="#ffffff" stroke-opacity="0.55" stroke-width="1.2"/>
<circle cx="88" cy="${cy}" r="10" fill="${t.bg1}" stroke="${t.stroke}" stroke-width="1.5"/>
</g>
<text x="170" y="${76 + offsetY}" fill="${t.accent}" font-family="${MONO}" font-size="12" font-weight="700">${esc(subtitle || 'TRACK 01')}</text>
<text x="170" y="${104 + offsetY}" fill="${t.fg}" font-family="${SANS}" font-size="22" font-weight="700">${esc(title)}</text>
<text x="170" y="${126 + offsetY}" fill="${t.sub}" font-family="${SANS}" font-size="14">${esc(artist)}</text>
<rect x="170" y="${146 + offsetY}" width="194" height="4" rx="2" fill="${t.trackBg}"/>
<rect x="170" y="${146 + offsetY}" width="${barW}" height="4" rx="2" fill="${t.accent}"/>
</svg>`;
  },

  compact({ title, artist, subtitle, theme, progress, coverDataUri, heading, headingColor }) {
    const t = THEMES[theme] || THEMES.emerald;
    const pct = clampProgress(progress);
    const barW = Math.round((400 * pct) / 100);
    const { offsetY, markup } = renderHeading(heading, headingColor, t);
    const H = 94 + offsetY;
    const cy = 47 + offsetY;
    const eqY = 60 + offsetY;
    const meta = [artist, subtitle].filter(Boolean).join(' · ');

    const art = coverDataUri
      ? `<image href="${coverDataUri}" x="19" y="${cy - 28}" width="56" height="56" preserveAspectRatio="xMidYMid slice" clip-path="url(#mc)"/>`
      : `<g clip-path="url(#mc)">
<rect x="19" y="${cy - 28}" width="56" height="56" fill="url(#cov)"/>
<path d="M18 ${cy + 9} Q38 ${cy - 7} 52 ${cy + 3} T78 ${cy - 1} L78 ${cy + 31} L18 ${cy + 31} Z" fill="${t.cover2}" opacity="0.8"/>
</g>`;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 ${H}" width="440" height="${H}" fill="none">
<style>
@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes eq1{0%,100%{transform:scaleY(0.22)}50%{transform:scaleY(1)}}
@keyframes eq2{0%,100%{transform:scaleY(0.32)}50%{transform:scaleY(0.95)}}
@keyframes eq3{0%,100%{transform:scaleY(0.18)}50%{transform:scaleY(1)}}
.disc{transform-origin:47px ${cy}px;animation:spin 14s linear infinite}
.b1{transform-origin:356px ${eqY}px;animation:eq1 0.85s ease-in-out infinite}
.b2{transform-origin:364px ${eqY}px;animation:eq2 0.62s ease-in-out infinite 0.12s}
.b3{transform-origin:372px ${eqY}px;animation:eq3 0.92s ease-in-out infinite 0.25s}
.b4{transform-origin:380px ${eqY}px;animation:eq2 0.70s ease-in-out infinite 0.08s}
.b5{transform-origin:388px ${eqY}px;animation:eq1 0.88s ease-in-out infinite 0.20s}
.b6{transform-origin:396px ${eqY}px;animation:eq2 0.66s ease-in-out infinite 0.15s}
.b7{transform-origin:404px ${eqY}px;animation:eq1 0.80s ease-in-out infinite 0.05s}
</style>
<defs>
<linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" stop-color="${t.bg1}"/>
<stop offset="100%" stop-color="${t.bg3}"/>
</linearGradient>
<linearGradient id="cov" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" stop-color="${t.cover1}"/>
<stop offset="100%" stop-color="${t.cover3}"/>
</linearGradient>
<clipPath id="mc"><circle cx="47" cy="${cy}" r="28"/></clipPath>
</defs>
${markup}
<rect x="0.5" y="${0.5 + offsetY}" width="439" height="93" rx="14" fill="url(#bg)" stroke="${t.stroke}"/>
<g class="disc">
<circle cx="47" cy="${cy}" r="29" fill="#0d1117" stroke="${t.stroke}"/>
${art}
<circle cx="47" cy="${cy}" r="6" fill="${t.bg1}" stroke="${t.muted}" stroke-width="1"/>
</g>
<text x="92" y="${42 + offsetY}" fill="${t.fg}" font-family="${SANS}" font-size="18" font-weight="700">${esc(title)}</text>
<text x="92" y="${62 + offsetY}" fill="${t.muted}" font-family="${SANS}" font-size="13">${esc(meta)}</text>
<rect class="b1" x="354" y="${34 + offsetY}" width="4" height="26" rx="2" fill="${t.accent}"/>
<rect class="b2" x="362" y="${34 + offsetY}" width="4" height="26" rx="2" fill="${t.accent}"/>
<rect class="b3" x="370" y="${34 + offsetY}" width="4" height="26" rx="2" fill="${t.accent}"/>
<rect class="b4" x="378" y="${34 + offsetY}" width="4" height="26" rx="2" fill="${t.accent}"/>
<rect class="b5" x="386" y="${34 + offsetY}" width="4" height="26" rx="2" fill="${t.accent}"/>
<rect class="b6" x="394" y="${34 + offsetY}" width="4" height="26" rx="2" fill="${t.accent}"/>
<rect class="b7" x="402" y="${34 + offsetY}" width="4" height="26" rx="2" fill="${t.accent}"/>
<rect x="20" y="${83 + offsetY}" width="400" height="3" rx="1.5" fill="${t.trackBg}"/>
<rect x="20" y="${83 + offsetY}" width="${barW}" height="3" rx="1.5" fill="${t.accent}"/>
</svg>`;
  },
};
