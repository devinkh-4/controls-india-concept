// Controls India — concept v4
const IMG = 'assets/products/';
const LOGO = (n) => `assets/logos/${n}.png`;

// Real models from their IndiaMART catalogue.
const PRODUCTS = [
  { brand: 'Megger', model: 'MIT410/2', spec: 'Insulation resistance tester, up to 1 kV, 200 GΩ, CAT IV', cat: 'insulation', img: '12916427-image-0901-8.jpg' },
  { brand: 'Megger', model: 'BM5500', spec: '5 kV insulation resistance tester for HV equipment', cat: 'insulation', img: '12916427-5kv-insulation-resistance-tester-bm5500.jpg' },
  { brand: 'Megger', model: 'MTR105', spec: 'Rotating machine tester for motors and windings', cat: 'insulation', img: '12916427-megger-mtr105-rotating-machine-tester.jpg' },
  { brand: 'Yaskawa', model: 'GA500', spec: 'Compact AC drive for general machinery', cat: 'drives', img: '12916427-yaskawa-ga500-5hp.webp' },
  { brand: 'Testo', model: 'Testo 868', spec: 'Thermal imager, 160 × 120 px, app connectivity', cat: 'thermal', crop: true, img: '12916427-160x120-testo-868-thermal-imager.jpg' },
  { brand: 'Testo', model: 'Testo 883', spec: 'Thermal imager, 320 × 240 px, auto image management', cat: 'thermal', img: '12916427-testo-883-thermal-imager-with-auto-image-management-320-x-240-pixels.jpg' },
  { brand: 'ImpulseRadar', model: 'PinPointR', spec: 'Ground-penetrating radar utility locator, dual-channel', cat: 'locating', img: '12916427-pinpointr-impulse-radar-sweden-ground-penetrating-radar-utility-locator.jpg' },
  { brand: 'Merytronic', model: 'MRT700', spec: 'Underground cable and pipe locator with cable identifier', cat: 'locating', img: '12916427-merytonic-mrt-700-scaled.jpg' },
  { brand: 'Nidec KDS', model: 'WR-408-100-D', spec: 'Gearless traction machine for passenger elevators', cat: 'elevator', img: '12916427-nidec-kds-wr-408-100-d-gearless-traction-machine.png' },
  { brand: 'Thales', model: 'Sentinel HL Pro', spec: 'Hardware key for software licensing and copy protection', cat: 'software', img: '12916427-sentinel-hl-pro.jpg' },
  { brand: 'Megger', model: 'MFT1815', spec: 'Multifunction installation tester', cat: 'installation', img: '12916427-51bexbenmol.jpg' },
  { brand: 'Megger', model: 'BITE5', spec: 'Battery impedance tester, up to 200 V strings', cat: 'installation', img: '12916427-image-0901-7.jpg' },
  { brand: 'Yaskawa', model: 'V1000', spec: 'Compact vector AC drive, 0.2–18.5 kW', cat: 'drives', img: '12916427-yaskawa-v1000-ac-drive7-5-hp.png' },
  { brand: 'Yaskawa', model: 'J1000', spec: 'Compact V/f AC drive for simple applications', cat: 'drives', img: '12916427-yaskawa-j1000-ac-drive-2hp.png' },
  { brand: 'Testo', model: 'Testo 890', spec: 'High-resolution thermal imager for demanding inspections', cat: 'thermal', img: '12916427-testo-890-thermal-imager.jpg' },
  { brand: 'Testo', model: 'Testo 340', spec: 'Flue gas analyser for industrial emission measurement', cat: 'thermal', img: '12916427-testo-340-flue-gas-analyzer-for-industry-emission-measurement.jpg' },
  { brand: 'Merytronic', model: 'ILF G2 PRO', spec: 'Phase and feeder identifier for distribution networks', cat: 'locating', img: '12916427-ilf-g2-pro-phase-and-feeder-identifier-merytronic-spain.jpg' },
  { brand: 'Taurus', model: 'Voltchek HV detector', spec: 'Non-contact high-voltage AC detector for line work', cat: 'hv', img: '12916427-taurus-non-contact-voltage-detector-1.jpeg' },
  { brand: 'Megger', model: 'VF6', spec: 'LED non-contact voltage detector', cat: 'hv', img: '12916427-led-megger-vf6-voltage-detector.jpg' },
  { brand: 'Securiton', model: 'ASD 535', spec: 'Aspirating smoke detector, very early warning', cat: 'fire', img: '12916427-aspirating-smoke-detectors-asd.png' },
  { brand: 'Securiton', model: 'ADW 535', spec: 'Line-type heat detector for harsh environments', cat: 'fire', img: '12916427-adw535-line-type-heat-detection-system.png' },
  { brand: 'Thales', model: 'Sentinel HL Max Micro', spec: 'Ultra-compact licensing key for embedded devices', cat: 'software', img: '12916427-sentinel-hl-max-micro.jpg' },
  { brand: 'Megger', model: 'DCM340', spec: 'Digital clamp meter, 600 A AC, CAT III', cat: 'installation', img: '12916427-60-0-a-400-600-v-megger-dcm340-digital-clamp-meter.jpg' },
  { brand: 'Megger', model: 'MFT X1', spec: 'Multifunction installation tester with app connectivity', cat: 'installation', img: '12916427-megger-mft-x1-multifunction-tester.jpg' },
];

// Principals. logo = number of the partner logo on controlsindia.asia; key = brand name used in PRODUCTS.
const GROUPS = { test: 'Test & measurement', auto: 'Automation & motion', power: 'Switchgear & power', safety: 'Fire safety & licensing' };
const BRANDS = [
  { id: 'megger', name: 'Megger', logo: 5, country: 'GB', group: 'test', supply: 'Insulation, motor, battery and installation testers for utilities, plants and contractors.', models: ['MIT410/2', 'MTR105', 'BITE5'] },
  { id: 'yaskawa', name: 'Yaskawa', logo: 3, country: 'JP', group: 'auto', supply: 'AC drives, servo systems and industrial robots, with authorised component-level drive repair.', models: ['GA500', 'V1000', 'J1000'] },
  { id: 'testo', name: 'Testo', logo: 6, country: 'DE', group: 'test', supply: 'Thermal imagers, flue gas analysers and data loggers for maintenance and emission checks.', models: ['Testo 868', 'Testo 883', 'Testo 340'] },
  { id: 'securiton', name: 'Securiton', logo: 12, country: 'CH', group: 'safety', supply: 'Aspirating smoke detection and line-type heat detection for critical and harsh sites.', models: ['ASD 535', 'ADW 535'] },
  { id: 'nidec', name: 'Nidec KDS', logo: 17, country: 'JP', group: 'auto', supply: 'Gearless traction machines and motors for elevator manufacturers.', models: ['WR-408-100-D'] },
  { id: 'hioki', name: 'HIOKI', country: 'JP', group: 'test', supply: 'Power quality analysers, recorders, LCR meters and battery testers.', models: [] },
  { id: 'impulseradar', name: 'ImpulseRadar', key: 'ImpulseRadar', country: 'SE', group: 'test', supply: 'Ground-penetrating radar for locating buried utilities before excavation.', models: ['PinPointR'] },
  { id: 'merytronic', name: 'Merytronic', logo: 8, country: 'ES', group: 'test', supply: 'Cable and pipe route locators, cable identifiers and phase identifiers.', models: ['MRT700', 'ILF G2 PRO'] },
  { id: 'thales', name: 'Thales', key: 'Thales', logo: 16, country: 'FR', group: 'safety', supply: 'Sentinel hardware and software keys for licensing and copy protection.', models: ['Sentinel HL Pro', 'Sentinel HL Max Micro'] },
  { id: 'moog', name: 'Moog Animatics', logo: 4, country: 'US', group: 'auto', supply: 'SmartMotor integrated servos, slip rings and linear actuators.', models: [] },
  { id: 'hanna', name: 'Hanna Instruments', logo: 10, country: 'US', group: 'test', supply: 'Testers for water, dairy, beverages and process liquids.', models: [] },
  { id: 'taurus', name: 'Taurus Powertronics', key: 'Taurus', logo: 7, country: 'IN', group: 'test', supply: 'HV detectors, tower-footing impedance meters and SF6 repair kits.', models: ['Voltchek HV detector'] },
  { id: 'lk', name: 'Lauritz Knudsen', logo: 2, country: 'IN', group: 'power', supply: 'Contactors, MPCBs, MCCBs, ACBs and motor protection.', models: [] },
  { id: 'rishabh', name: 'Rishabh Instruments', logo: 1, country: 'IN', group: 'power', supply: 'Multifunction meters, transducers and clamp meters.', models: [] },
  { id: 'globe', name: 'Globe Capacitors', logo: 15, country: 'IN', group: 'power', supply: 'Motor-run and power capacitors.', models: [] },
];
// lon/lat roughly at each country's centre; IN is Ahmedabad.
const COUNTRIES = {
  US: { name: 'United States', lon: -98, lat: 39 },
  GB: { name: 'United Kingdom', lon: -1.5, lat: 52.8 },
  ES: { name: 'Spain', lon: -3.7, lat: 40.2 },
  FR: { name: 'France', lon: 2.4, lat: 46.8 },
  CH: { name: 'Switzerland', lon: 8.2, lat: 46.8 },
  DE: { name: 'Germany', lon: 10.4, lat: 51.2 },
  SE: { name: 'Sweden', lon: 15.5, lat: 60.5 },
  JP: { name: 'Japan', lon: 138.5, lat: 36.2 },
  IN: { name: 'India', lon: 72.6, lat: 23 },
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const label = (p) => p.model.toLowerCase().startsWith(p.brand.toLowerCase()) ? p.model : `${p.brand} ${p.model}`;
const byModel = (m) => PRODUCTS.find((p) => p.model === m);
let quote = []; // filled from this device's saved list further down
const logoHTML = (b, cls = '') => b.logo ? `<img src="${LOGO(b.logo)}" alt="${esc(b.name)}" class="${cls}" loading="lazy">` : `<span class="logo__word">${esc(b.name)}</span>`;

// ---- Header ----
const nav = document.querySelector('[data-nav]');
const toggle = document.querySelector('.nav__toggle');
const links = document.getElementById('links');
const setNav = () => nav.classList.toggle('is-solid', window.scrollY > 24 || links.classList.contains('is-open'));
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', open);
  links.classList.toggle('is-open', open);
  setNav();
});
addEventListener('scroll', setNav, { passive: true }); setNav();
addEventListener('keydown', (e) => { if (e.key === 'Escape' && links.classList.contains('is-open')) { toggle.setAttribute('aria-expanded', 'false'); links.classList.remove('is-open'); setNav(); toggle.focus(); } });
links.addEventListener('click', (e) => { if (e.target.closest('a')) { toggle.setAttribute('aria-expanded', 'false'); links.classList.remove('is-open'); setNav(); } });

// Highlight the section you are reading
const navLinks = [...links.querySelectorAll('a')];
// Sections in page order; the ones without a menu link (hero, clients, contact) clear the highlight.
const spySections = ['.hero', '#what', '#industries', '#brands', '#products', '#services', '#about', '#clients', '#contact'].map((q) => document.querySelector(q));
let spyQueued = false;
function updateSpy() {
  spyQueued = false;
  const line = innerHeight * 0.4;
  let active = spySections[0];
  for (const sec of spySections) if (sec.getBoundingClientRect().top <= line) active = sec;
  navLinks.forEach((a) => a.setAttribute('aria-current', a.getAttribute('href') === '#' + active.id));
}
addEventListener('scroll', () => { if (!spyQueued) { spyQueued = true; requestAnimationFrame(updateSpy); } }, { passive: true });
addEventListener('resize', updateSpy);
updateSpy();

// ---- Trust strip ----
const STRIP = ['megger', 'yaskawa', 'securiton', 'nidec', 'moog', 'merytronic', 'hanna', 'rishabh'];
document.querySelector('[data-strip]').innerHTML = STRIP.map((id) => {
  const b = BRANDS.find((x) => x.id === id);
  return `<li><a href="#brands" data-brand="${b.id}" aria-label="${esc(b.name)}">${logoHTML(b)}</a></li>`;
}).join('');

// ---- Brand explorer ----
const chips = document.querySelector('[data-brand-filter]');
const logos = document.querySelector('[data-logos]');
const spot = document.querySelector('[data-spot]');
let current = 'megger';

chips.innerHTML = [['all', 'All brands', BRANDS.length], ...Object.entries(GROUPS).map(([k, v]) => [k, v, BRANDS.filter((b) => b.group === k).length])]
  .map(([k, v, n], i) => `<button type="button" data-group="${k}" aria-pressed="${i === 0}">${esc(v)}<span>${n}</span></button>`).join('');

logos.innerHTML = BRANDS.map((b) => `
  <li data-g="${b.group}"><button type="button" class="logo" data-pick="${b.id}" aria-pressed="false" aria-label="${esc(b.name)}, ${esc(COUNTRIES[b.country].name)}">
    ${logoHTML(b)}
    <span class="logo__meta" aria-hidden="true"><span>${esc(COUNTRIES[b.country].name)}</span><span>${b.models.length ? `${b.models.length} in stock` : 'On order'}</span></span>
  </button></li>`).join('');

function showBrand(id) {
  current = id;
  const b = BRANDS.find((x) => x.id === id);
  logos.querySelectorAll('.logo').forEach((el) => el.setAttribute('aria-pressed', el.dataset.pick === id));
  const models = b.models.map(byModel).filter(Boolean);
  const key = b.key || b.name;
  spot.innerHTML = `
    <div class="spot__head">
      <div class="spot__logo">${b.logo ? `<img src="${LOGO(b.logo)}" alt="${esc(b.name)} logo">` : `<span>${esc(b.name)}</span>`}</div>
      <p class="spot__origin">Made in<strong>${esc(COUNTRIES[b.country].name)}</strong></p>
    </div>
    <div class="spot__body">
      <p class="spot__cat">${esc(GROUPS[b.group])}</p>
      <h3>${esc(b.name)}</h3>
      <p class="spot__supply">${esc(b.supply)}</p>
      ${models.length ? `<p class="spot__hint">Tap a model to add it to your quote</p><div class="spot__models">${models.map((p) => `
        <button type="button" class="spot__model" data-add="${esc(p.model)}" aria-pressed="false"><span><img src="${IMG + p.img}" alt="" loading="lazy"></span><span>${esc(p.model)}</span><span class="spot__add" data-add-label>Add to quote</span></button>`).join('')}</div>`
      : `<p class="spot__none">We supply the full ${esc(b.name)} range to order. Send us the part numbers and we’ll quote with delivery time.</p>`}
      <div class="spot__cta">
        ${models.length ? `<a class="button button--primary" href="#products" data-search-brand="${esc(key)}">View ${esc(b.name)} products</a>` : ''}
        <a class="button button--ghost" href="#quote" data-quote="brand:${esc(b.name)}">Ask about ${esc(b.name)}</a>
      </div>
    </div>`;
  syncAdds();
}
chips.addEventListener('click', (e) => {
  const btn = e.target.closest('button'); if (!btn) return;
  chips.querySelectorAll('button').forEach((c) => c.setAttribute('aria-pressed', c === btn));
  const g = btn.dataset.group;
  logos.querySelectorAll('li').forEach((li) => { li.hidden = g !== 'all' && li.dataset.g !== g; });
  const first = logos.querySelector('li:not([hidden]) .logo');
  if (g !== 'all' && BRANDS.find((b) => b.id === current).group !== g) showBrand(first.dataset.pick);
});
logos.addEventListener('click', (e) => {
  const b = e.target.closest('[data-pick]'); if (!b) return;
  showBrand(b.dataset.pick);
  // On narrow screens the details panel sits below the grid: bring it into view.
  if (matchMedia('(max-width: 980px)').matches) spot.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
});
document.addEventListener('click', (e) => { const a = e.target.closest('[data-brand]'); if (a) showBrand(a.dataset.brand); });
showBrand(current);

// ---- Origin list + map ----
const byCountry = {};
BRANDS.forEach((b) => (byCountry[b.country] ||= []).push(b.name));
const order = ['JP', 'IN', 'US', 'GB', 'DE', 'CH', 'SE', 'ES', 'FR'];
document.querySelector('[data-origin-list]').innerHTML = order.map((c) => `<li><strong>${esc(COUNTRIES[c].name)}</strong><span>${esc(byCountry[c].join(', '))}</span></li>`).join('');

const svg = document.querySelector('[data-map]');
const NS = 'http://www.w3.org/2000/svg';
const { W, H, LON0, LAT0, K, land, hi } = window.MAP;
svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
const px = (lon) => (lon - LON0) * K;
const py = (lat) => (LAT0 - lat) * K;
const el = (tag, attrs, parent = svg) => { const n = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); parent.appendChild(n); return n; };
const txt = (parent, attrs, name, brands) => {
  const t = el('text', attrs, parent);
  const a = el('tspan', { class: 'map__name' }, t); a.textContent = name;
  if (brands) { const b = el('tspan', { class: 'map__brand', dx: 8 }, t); b.textContent = brands; }
  return t;
};
el('path', { class: 'map__land', d: land });
el('path', { class: 'map__hi', d: hi });

const home = { x: px(COUNTRIES.IN.lon), y: py(COUNTRIES.IN.lat) };
const arcs = el('g', {});
const callouts = el('g', { class: 'map__callouts' });
// Europe is dense, so its labels sit in a column over the Atlantic with leader lines.
const EUROPE = ['SE', 'GB', 'DE', 'FR', 'CH', 'ES'];
const COL_X = 470, COL_Y0 = 30, COL_GAP = 31;
Object.entries(COUNTRIES).forEach(([code, c]) => {
  if (code === 'IN') return;
  const x = px(c.lon), y = py(c.lat);
  const mx = (x + home.x) / 2, my = Math.min(y, home.y) - Math.abs(home.x - x) * 0.18;
  const path = el('path', { class: 'map__arc', d: `M${x.toFixed(1)} ${y.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${home.x.toFixed(1)} ${home.y.toFixed(1)}` }, arcs);
  const len = Math.ceil(path.getTotalLength());
  path.style.setProperty('--len', len);
  path.style.animationDelay = `${Math.abs(home.x - x) / 1000}s`;
  const brands = byCountry[code].join(', ');
  const i = EUROPE.indexOf(code);
  if (i > -1) {
    const ly = COL_Y0 + i * COL_GAP;
    el('polyline', { class: 'map__leader', points: `${COL_X + 6},${ly - 6} ${COL_X + 26},${ly - 6} ${x.toFixed(1)},${y.toFixed(1)}` }, callouts);
    txt(callouts, { x: COL_X, y: ly, 'text-anchor': 'end' }, c.name, brands);
  } else if (code === 'US') {
    txt(callouts, { x: x - 95, y: y + 72 }, c.name);
    txt(callouts, { x: x - 95, y: y + 96, class: 'map__brands-line' }, '', brands);
    el('line', { class: 'map__leader', x1: x, y1: y + 6, x2: x, y2: y + 54 }, callouts);
  } else if (code === 'JP') {
    txt(callouts, { x: x + 14, y: y - 46, 'text-anchor': 'end' }, c.name);
    txt(callouts, { x: x + 14, y: y - 22, 'text-anchor': 'end', class: 'map__brands-line' }, '', brands);
  }
  el('circle', { class: 'map__dot', cx: x, cy: y, r: 5.5 });
});
el('circle', { class: 'map__ring', cx: home.x, cy: home.y, r: 16 });
el('circle', { class: 'map__home', cx: home.x, cy: home.y, r: 7 });
el('text', { class: 'map__label--home', x: home.x, y: home.y + 42, 'text-anchor': 'middle' }).textContent = 'Ahmedabad';
const inHalf = Math.ceil(byCountry.IN.length / 2);
txt(callouts, { x: home.x, y: home.y + 64, 'text-anchor': 'middle', class: 'map__brands-line' }, '', byCountry.IN.slice(0, inHalf).join(', ') + ',');
txt(callouts, { x: home.x, y: home.y + 86, 'text-anchor': 'middle', class: 'map__brands-line' }, '', byCountry.IN.slice(inHalf).join(', '));
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { svg.classList.add('is-drawn'); o.disconnect(); } }, { threshold: 0.1 }).observe(svg);
// Phones: zoom to Europe, India and Japan; the country list below carries the brand names.
const phone = matchMedia('(max-width: 640px)');
const fitMap = () => svg.setAttribute('viewBox', phone.matches ? `${px(-12)} 10 ${px(146) - px(-12)} ${H - 10}` : `0 0 ${W} ${H}`);
phone.addEventListener('change', fitMap);
fitMap();

// ---- Product catalogue: tabs + search ----
const TABS = [
  { id: 'all', name: 'Most requested' },
  { id: 'test', name: 'Electrical testing', cats: ['insulation', 'installation'] },
  { id: 'thermal', name: 'Thermal & gas', cats: ['thermal'] },
  { id: 'drives', name: 'AC drives', cats: ['drives'] },
  { id: 'locate', name: 'Locating & HV safety', cats: ['locating', 'hv'] },
  { id: 'building', name: 'Fire & elevator', cats: ['fire', 'elevator'] },
  { id: 'software', name: 'Software licensing', cats: ['software'] },
];
const FEATURED = ['MIT410/2', 'GA500', 'Testo 868', 'PinPointR', 'MTR105', 'ASD 535', 'MRT700', 'Sentinel HL Pro'];
const tabsEl = document.querySelector('[data-tabs]');
const catalog = document.querySelector('[data-catalog]');
const search = document.querySelector('[data-search]');
let tab = 'all';
tabsEl.innerHTML = TABS.map((t, i) => `<button role="tab" id="tab-${t.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-tab="${t.id}">${esc(t.name)}</button>`).join('');
catalog.setAttribute('role', 'tabpanel');

const card = (p, i) => `
  <article class="card" style="animation-delay:${i * 40}ms">
    <div class="card__img${p.crop ? ' card__img--crop' : ''}"><img src="${IMG + p.img}" alt="${esc(label(p))}" loading="lazy"></div>
    <div class="card__body">
      <span class="card__brand">${esc(p.brand)}</span>
      <h3 class="card__model">${esc(p.model)}</h3>
      <p class="card__spec">${esc(p.spec)}</p>
      <button type="button" class="card__add" data-add="${esc(p.model)}" aria-pressed="false"><svg class="i-plus" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><svg class="i-check" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span data-add-label>Add to quote</span></button>
    </div>
  </article>`;
const note = `<p class="catalog__note">Looking for another model? <button type="button" class="textlink" data-open-quote="add">Add the part number to your quote</button> and we’ll quote it from the manufacturer.</p>`;

function render() {
  const q = search.value.trim().toLowerCase();
  if (q) {
    const terms = q.split(/\s+/);
    const hits = PRODUCTS.filter((p) => { const hay = `${p.brand} ${p.model} ${p.spec}`.toLowerCase(); return terms.every((t) => hay.includes(t)); });
    catalog.removeAttribute('aria-labelledby');
    catalog.innerHTML = hits.length ? hits.map(card).join('') + note
      : `<div class="catalog__empty"><p>“${esc(search.value.trim())}” isn’t in this selection, but we can still source it.</p><a class="button button--primary" href="#quote" data-quote="custom:${esc(search.value.trim())}">Add “${esc(search.value.trim())}” to your quote</a></div>`;
    syncAdds();
    return;
  }
  const t = TABS.find((x) => x.id === tab);
  const list = t.cats ? PRODUCTS.filter((p) => t.cats.includes(p.cat)) : FEATURED.map(byModel);
  catalog.setAttribute('aria-labelledby', `tab-${tab}`);
  catalog.innerHTML = list.map(card).join('') + note;
  syncAdds();
}
function selectTab(btn, clear = true) {
  tabsEl.querySelectorAll('button').forEach((b) => { const on = b === btn; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
  tab = btn ? btn.dataset.tab : tab;
  if (clear) search.value = '';
  render();
}
tabsEl.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) selectTab(b); });
tabsEl.addEventListener('keydown', (e) => {
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const all = [...tabsEl.querySelectorAll('button')];
  const i = all.indexOf(document.activeElement);
  const next = all[(i + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length];
  next.focus(); selectTab(next);
});
search.addEventListener('input', () => {
  if (search.value.trim()) tabsEl.querySelectorAll('button').forEach((b) => b.setAttribute('aria-selected', 'false'));
  else return selectTab(tabsEl.querySelector(`[data-tab="${tab}"]`), false);
  render();
});
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-search-brand]'); if (!a) return;
  search.value = a.dataset.searchBrand;
  search.dispatchEvent(new Event('input'));
});
render();

// ---- Services accordion ----
document.querySelectorAll('[data-acc] button').forEach((btn) => {
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('[data-acc] button').forEach((b) => {
      b.setAttribute('aria-expanded', 'false');
      b.closest('.acc__item').querySelector('.acc__panel').hidden = true;
    });
    if (!open) {
      btn.setAttribute('aria-expanded', 'true');
      btn.closest('.acc__item').querySelector('.acc__panel').hidden = false;
    }
  });
});

// ---- Quote request ----
// Customers build a list anywhere on the page, then send it from one short panel:
// name and mobile are the only required fields; everything else is optional.
const QKEY = 'ci-quote', CKEY = 'ci-contact';
const SERVICES = ['Yaskawa drive repair', 'Calibration and certification', 'GPR utility survey', 'Cable fault locating', 'Cable and pipe route tracing', 'Thermography survey', 'Commissioning and operator training'];
const POPULAR = ['product:MIT410/2', 'service:Yaskawa drive repair', 'product:Testo 868', 'service:Calibration and certification', 'service:GPR utility survey'];
const KIND = { brand: 'Full range, supplied to order', service: 'Service visit', doc: 'Document request', custom: 'Part number or request' };
const icon = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ICON = {
  brand: icon('M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10'),
  service: icon('M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5a4 4 0 0 0-2-2zM6 18l-1 1'),
  doc: icon('M7 3h7l4 4v14H7zM14 3v4h4M10 12h6M10 16h6'),
  custom: icon('M4 12V4h8l8 8-8 8zM8 8h.01'),
};
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
};
quote = store.get(QKEY, []).filter((it) => it && it.key && (it.kind !== 'product' || byModel(it.model)));

function makeItem(spec) {
  const i = spec.indexOf(':'), kind = spec.slice(0, i), text = spec.slice(i + 1).trim();
  if (!text) return null;
  if (kind === 'product') { const p = byModel(text); return p && { key: `product:${p.model}`, kind, model: p.model, qty: 1 }; }
  return { key: `${kind}:${text.toLowerCase()}`, kind, text, qty: kind === 'custom' ? 1 : 0 };
}
const itemTitle = (it) => (it.kind === 'product' ? label(byModel(it.model)) : it.text);
const itemSub = (it) => (it.kind === 'product' ? byModel(it.model).spec : KIND[it.kind]);
const itemThumb = (it) => (it.kind === 'product' ? `<img src="${IMG + byModel(it.model).img}" alt="">` : ICON[it.kind]);
const has = (key) => quote.some((q) => q.key === key);
function addItem(spec) { const it = makeItem(spec); if (it && !has(it.key)) { quote.push(it); persist(); } return it; }
function removeItem(key) { quote = quote.filter((q) => q.key !== key); persist(); }
function persist() { store.set(QKEY, quote); syncQuote(); }

// Elements
const dlg = document.getElementById('quote');
const views = { build: dlg.querySelector('[data-view="build"]'), done: dlg.querySelector('[data-view="done"]') };
const itemsEl = dlg.querySelector('[data-qitems]');
const addInput = document.getElementById('qp-add');
const f = { name: document.getElementById('q-name'), phone: document.getElementById('q-phone'), company: document.getElementById('q-company'), email: document.getElementById('q-email') };
const noteEl = document.getElementById('q-note');
const sendBtn = dlg.querySelector('[data-send]');
const toastEl = document.querySelector('[data-toast]');

const needsEmail = () => quote.some((q) => q.kind === 'doc');
function syncQuote() {
  const n = quote.length;
  const docs = needsEmail();
  f.email.closest('details').open ||= docs;
  f.email.required = docs;
  document.querySelector('label[for="q-email"] span').textContent = docs ? 'needed to send the documents' : 'optional';
  document.querySelector('#qp-more-contact').textContent = docs ? 'Company and email' : 'Add company and email for a formal quotation';
  document.querySelectorAll('[data-qbadge]').forEach((b) => { b.textContent = n; b.hidden = !n; b.setAttribute('aria-label', `${n} in your quote`); });
  dlg.querySelector('[data-qcount-label]').textContent = n ? `${n} item${n > 1 ? 's' : ''}` : '';
  dlg.querySelector('[data-qempty]').hidden = n > 0;
  itemsEl.innerHTML = quote.map((it) => `
    <li class="qi" data-key="${esc(it.key)}">
      <span class="qi__img">${itemThumb(it)}</span>
      <span class="qi__text"><span class="qi__title">${esc(itemTitle(it))}</span><span class="qi__sub">${esc(itemSub(it))}</span></span>
      ${it.qty ? `<span class="qty" role="group" aria-label="Quantity of ${esc(itemTitle(it))}"><button type="button" data-qty="-1" aria-label="Decrease quantity"${it.qty < 2 ? ' disabled' : ''}>−</button><output>${it.qty}</output><button type="button" data-qty="1" aria-label="Increase quantity">+</button></span>` : ''}
      <button type="button" class="qi__rm" data-rm aria-label="Remove ${esc(itemTitle(it))}"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
    </li>`).join('');
  const pop = POPULAR.map(makeItem).filter((it) => !has(it.key));
  document.querySelectorAll('[data-qchips]').forEach((el) => {
    el.hidden = n > 2 || !pop.length;
    el.innerHTML = `<p>Popular requests</p>${pop.slice(0, 4).map((it) => `<button type="button" class="qchip" data-quote="${esc(it.kind === 'product' ? `product:${it.model}` : `${it.kind}:${it.text}`)}">${esc(it.kind === 'product' ? itemTitle(it) : it.text)}</button>`).join('')}`;
  });
  const cart = document.querySelector('[data-starter-cart]');
  cart.hidden = !n;
  cart.querySelector('[data-starter-count]').textContent = `${n} item${n > 1 ? 's' : ''} in your quote`;
  syncAdds();
}
function syncAdds() {
  document.querySelectorAll('[data-add]').forEach((b) => {
    const on = quote.some((q) => q.key === `product:${b.dataset.add}`);
    b.setAttribute('aria-pressed', on);
    const l = b.querySelector('[data-add-label]');
    if (l) l.textContent = on ? 'Added' : 'Add to quote';
  });
}

// Panel
const coarse = matchMedia('(pointer: coarse)');
function showView(name) { Object.entries(views).forEach(([k, v]) => { v.hidden = k !== name; }); }
function openQuote(focus) {
  showView('build');
  const saved = store.get(CKEY, {});
  Object.entries(f).forEach(([k, el]) => { if (!el.value && saved[k]) el.value = saved[k]; });
  dlg.querySelector('[data-qsaved]').hidden = !saved.name;
  if (saved.company || saved.email) f.company.closest('details').open = true;
  if (!dlg.open) dlg.showModal();
  // On phones don't pop the keyboard unless the customer asked to type.
  const target = focus === 'add' || !quote.length ? addInput : !f.name.value ? f.name : !f.phone.value ? f.phone : sendBtn;
  (coarse.matches && target !== sendBtn && focus !== 'add' ? document.getElementById('qp-h') : target).focus();
}
dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
dlg.addEventListener('close', () => { if (!views.done.hidden) showView('build'); });

itemsEl.addEventListener('click', (e) => {
  const li = e.target.closest('.qi'); if (!li) return;
  const it = quote.find((q) => q.key === li.dataset.key);
  const q = e.target.closest('[data-qty]');
  if (q) { it.qty = Math.max(1, Math.min(999, it.qty + Number(q.dataset.qty))); persist(); itemsEl.querySelector(`[data-key="${CSS.escape(it.key)}"] [data-qty="${q.dataset.qty}"]`)?.focus(); return; }
  if (e.target.closest('[data-rm]')) { removeItem(it.key); addInput.focus(); }
});

// Search-as-you-type for the panel and the contact section
function suggest(input, onPick) {
  const list = document.getElementById(input.getAttribute('aria-controls'));
  let opts = [], active = 0;
  const close = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); };
  const mark = () => {
    [...list.children].forEach((li, i) => li.setAttribute('aria-selected', i === active));
    input.setAttribute('aria-activedescendant', `${list.id}-${active}`);
    list.children[active]?.scrollIntoView({ block: 'nearest' });
  };
  input.addEventListener('input', () => {
    const raw = input.value.trim(), terms = raw.toLowerCase().split(/\s+/);
    if (!raw) return close();
    const match = (s) => terms.every((t) => s.toLowerCase().includes(t));
    opts = [
      ...PRODUCTS.filter((p) => match(`${p.brand} ${p.model} ${p.spec}`)).slice(0, 5).map((p) => ({ spec: `product:${p.model}`, title: label(p), sub: p.spec, thumb: `<img src="${IMG + p.img}" alt="">` })),
      ...SERVICES.filter((s) => match(s)).slice(0, 2).map((s) => ({ spec: `service:${s}`, title: s, sub: KIND.service, thumb: ICON.service })),
      ...BRANDS.filter((b) => match(`${b.name} ${b.key || ''}`)).slice(0, 2).map((b) => ({ spec: `brand:${b.name}`, title: `${b.name}, any model`, sub: KIND.brand, thumb: ICON.brand })),
      { spec: `custom:${raw}`, title: `Add “${raw}”`, sub: 'As a part number or request', thumb: ICON.custom },
    ];
    active = 0;
    list.innerHTML = opts.map((o, i) => `<li role="option" id="${list.id}-${i}" data-i="${i}"><span class="s-thumb">${o.thumb}</span><span>${esc(o.title)}<small>${esc(o.sub)}</small></span></li>`).join('');
    list.hidden = false; input.setAttribute('aria-expanded', 'true'); mark();
  });
  const pick = (i) => { const o = opts[i]; if (!o) return; input.value = ''; close(); onPick(o.spec); };
  input.addEventListener('keydown', (e) => {
    if (list.hidden) { if (e.key === 'Enter') e.preventDefault(); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); active = (active + (e.key === 'ArrowDown' ? 1 : opts.length - 1)) % opts.length; mark(); }
    else if (e.key === 'Enter') { e.preventDefault(); pick(active); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
  });
  list.addEventListener('mousedown', (e) => { const li = e.target.closest('li'); if (li) { e.preventDefault(); pick(Number(li.dataset.i)); } });
  input.addEventListener('blur', () => setTimeout(close, 120));
}
suggest(addInput, (spec) => { addItem(spec); setErr('qp-items-err', ''); addInput.focus(); });
suggest(document.getElementById('st-add'), (spec) => { addItem(spec); openQuote(); });

// Every quote button on the page
document.addEventListener('click', (e) => {
  const add = e.target.closest('[data-add]');
  if (add) {
    const key = `product:${add.dataset.add}`;
    if (has(key)) { removeItem(key); toast(`${add.dataset.add} removed from your quote`); }
    else { addItem(key); toast(`${add.dataset.add} added to your quote`, true); }
    return;
  }
  const q = e.target.closest('[data-quote]');
  if (q) { e.preventDefault(); addItem(q.dataset.quote); setErr('qp-items-err', ''); openQuote(); return; }
  const o = e.target.closest('[data-open-quote]');
  if (o) { e.preventDefault(); toastEl.hidden = true; openQuote(o.dataset.openQuote); }
});

let toastTimer;
function toast(msg, review) {
  toastEl.hidden = true; void toastEl.offsetWidth;
  toastEl.innerHTML = `<span>${esc(msg)}</span>${review ? '<button type="button" class="button button--light" data-open-quote>Review quote</button>' : ''}`;
  toastEl.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { toastEl.hidden = true; }, 5000);
}

// Send
function setErr(id, msg, input) {
  document.getElementById(id).textContent = msg;
  if (input) input.setAttribute('aria-invalid', Boolean(msg));
}
const mobile = (v) => v.replace(/\D/g, '').replace(/^(?:91|0)(?=\d{10}$)/, '');
sendBtn.addEventListener('click', () => {
  const bad = [];
  setErr('qp-items-err', quote.length ? '' : 'Add at least one product, part number or service.');
  if (!quote.length) bad.push(addInput);
  setErr('q-name-err', f.name.value.trim() ? '' : 'Enter your name.', f.name);
  if (!f.name.value.trim()) bad.push(f.name);
  const ok = /^[6-9]\d{9}$/.test(mobile(f.phone.value));
  setErr('q-phone-err', ok ? '' : 'Enter a 10-digit mobile number.', f.phone);
  if (!ok) bad.push(f.phone);
  const em = f.email.value.trim(), emOk = em ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) : !needsEmail();
  setErr('q-email-err', emOk ? '' : em ? 'Check the email address.' : 'Enter your email so we can send the documents.', f.email);
  if (!emOk) { f.email.closest('details').open = true; bad.push(f.email); }
  if (bad.length) { bad[0].focus(); return; }

  const contact = Object.fromEntries(Object.entries(f).map(([k, el]) => [k, el.value.trim()]));
  store.set(CKEY, contact);
  const num = mobile(contact.phone);
  views.done.querySelector('[data-done-thanks]').textContent = `Thank you, ${contact.name.split(' ')[0]}.`;
  views.done.querySelector('[data-done-ref]').textContent = `CI-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${String(Math.floor(Math.random() * 9000) + 1000)}`;
  views.done.querySelector('[data-done-phone]').textContent = `+91 ${num.slice(0, 5)} ${num.slice(5)}`;
  views.done.querySelector('[data-done-items]').innerHTML = quote.map((it) => `<li><span class="qi__img">${itemThumb(it)}</span><span>${esc(itemTitle(it))}${it.qty > 1 ? ` <b>× ${it.qty}</b>` : ''}</span></li>`).join('');
  quote = []; noteEl.value = ''; persist();
  showView('done');
  document.getElementById('qp-done-h').focus();
});

// WhatsApp: same list, written out as a message
dlg.querySelector('[data-wa]').addEventListener('click', (e) => {
  const lines = quote.map((it) => `• ${itemTitle(it)}${it.qty > 1 ? ` × ${it.qty}` : ''}${it.kind !== 'product' ? ` (${KIND[it.kind].toLowerCase()})` : ''}`);
  const text = ['Hello Controls India, I would like a quote for:', ...(lines.length ? lines : ['(tell us the model or service)']), noteEl.value.trim() && `Note: ${noteEl.value.trim()}`, f.name.value.trim() && `Name: ${f.name.value.trim()}`, f.company.value.trim() && `Company: ${f.company.value.trim()}`].filter(Boolean).join('\n');
  e.currentTarget.href = `https://wa.me/919825064784?text=${encodeURIComponent(text)}`;
});

syncQuote();

// Desktop hero: the photo ends where the numbers bar begins
{
  const hero = document.querySelector('.hero'), bar = document.querySelector('.readout');
  const sync = () => hero.style.setProperty('--readout-h', bar.offsetHeight + 'px');
  if (hero && bar) { sync(); if ('ResizeObserver' in window) new ResizeObserver(sync).observe(bar); }
}

// Concept notice: hidden for the rest of the visit once closed
{
  const note = document.querySelector('[data-concept]');
  if (note) {
    try { if (sessionStorage.getItem('ci-concept-hidden')) note.hidden = true; } catch (e) {}
    note.querySelector('[data-concept-close]').addEventListener('click', () => {
      note.hidden = true;
      try { sessionStorage.setItem('ci-concept-hidden', '1'); } catch (e) {}
    });
  }
}

// Loading intro: waits for the hero photo (at least 1.4s, never more than 3.5s), then lifts
{
  const root = document.documentElement;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const countUp = () => {
    document.querySelectorAll('[data-count]').forEach((el) => {
      const end = +el.dataset.count, suffix = el.dataset.suffix || '', t0 = performance.now(), dur = 1400;
      el.setAttribute('aria-label', end.toLocaleString('en-IN') + suffix);
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / dur), eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(end * eased).toLocaleString('en-IN') + (p === 1 ? suffix : '');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  };
  if (root.classList.contains('is-loading')) {
    try { sessionStorage.setItem('ci-intro', '1'); } catch (e) {}
    document.querySelectorAll('[data-count]').forEach((el) => { el.textContent = '0'; });
    const img = document.querySelector('.hero__img');
    const loaded = new Promise((r) => {
      if (!img || (img.complete && img.naturalWidth)) return r();
      img.addEventListener('load', r, { once: true });
      img.addEventListener('error', r, { once: true });
    });
    Promise.race([Promise.all([loaded, wait(1400)]), wait(3500)]).then(() => {
      root.classList.add('is-revealing');
      root.classList.remove('is-loading');
      setTimeout(countUp, 500);
      setTimeout(() => root.classList.remove('is-revealing'), 900);
    });
  }
}

// Client testimonials: rotate the featured quote; the list shows progress and lets you pick
{
  const root = document.querySelector('[data-voices]');
  if (root) {
    const slides = [...root.querySelectorAll('.voice')];
    const picks = [...root.querySelectorAll('.pick')];
    const live = root.querySelector('.voices__slides');
    const pauseBtn = root.querySelector('[data-voices-pause]');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current = 0;
    root.classList.add('voices--live');
    if (still) root.classList.add('voices--still'); else pauseBtn.hidden = false;

    const show = (i, byUser) => {
      current = (i + slides.length) % slides.length;
      slides.forEach((s, n) => s.classList.toggle('is-active', n === current));
      picks.forEach((p, n) => {
        p.classList.toggle('is-active', n === current);
        p.setAttribute('aria-pressed', String(n === current));
      });
      // Announce only changes the visitor asked for, not the automatic ones
      live.setAttribute('aria-live', byUser ? 'polite' : 'off');
    };

    picks.forEach((p, n) => p.addEventListener('click', () => show(n, true)));
    // The progress bar's own animation is the timer, so hover and pause stop it exactly
    if (!still) {
      root.addEventListener('animationend', (e) => {
        if (e.animationName === 'voice-progress') show(current + 1, false);
      });
      pauseBtn.addEventListener('click', () => {
        const paused = root.classList.toggle('voices--paused');
        pauseBtn.setAttribute('aria-label', (paused ? 'Play' : 'Pause') + ' the rotating testimonials');
      });
      new IntersectionObserver(([e]) => root.classList.toggle('voices--offscreen', !e.isIntersecting), { threshold: .25 }).observe(root);
    }
  }
}
