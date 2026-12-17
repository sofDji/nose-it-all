{
const STORE = 'https://apps.apple.com/app/id6848754929';
// À passer à true quand Apple a mis l'appli en ligne : avant, le lien ne mène nulle part.
const OPEN = false;
const $ = (id) => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const C = { yellow: '#ffc933', coral: '#ff7671', orange: '#ff9148', green: '#6fd75c', blue: '#56aef2', lilac: '#a97df5', pink: '#f57cc3' };
// Un « ? », un « € » ou une unité ne part jamais seul à la ligne.
const glue = (v) => (typeof v === 'string' ? v.replace(/ (?=[?!:€])/g, '\u00a0').replace(/(\d) (?=\d|kg|mg|m\b)/g, '$1\u00a0') : Array.isArray(v) ? v.map(glue) : v);
for (const o of [T.en, T.fr, ...Q]) for (const k in o) if (k !== 'source') o[k] = glue(o[k]);
const START = 3; // La règle part de 1 000.
let lang = (navigator.language || 'en').startsWith('fr') ? 'fr' : 'en';
let at = 0, log = START, touched = false, done = false, nose = 18, look = [0, 0], unit = 2;

const nf = (v, o) => new Intl.NumberFormat(lang, o).format(v);
const times = (v) => nf(v, v < 10 ? { minimumFractionDigits: 1, maximumFractionDigits: 1 } : v < 1e5 ? { maximumFractionDigits: 0 } : { notation: 'compact', maximumFractionDigits: 0 }) + '×';
const round2 = (v) => { const p = 10 ** Math.max(0, Math.floor(Math.log10(v)) - 1); return Math.max(1, Math.round(v / p) * p); };
const guess = () => round2(10 ** log);
const off = () => Math.max(guess() / Q[at].answer, Q[at].answer / guess());

// Mêmes niveaux et mêmes longueurs de nez que dans l'appli (src/game/score.ts).
const levelOf = (x) => (x < 1.2 ? 0 : x < 2 ? 1 : x < 5 ? 2 : x <= 10 ? 3 : 4);
const POINTS = [[1, 2], [2, 26], [5, 66], [10, 124], [42, 400]];
const noseOf = (x) => {
  for (let i = 1; i < POINTS.length; i++) {
    const [x0, y0] = POINTS[i - 1], [x1, y1] = POINTS[i];
    if (x <= x1) return y0 + (Math.log(x / x0) / Math.log(x1 / x0)) * (y1 - y0);
  }
  return 400;
};

// Le dessin des personnages, repris de src/components/Pif.tsx.
const LINE = 'fill="none" stroke="#0e0e0e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"', INK = 'fill="#0e0e0e"';
const bigEyes = (x, y) => `<path fill="#fff" d="M-40 -2a18 18 0 1 0 36 0a18 18 0 1 0 -36 0ZM4 -2a18 18 0 1 0 36 0a18 18 0 1 0 -36 0Z"/><g class="look" transform="translate(${x} ${y})"><circle cx="-22" cy="-2" r="8.5" ${INK}/><circle cx="22" cy="-2" r="8.5" ${INK}/></g>`;
const EYES = {
  open: `<path ${INK} d="M-30 0a8 11.5 0 1 0 16 0a8 11.5 0 1 0 -16 0ZM14 0a8 11.5 0 1 0 16 0a8 11.5 0 1 0 -16 0Z"/>`,
  happy: `<path d="M-33 4Q-22 -12 -11 4M11 4Q22 -12 33 4" ${LINE}/>`,
  wink: `<path ${INK} d="M-30 0a8 11.5 0 1 0 16 0a8 11.5 0 1 0 -16 0Z"/><path d="M11 3Q22 -11 33 3" ${LINE}/>`,
  big: bigEyes(8, 2),
  cross: `<path d="M-31 -9L-13 8M-13 -9L-31 8M13 -9L31 8M31 -9L13 8" ${LINE}/>`,
};
const MOUTH = {
  smile: `<path d="M-15 -3Q0 13 15 -3" ${LINE}/>`,
  grin: `<path ${INK} d="M-20 -7H20C20 19 -20 19 -20 -7Z"/><path fill="#ff6f7d" d="M-11 9Q0 1 11 9Q0 15 -11 9Z"/>`,
  smirk: `<path d="M-12 2Q4 8 14 -5" ${LINE}/>`,
  wave: `<path d="M-18 2Q-9 -9 0 2T18 2" ${LINE}/>`,
  o: `<path ${INK} d="M-7 1a7 8.5 0 1 0 14 0a7 8.5 0 1 0 -14 0Z"/>`,
};
const MOOD = [['happy', 'grin'], ['wink', 'smile'], ['open', 'smirk'], ['big', 'wave'], ['cross', 'o']];
const BODY = 'M8 100A84 84 0 0 1 176 100C180 148 188 190 190 230V900H-6V230C-4 190 4 148 8 100Z';
const nosePath = (n) => `M96 101C${96 + 0.35 * n} 96 ${98 + 0.6 * n} 94 ${98 + n} 94A17 17 0 0 1 ${98 + n} 128C${98 + 0.6 * n} 128 ${96 + 0.35 * n} 127 97 124`;
const head = (eyes, mouth, n, fill, cls = '') => `<g transform="rotate(-4 92 104)"><g transform="translate(90 68)"><g class="eyes ${cls}">${eyes}</g></g><g transform="translate(78 148)">${MOUTH[mouth]}</g><path class="nose" d="${nosePath(n)}" fill="${fill}" stroke="#0e0e0e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const figure = (x, y, w, color, eyes, mouth, n, flip) => `<g transform="translate(${x + (flip ? w * 0.92 : 0)} ${y}) scale(${(flip ? -w : w) / 200} ${w / 200})"><path d="${BODY}" fill="${C[color]}"/>${head(EYES[eyes], mouth, n, C[color])}</g>`;
const gutter = () => parseFloat(getComputedStyle($('q').parentElement).paddingLeft);

// Premier écran : le visage suit la hauteur libre, le nez la largeur de la page.
function drawFace() {
  const { width: w, height: h } = $('face').getBoundingClientRect();
  unit = Math.max(1.02, Math.min(h / 152, w / 330));
  const [eyes, mouth] = done ? MOOD[levelOf(off())] : ['big', 'smile'];
  $('face').setAttribute('viewBox', `0 0 ${w} ${h}`);
  $('face').innerHTML = `<g transform="translate(0 ${h / 2}) scale(${unit}) translate(${gutter() / unit - 44} -106)">${head(done ? EYES[eyes] : bigEyes(...look), mouth, nose, Q[at].skin, done ? '' : 'blink')}</g>`;
}
let frame;
function grow(to) {
  cancelAnimationFrame(frame);
  const from = nose, begin = performance.now(), duration = 480 + Math.min(700, Math.abs(to - from) * 2);
  const put = () => $('face').querySelector('.nose').setAttribute('d', nosePath(nose));
  if (still) { nose = to; put(); return; }
  const tick = (now) => {
    const t = Math.min(1, (now - begin) / duration);
    nose = Math.max(2, from + (to - from) * (1 + 2.1 * (t - 1) ** 3 + 1.1 * (t - 1) ** 2)); put();
    if (t < 1) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
}

// La règle : un grand trait par puissance de dix.
function drawRule() {
  const w = $('rule').clientWidth; if (!w) return;
  const decade = Math.max(130, Math.min(230, w / 3.2)); let out = '';
  for (let d = 0; d <= 9; d++) for (let m = 1; m < 10; m++) {
    const v = d + Math.log10(m), x = w / 2 + (v - log) * decade, main = m === 1;
    if (v > 9 || x < -60 || x > w + 60) continue;
    out += `<path d="M${x} ${main ? 18 : 26}V${main ? 56 : 48}" stroke="#0e0e0e" stroke-width="${main ? 3 : 2}" stroke-opacity="${main ? 1 : 0.32}" stroke-linecap="round"/>`;
    if (main) out += `<text x="${x}" y="82">${nf(10 ** d, d > 5 ? { notation: 'compact' } : {})}</text>`;
  }
  $('ticks').innerHTML = out + `<rect x="${w / 2 - 6}" y="5" width="12" height="58" rx="6" fill="${Q[at].skin}" stroke="#0e0e0e" stroke-width="4"/>`;
  $('rule').dataset.decade = decade;
}
function showNumber() {
  $('num').textContent = touched ? nf(guess()) : '?';
  $('rule').setAttribute('aria-valuenow', guess());
  $('rule').setAttribute('aria-valuetext', `${nf(guess())} ${Q[at][lang][1]}`);
}
const set = (v) => { log = Math.max(0, Math.min(9, v)); touched = true; drawRule(); showNumber(); };

// Cinq erreurs, cinq nez.
const BANDS = [[1.1, 'green', '#b4f7a1'], [1.7, 'yellow', '#ffd84a'], [4, 'orange', '#ffa873'], [10, 'pink', '#ffb0e6'], [42, 'lilac', '#ddbbff']];
let shown = still;
function sizeBands(t) {
  [...$('bands').children].forEach((band, i) => {
    const w = band.clientWidth, h = band.clientHeight, [x, color] = BANDS[i], u = h / 192, pad = gutter();
    // Le nez le plus long s'arrête juste avant le texte.
    const room = (w - pad * 2 - band.lastChild.offsetWidth - 14) / u - 124;
    const n = 2 + (noseOf(x) - 2) * Math.min(2.6, room / 398) * t, [eyes, mouth] = MOOD[i], svg = band.firstChild;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = `<g transform="translate(${pad} ${h * 0.08}) scale(${u})"><path d="${BODY}" fill="${C[color]}"/>${head(EYES[eyes], mouth, n, C[color])}</g>`;
  });
}
const watch = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting || shown) return;
  shown = true; watch.disconnect();
  const begin = performance.now();
  const tick = (now) => { const t = Math.min(1, (now - begin) / 1100); sizeBands(1 + 1.9 * (t - 1) ** 3 + 0.9 * (t - 1) ** 2); if (t < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}, { threshold: 0.25 });
watch.observe($('bands'));

function drawHero() {
  const t = T[lang], q = Q[at], [text, name, steps] = q[lang];
  $('top').style.setProperty('--skin', q.skin);
  $('q').textContent = text; $('unit').textContent = name;
  $('desk').classList.toggle('open', done); $('said').hidden = !done;
  $('hint').textContent = done ? t.said(nf(q.answer), nf(guess())) : t.hint;
  $('goText').textContent = !done ? t.lock : at < Q.length - 1 ? t.next : t.app;
  if (done) {
    $('score').textContent = times(off()); $('level').textContent = t.levels[levelOf(off())];
    $('math').innerHTML = steps.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('') + `<p>${t.source}<a href="${q.source[1]}">${q.source[0]}</a></p>`;
  }
  drawFace(); drawRule(); showNumber();
}
function drawPage() {
  const t = T[lang]; document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach((e) => { e.textContent = t[e.dataset.t]; });
  $('say').innerHTML = t.proB.map((p) => (typeof p === 'string' ? p : `<mark style="--m:${p[0]}">${p[1]}</mark>`)).join('');
  $('lang').textContent = t.other; $('lang').lang = lang === 'fr' ? 'en' : 'fr';
  $('rule').setAttribute('aria-label', t.slide);
  if (OPEN) $('store').href = STORE;
  else { $('store').classList.add('soon'); $('store').firstElementChild.textContent = t.soon; }
  $('privacy').href = `privacy${lang === 'fr' ? '-fr' : ''}.html`;
  $('tiles').innerHTML = t.tiles.map(([h, p], i) => `<article class="tile" style="background:${TILE[i][0]}"><h3>${h}</h3><p>${p}</p><b aria-hidden="true">${TILE[i][1]}</b></article>`).join('');
  $('shots').innerHTML = ['guess', 'answer', 'score'].map((n, i) => `<figure><img src="img/${n}-${lang}.webp" width="780" height="1688" alt=""><figcaption>${t.shots[i]}</figcaption></figure>`).join('');
  $('bands').innerHTML = BANDS.map(([x, , bg], i) => `<div class="band" style="background:${bg}"><svg aria-hidden="true"></svg><p><b>${times(x)}</b>${t.levels[i]}</p></div>`).join('');
  drawHero(); sizeBands(shown ? 1 : 0);
}
$('gang').innerHTML = figure(-20, 130, 250, 'blue', 'open', 'smile', 30) + figure(1200, 120, 260, 'orange', 'wink', 'smile', 34, true) + figure(150, 70, 270, 'pink', 'big', 'o', 24) + figure(1000, 74, 270, 'lilac', 'happy', 'grin', 22, true) + figure(390, 40, 300, 'yellow', 'happy', 'grin', 40) + figure(760, 48, 300, 'coral', 'open', 'smirk', 18, true);

let drag = null;
const rule = $('rule');
rule.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, log }; rule.setPointerCapture(e.pointerId); });
rule.addEventListener('pointermove', (e) => { if (drag) set(drag.log - (e.clientX - drag.x) / +rule.dataset.decade); });
for (const name of ['pointerup', 'pointercancel']) rule.addEventListener(name, () => { drag = null; });
rule.addEventListener('keydown', (e) => {
  const step = { ArrowRight: 0.05, ArrowUp: 0.05, ArrowLeft: -0.05, ArrowDown: -0.05, PageUp: 1, PageDown: -1 }[e.key];
  if (step) { e.preventDefault(); set(log + step); }
});
$('go').addEventListener('click', () => {
  if (!done) {
    if (!touched) set(log);
    done = true; drawHero();
    // L'échelle de l'appli, agrandie à la largeur de la page. Au-delà de 10×, le nez sort de l'écran.
    grow(Math.max(2, (noseOf(off()) / 124) * (innerWidth / unit) * 0.72));
  } else if (at === Q.length - 1) $('get').scrollIntoView();
  else { at++; done = false; touched = false; log = START; drawHero(); grow(18); }
});
$('lang').addEventListener('click', () => { lang = lang === 'fr' ? 'en' : 'fr'; drawPage(); });
// Les yeux suivent la souris tant que la réponse n'est pas tombée.
addEventListener('pointermove', (e) => {
  if (done || e.pointerType === 'touch') return;
  const r = $('face').getBoundingClientRect(), dx = e.clientX - r.left - gutter() - 46 * unit, dy = e.clientY - r.top - r.height * 0.3, d = Math.hypot(dx, dy) || 1;
  look = [(dx / d) * 8, (dy / d) * 8];
  $('face').querySelector('.look')?.setAttribute('transform', `translate(${look})`);
});
const resize = new ResizeObserver(() => { drawFace(); drawRule(); sizeBands(shown ? 1 : 0); });
resize.observe($('face')); resize.observe($('bands'));
drawPage();
}
