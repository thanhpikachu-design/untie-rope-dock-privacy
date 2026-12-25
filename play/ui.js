// Everything around the 3D scene in the browser: the same screens as the Android app (HomeScreen.kt, PlayScreen.kt, Sheets.kt), built from its pictures, words and signs.
// data.js (made by tools/build_web.py) brings KEYS, LANGS, ICONS, STORE, ADS and VERSION. The game itself answers through window.urd (web Main.kt).
// Saving, language, sound, videos, sharing: whatever differs between our site and the game portals is asked of window.PORTAL (web/nen_tang), never decided here.
(() => { 'use strict';
const $ = (s, r = document) => r.querySelector(s), el = id => document.getElementById(id), ui = el('ui'), veil = el('veil');
const MODES = ['untie', 'cargo', 'net', 'swap'], TUNE = {untie: 0, cargo: 1, net: 2, swap: 0}, ART = {UNDO: 'undo', HINT: 'bulb', CUT: 'cut', PEG: 'peg', BACK: 'undo', HOOK: 'hook', LIFT: 'lift'};
const P = window.PORTAL, {query, box, own, touch} = P, {apple, installed: standalone} = own ? A2HS : {apple: false, installed: true}, android = own && /Android/i.test(navigator.userAgent), page = document.documentElement;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
let words = {}, lang = 'en', h = null, S = null, screen = '', sheet = '', mode = 'untie', levels = 'untie', intro = null, day = null, offered = false, install = null, last = '', saved = 0, busy = false, leaving = false, ask = null, aim = 0, fresh = [], owed = 0; page.classList.toggle('touch', touch);

// ---- words ----------------------------------------------------------------------------------------------------------------
const T = (k, ...a) => (words[k] ?? k).replace(/%(\d)\$[sd]/g, (_, i) => a[i - 1] ?? '');
/** The best language for the browser, or for the portal: exact, then the same tongue; Chinese by its script. */
function guess() {
  const have = LANGS.map(l => l[0]); for (const raw of P.language ? [P.language] : navigator.languages || [navigator.language || 'en']) {
    const t = raw.replace('_', '-'), b = t.split('-')[0].toLowerCase(), as = {tl: 'fil', iw: 'he', in: 'id'}[b] || b; const hit = have.find(x => x.toLowerCase() === t.toLowerCase()); if (hit) return hit;
    if (b === 'zh') return /hant|tw|hk|mo/i.test(t) ? 'zh-TW' : 'zh-CN'; if (b === 'sr' && /latn/i.test(t)) return 'sr-Latn'; if (have.includes(as)) return as;
  } return 'en'; }
async function speak(tag) {
  lang = tag && LANGS.some(l => l[0] === tag) ? tag : guess(); let list; try { list = await (await fetch(`words/${lang}.json`)).json(); } catch { lang = 'en'; list = await (await fetch('words/en.json')).json(); }
  words = Object.fromEntries(KEYS.map((k, i) => [k, list[i]])); document.documentElement.lang = lang; document.documentElement.dir = /^(ar|ur|he)$/.test(lang) ? 'rtl' : 'ltr'; $('#load .name').alt = T('app_name'); document.title = T('app_name') + ' – ' + T('mode_untie') + ', ' + T('mode_net'); }

// ---- pieces ---------------------------------------------------------------------------------------------------------------
const icon = n => { const [line, fill, pen] = ICONS[n]; const e = `<g class="e" stroke-linecap="round" stroke-linejoin="round">${fill ? `<path d="${fill}" stroke-width="3.4"/>` : ''}${line ? `<path d="${line}" stroke-width="${pen + 3.2}"/>` : ''}</g>`; return `<svg class="i${n === 'BACK' ? ' turn' : ''}" viewBox="0 0 24 24" aria-hidden="true">${e}<g stroke-linecap="round" stroke-linejoin="round">${fill ? `<path d="${fill}" fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width=".8"/>` : ''}${line ? `<path d="${line}" fill="none" stroke="currentColor" stroke-width="${pen}"/>` : ''}</g></svg>`; };
const art = (n, c = '') => `<img src="art/${n}.webp" alt=""${c ? ` class="${c}"` : ''}>`, title = (t, tag = 'span', c = '') => `<${tag} class="t ${c}" data-fit>${esc(t).replace(/ (?=[\d·])/g, '\u00a0')}</${tag}>`; /* A number or a dot never starts a row. */
const button = (act, inside, c, name, v) => `<button class="b ${c}" data-a="${act}"${v != null ? ` data-v="${esc(v)}"` : ''}${name ? ` aria-label="${esc(name)}" title="${esc(name)}"` : ''}><span>${inside}</span></button>`;
const wide = (act, text, c = '', {i, coin, tail, v} = {}) => button(act, (i ? icon(i).replace('viewBox', 'style="color:#fff" viewBox') : '') + (coin && tail == null ? COIN : '') + title(text) + (tail == null ? '' : coin ? `<span class="cost">${COIN}${tail}</span>` : `<span class="t" dir="ltr">${tail}</span>`), 'w ' + c, '', v);
/** Google Play: always there on Android phones, pale until the game is in the store; elsewhere only once it is. */
const market = c => STORE || android ? wide('open', T('web_store'), 'blue ' + c + (STORE ? '' : ' off'), {i: 'PLAY', v: STORE}).replace('<button', STORE ? '<button' : '<button disabled') : '';
const sign = (act, i, name, c = 'blue', v) => button(act, icon(i).replace('viewBox', 'style="color:#fff" viewBox'), 's ' + c, name, v);
const COIN = '<i class="coin" aria-hidden="true"></i>', purse = n => `<div class="purse">${COIN}<span>${n.toLocaleString('en-US')}</span></div>`, prize = p => `<span class="prize">${COIN}+${p.coins}${p.tool ? ` ${art('art_' + ART[p.tool])}×${p.count}` : ''}</span>`;
const dots = (n, c = '') => { const on = n ? (n - 1) % 7 + 1 : 0; return `<div class="dots ${c}">${[1, 2, 3, 4, 5, 6, 7].map(i => `<i${i <= on ? ' class="on"' : ''}></i>`).join('')}${art('art_ticket')}</div>`; };
const card = (head, body, {c = '', close = 'close', k = ''} = {}) => `<section class="card ${k}" role="dialog" aria-modal="true" aria-label="${esc(head)}">${title(head, 'h2', c)}${close ? sign(close, 'CLOSE', T('close'), 'red') : ''}<div>${body}</div></section>`;
/** Lettering that is too wide for its place gets smaller. On a button it first takes two rows: small letters are harder to read than two rows. Under 10 px nobody reads it: then the picture stands alone, or on a main button the words do. Lines of a list only get smaller when a single word is too long. */
function fit(root) { for (const e of root.querySelectorAll('.line>span,.langs b')) { e.style.fontSize = ''; for (let s = parseFloat(getComputedStyle(e).fontSize), least = s * .65; s > least && e.scrollWidth > e.clientWidth + 1 && e.clientWidth; ) { s -= .5; e.style.fontSize = s + 'px'; } }
  for (const e of root.querySelectorAll('[data-fit]')) { e.parentElement.classList.remove('lone'); const size = () => { e.style.fontSize = ''; e.classList.remove('rows', 'gone'); const full = parseFloat(getComputedStyle(e).fontSize), head = e.tagName === 'H2', p = head ? e : e.parentElement, line = document.createRange(); line.selectNodeContents(e); let s = full;
  const wide = () => line.getBoundingClientRect().width / e.getBoundingClientRect().width * e.offsetWidth > e.clientWidth - 32;   // chữ canh giữa tràn đều hai bên nên scrollWidth không thấy
  const out = () => head && wide() || e.scrollWidth > e.clientWidth + 1 && e.clientWidth || p.scrollWidth > p.clientWidth + 1, smaller = (least, bad) => { while (s > least && bad()) { s -= 1; e.style.fontSize = s + 'px'; } };
  const tile = p.matches('.mode p'), rows = (tile || p.matches('.b>span')) && /\s/.test(e.textContent.trim()); smaller(full * (rows ? .74 : .55), out);
  if (rows && out()) { e.classList.add('rows'); s = full * .78; e.style.fontSize = s + 'px'; smaller(full * .4, () => out() || e.offsetHeight > (tile ? 2.9 * s : Math.min(p.clientHeight - 4, 2.4 * s))); }
  return s; }; const p = e.parentElement; if (size() < 11 && p.matches('.b>span') && p.querySelector('svg')) { if (p.parentElement.matches('.main,.gold')) { p.classList.add('lone'); size(); } else if (p.children.length === 2 && parseFloat(e.style.fontSize) < 10) { p.parentElement.setAttribute('aria-label', e.textContent); e.classList.add('gone'); } } } }
let toastAt = 0; /** [up]: about the board, so it stands in the top bar and never over the ropes. */ function say(k, v, up) { const t = el('toast'); t.textContent = T(k, v); t.classList.toggle('up', !!up); t.style.fontSize = ''; if (up) { const g = document.querySelector('#ui .stage')?.getBoundingClientRect(), top = t.offsetTop; if (g && g.top > top) for (let s = 14.5; s >= 11 && top + t.offsetHeight > g.top; s -= .5) t.style.fontSize = s + 'px'; } t.classList.add('on'); clearTimeout(toastAt); toastAt = setTimeout(() => t.classList.remove('on'), Math.min(5200, Math.max(2300, t.textContent.length * 58))); }
const flag = (k, d) => urd.flag(k, d), clock = s => `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`;

// ---- sound ----------------------------------------------------------------------------------------------------------------
const NAMES = 'tap start lift hover put swap no free board hook full leave ice thaw reveal unlock cut undo coin star win stuck'.split(' '), SCALE = [0, 2, 4, 7, 9, 12, 14, 16], buffers = {};
let ctx = null, stale = false, tune = null, wanted = 0, tuned = -1, run = 0, boarded = 0; const heard = {};
/** A sound that did not come is asked for again: on a weak network the whole visit would miss it. */
const fetched = (n, i = 0) => fetch(`snd/${n}.mp3`).then(r => { if (!r.ok) throw new Error(n); return r.arrayBuffer(); }).then(b => ctx.decodeAudioData(b)).then(b => { buffers[n] = b; }).catch(() => { if (i < 3) setTimeout(fetched, [1000, 4000, 15000][i], n, i + 1); });
/** iPhone cuts an AudioContext off while the player is in another app, in a call or in an ad. Afterwards it may say "running" and accept resume(), and stay silent for good; the music is an <audio> and comes back by itself. So after every break the first finished touch gets a new one. The decoded sounds are used again. */
/** Closes the ones that have been replaced: after a while, because the sound of the touch that brought the player back still runs in the old one. */
let olds = []; const drop = () => { for (const c of olds) try { c.close().catch(() => {}); } catch { /* Closed already. */ } olds = []; };
function renew() {
  const C = window.AudioContext || window.webkitAudioContext, old = ctx; if (!C) return; stale = false; ctx = new C(); const me = ctx; me.onstatechange = () => { if (me === ctx && me.state === 'interrupted') stale = true; };
  if (old) { drop(); olds = [old]; old.onstatechange = null; setTimeout(() => { if (olds[0] === old) drop(); }, 3000); } else for (const n of NAMES) fetched(n); }
/** A phone without a free sound device answers no; the next touch asks again. */
const stir = () => { try { ctx.resume().catch(() => {}); } catch { /* The next touch. */ } };
function wake(e) { if (!ctx || stale && !still() && /^(pointerup|touchend|click|keydown)$/.test(e?.type)) renew(); if (!ctx) return; if (ctx.state !== 'running' && !still()) stir(); music(); }
/** Every reason to be silent but the player's own switches: page hidden, an ad on the screen, stopped or muted by the portal. */
const still = () => document.hidden || P.held || !P.sound;
function hush() { if (ctx) { if (still()) { stale = true; drop(); try { ctx.suspend().catch(() => {}); } catch { /* Closed already. */ } } else stir(); } music(); }
P.change = () => { if (P.held) COINS.done(); hush(); window.urd?.videos(P.videos); };
/** The saved game came late: the player goes on in the same place, with everything that was there before. */
P.restored = () => { if (!window.urd || !S) return; load(); urd.dress(S.weave, S.cast, S.scenery); urd.coins(0); hush(); speak(box.get('lang')).then(() => { if (screen === 'home' && !sheet) { mode = S.last; home(); } else paint(); }); };
function music() {
  if (!ctx || !window.urd) return; if (!flag('music', true) || still()) { tune?.pause(); return; }
  if (tuned !== wanted) { tune?.pause(); tune = new Audio(`snd/music${wanted}.mp3`); tune.loop = true; tune.volume = .32; tuned = wanted; } tune.play().catch(() => {}); }
function play(n, volume = 1, rate = 1) { if (!ctx || !buffers[n] || still() || !flag('sound', true)) return; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buffers[n]; s.playbackRate.value = Math.min(2, Math.max(.5, rate)); g.gain.value = volume; s.connect(g).connect(ctx.destination); s.start(); }
const feel = ms => { if (touch && navigator.vibrate && flag('shake', true)) navigator.vibrate(ms); }, up = n => 2 ** (n / 12), starAt = s => 520 + s * 260;
function cue(k, value) {
  const now = performance.now(); if (now - (heard[k] || 0) < ({HOVER: 45, PUFF: 45, ABOARD: 30, ICE_STEP: 60}[k] || 20)) return; heard[k] = now;
  switch (k) {
    case 'START': play('start', .8, .94 + Math.random() * .12); feel(8); break; case 'NO': play('no', .85); feel([18, 40, 18]); break; case 'HOVER': play('hover', value ? .5 : .3, value ? 1.25 : 1); feel(4); break; case 'STEP': case 'RUN': case 'PUFF': case 'CROSS': break;
    // Ropes that come free one after the other climb the scale.
    case 'FREE': play('free', .9, up(SCALE[Math.min(value, SCALE.length) - 1 | 0] - 3)); feel(18); break; case 'ABOARD': run = now - boarded < 900 ? Math.min(run + 1, SCALE.length - 1) : 0; boarded = now; play('board', .7, up(SCALE[run] - 5)); break;
    case 'LEAVE': play('leave', value ? .8 : .5, value ? .8 : 1); feel(10); break; case 'CUT': play('cut', .95); feel(24); break; case 'FULL': play('full', .85); feel(16); break; case 'STUCK': play('stuck', .7); feel(28); break;
    // The last seconds of a level, only heard.
    case 'TICK': play('tap', .5, value % 2 ? 1.3 : 1.5); break;
    case 'WIN': play('win'); feel(28); for (let s = 0; s < value; s++) setTimeout(() => { play('star', .9, up(s * 3)); feel(14); }, starAt(s)); break;
    default: { const v = {LIFT: ['lift', .6], PUT: ['put', .75], BACK: ['put', .5], SWAP: ['swap', .75], HOOK: ['hook', .75], THAW: ['thaw', .8], ICE_STEP: ['ice', .5], REVEAL: ['reveal', .6], UNLOCK: ['unlock', .9], UNDO: ['undo', .7], TAP: ['tap', .5]}[k]; if (v) { play(...v); feel(8); } } } }

// ---- fingers ----------------------------------------------------------------------------------------------------------------
// Whatever has just come up, closed or changed its place is deaf for a third of a second, counted from the moment the finger comes down: the second tap of a quick pair must not spend coins or start a level.
let shy = 0, fell = 0; const settle = () => { shy = performance.now() + 320; }, early = e => e.isTrusted && (e.detail ? fell : performance.now()) < shy;
document.addEventListener('pointerdown', () => { fell = performance.now(); }, true);

// ---- videos for help --------------------------------------------------------------------------------------------------------
// Only what the player asks for: one tap, one video, one prize. Where they come from is up to the portal.
let film = null, wish = null, dry = 0; const videos = () => P.canVideo() && Date.now() > dry;
/** The prize comes only after the whole video. Nothing to show, a blocked script or a closed video: the game goes on as before. */
function watch(name, prize) {
  if (film) return; if (P.consent?.needed()) { wish = [name, prize, sheet]; show('ads'); return; }
  let seen = false; const me = film = {}, end = won => { if (film !== me) return; film = null; clearTimeout(late); el('film').hidden = true; settle(); hush(); if (won) prize(); else if (!seen) { dry = Date.now() + 60000; say('no_video'); if (screen === 'play' || sheet) cards(true); } };
  $('#film p').textContent = T('loading'); el('film').hidden = false; const late = setTimeout(() => { if (!seen) end(false); }, 9000);
  P.video(name, {sound: flag('sound', true), live: () => film === me, open: () => { seen = true; clearTimeout(late); }, end}); }
/** On the portals the button says in words that a video comes; on our site the picture does. */
const free = (act, text, c = '', o = {}) => !videos() ? '' : own ? wide(act, text, c, {i: 'VIDEO', ...o}) : wide(act, text, c + ' ad', {i: 'VIDEO', ...o}).replace(/(<span class="t " data-fit>.*?<\/span>)/, `<span class="two">$1<small>${esc(T('ad_watch'))}</small></span>`);
/** Between two rounds the portal may show an ad. The first wins stay without, and our own site never has one. */
async function rest(name, go) { if (!P.breaks || S.wins < 3) return go(); if (busy) return; busy = true; const slow = setTimeout(() => { $('#film p').textContent = ''; el('film').hidden = false; }, 500); await P.rest(name); clearTimeout(slow); el('film').hidden = true; busy = false; go(); }
/** News for the portal and for our own numbers: where players stop. */
const tell = (what, x) => { P.say('level_' + what, {world: x.mode, level: String(x.number)}); const n = {started: 'progression_started', completed: 'progression_completed', failed: 'progression_failed'}[what]; if (n) P.note(n, {level_id: x.mode + '_' + x.number, step_index: x.number, mode: x.mode, stars: what === 'completed' ? x.stars : undefined}); };

// ---- celebration ------------------------------------------------------------------------------------------------------------
const paper = el('party'), pen = paper.getContext('2d'); let scraps = [], began = 0, going = false;
function throwPaper(power) { scraps = Array.from({length: 34 + 26 * power}, (_, i) => { const l = i % 2 === 0, a = (52 + Math.random() * 32) * Math.PI / 180, v = 1.15 + Math.random() * 1.2; return {x: l ? -.03 : 1.03, vx: Math.cos(a) * v * (l ? .62 : -.62), vy: -Math.sin(a) * v, at: .25 + (i >> 1) % power * .42 + Math.random() * .12, s: .6 + Math.random() * .5, c: ['#ff4f63', '#3e8bff', '#46cc57', '#ffc72e', '#9258f5', '#ff8a2b', '#ff7ec4', '#2cc9de'][Math.random() * 8 | 0], spin: Math.random() * 14 - 7, turn: 5 + Math.random() * 8, round: Math.random() < .25}; }); began = performance.now(); draw(); }
// Every coin won or paid is seen on its way (coins.js). The purse on the screen already holds the new sum: the raised one counts from the old to the new.
COINS.set({image: 'art/art_coin_spin.webp', sound: (kind, i) => play(kind === 'in' ? 'coin' : 'tap', kind === 'in' ? .5 : .6, up(kind === 'in' ? Math.min(i, 9) : -3))});
const pay = (other, was, purse = $('.purse', ui)) => COINS.move({purse, other, was, now: h.coins});
/** Buys something and lets the coins fly there. */
const spend = (to, buy) => { const was = h.coins; if (!buy()) { say('need_coins'); return false; } pay($(to, ui), was); return true; };
function draw() { if (going) return; going = true; requestAnimationFrame(frame); }
function frame() {
  // An ad or the portal has stopped the game: nothing flies on behind it.
  if (P.held) { going = false; scraps = []; pen.setTransform(1, 0, 0, 1, 0, 0); pen.clearRect(0, 0, paper.width, paper.height); return; }
  const d = Math.min(devicePixelRatio || 1, 2), w = innerWidth, H = innerHeight, now = performance.now(); if (paper.width !== Math.round(w * d) || paper.height !== Math.round(H * d)) { paper.width = Math.round(w * d); paper.height = Math.round(H * d); } pen.setTransform(d, 0, 0, d, 0, 0); pen.clearRect(0, 0, w, H); let alive = false; const s = (now - began) / 1000;
  if (s < 4.4) for (const p of scraps) { const t = s - p.at; alive = true; if (t <= 0) continue; const e = (1 - Math.exp(-1.7 * t)) / 1.7, x = p.x * w + p.vx * e * H * .62 + Math.sin(t * 3 + p.turn) * 8, y = (.8 + p.vy * e + .62 * (t - e)) * H; if (y > H + 12) continue; const f = Math.cos(t * p.turn), k = 12 * p.s; pen.save(); pen.translate(x, y); pen.rotate(p.spin * t); pen.scale(1, Math.max(.12, Math.abs(f))); pen.fillStyle = p.c; pen.globalAlpha = f < 0 ? .84 : 1; pen.beginPath(); p.round ? pen.arc(0, 0, k * .42, 0, 7) : pen.rect(-k / 2, -k * .34, k, k * .68); pen.fill(); pen.restore(); }
  if (alive) requestAnimationFrame(frame); else { going = false; scraps = []; pen.clearRect(0, 0, w, H); } }

// ---- screens --------------------------------------------------------------------------------------------------------------
const load = () => S = urd.read(today());
/** Tells the engine which part of the window is free for the board. */
function place() { const s = $('.stage', ui); if (!s || !window.urd) return; const r = s.getBoundingClientRect(), bar = $('.play>.bar', ui); urd.area(r.left, r.top, r.right, r.bottom); if (bar) page.style.setProperty('--bar', bar.offsetHeight + 'px'); }
const modeCard = (x, small) => { const on = (small ? levels : mode) === x; return `<button class="mode${on ? ' on' : ''}" role="tab" aria-selected="${on}" data-a="${small ? 'tab' : 'mode'}" data-v="${x}">${art('mode_' + x)}<p>${title(T('mode_' + x))}${small ? '' : `<em>${S.next[MODES.indexOf(x)]}</em>`}</p></button>`; };
/** All levels of the mode [levels]: on the levels page and on the board over a running game. Locked ones can be tapped too: that shows how to open them. The level on the table is never locked, also when a friend sent it. */
function grid() {
  const k = MODES.indexOf(levels), open = urd.opened(levels), hard = urd.hard(levels), here = screen === 'play' && h?.mode === levels ? h.number : 0, now = here || S.next[k]; let g = '';
  for (let i = 1; i <= Math.max(open.length, now); i++) { const at = i === now, lock = !open[i - 1] && !at, x = hard[i - 1] || 0, s = lock || at ? 0 : urd.stars(levels, i), f = fresh.indexOf(i);
    g += `<button class="b lv ${lock ? 'lock' : at ? 'gold' : x === 2 ? 'violet' : x === 1 ? 'red' : ''}${f < 0 ? '' : ' new'}"${f < 0 ? '' : ` style="animation-delay:${120 + f * 85}ms"`} data-a="level" data-v="${i}" aria-label="${esc(T(lock ? 'open_one' : 'level_n', i))}"><span><b class="t">${i}</b>${lock ? icon('LOCK') : at ? icon('PLAY') : `<span class="st">${[1, 2, 3].map(q => art(q <= s ? 'art_star' : 'art_star_off')).join('')}</span>`}</span></button>`; }
  return g; }
/** Brings the level that was asked for, or else the one the player is at, to the middle. offsetTop: the card may still be growing. New ones light up only once. */
function scroll(root) { const box = $('.grid', root), e = box && ((aim && $(`.lv[data-v="${aim}"]`, box)) || $('.lv.gold', box)); if (e) box.scrollTop = e.offsetTop - box.offsetTop - (box.clientHeight - e.offsetHeight) / 2; fresh.forEach((_, i) => setTimeout(() => play('star', .45, up(i * 2)), 120 + i * 85)); fresh = []; }
/** The name of the game, drawn by the engine's clock (Wordmark.kt): letters that float, jump out of their ropes and are tied again. It starts anew when the player comes home, not when a card closes. */
const NAME = new Image(); NAME.src = 'art/art_logo.webp'; let born = 0, seenAt = 0, painted = '';
function name(t) {
  const c = $('.logo canvas'); if (!c || !NAME.complete || !NAME.naturalWidth || !window.urd) return; if (!born) born = t; seenAt = t; const [W, , side, above] = urd.nameBox, w = Math.round(c.clientWidth * Math.min(3, devicePixelRatio || 1)), high = Math.round(w * c.clientHeight / c.clientWidth); if (!w) return;
  if (c.width !== w || c.height !== high) { c.width = w; c.height = high; } const g = c.getContext('2d'), k = w / (W + 2 * side), p = urd.name(matchMedia('(prefers-reduced-motion:reduce)').matches ? -1 : (t - born) / 1000); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, w, high); g.imageSmoothingQuality = 'high';
  for (let i = 0; i < p.length; i += 11) if (p[i + 10] > 0) { g.globalAlpha = Math.min(1, p[i + 10]); g.setTransform(k * p[i + 4], k * p[i + 5], k * p[i + 6], k * p[i + 7], k * (p[i + 8] + side), k * (p[i + 9] + above)); g.drawImage(NAME, p[i], p[i + 1], p[i + 2], p[i + 3], 0, 0, p[i + 2], p[i + 3]); }
}
document.addEventListener('pointerdown', e => { const l = e.target.closest?.('.logo'); if (!l || !window.urd) return; const r = l.getBoundingClientRect(), i = urd.nameTap((e.clientX - r.left) / r.width * urd.nameBox[0], (e.clientY - r.top) / r.height * urd.nameBox[1], (seenAt - born) / 1000); if (i >= 0) play('star', .35, up(i)); });
function paint() {
  if (painted !== screen) { painted = screen; born = 0; } load(); const top = `<div class="bar">${purse(S.coins)}<div class="x"></div>${S.wins ? `<button class="flame${S.done ? ' on' : ''}" data-a="sheet" data-v="streak" aria-label="${esc(T('streak'))}, ${S.streak}">${art('art_flame')}<span>${S.streak}</span></button>` : ''}<button class="gift${S.giftReady ? ' on' : ''}" data-a="sheet" data-v="gift" aria-label="${esc(T('gift_title'))}">${art('art_gift')}</button>${sign('sheet', 'GEAR', T('settings'), 'blue', 'settings')}</div>`;
  if (sheet === 'settings') ui.innerHTML = settings();
  else if (screen === 'home') {
    const k = MODES.indexOf(mode), n = S.next[k];
    ui.innerHTML = `<main class="home"><div class="stage"></div>${top}<h1 class="logo" aria-label="${esc(T('app_name'))}"><canvas></canvas></h1><div class="side">${P.sharing ? sign('invite', 'SHARE', T('invite'), 'green') : ''}${standalone || apple ? '' : sign('sheet', 'PLUS', T('web_install'), 'gold', 'install')}</div><div class="menu" role="tablist">${MODES.map(x => modeCard(x)).join('')}<div class="go">${wide('play', T(S.going[k] ? 'resume' : 'play') + ' · ' + T('level_n', n), 'main', {i: 'PLAY'})}${sign('map', 'GRID', T('levels'), 'gold')}</div>${android ? market('get') : apple && !standalone ? wide('sheet', T('web_ios'), 'blue get', {i: 'PLUS', v: 'install'}) : ''}</div></main>`;
  } else if (screen === 'levels') {
    ui.innerHTML = `<main class="levels"><div class="bar">${sign('back', 'BACK', T('back'))}${title(T('mode_' + levels), 'h1')}<div class="purse">${art('art_star')}<span>${S.sums[MODES.indexOf(levels)]}</span></div></div><div class="tabs" role="tablist">${MODES.map(x => modeCard(x, true)).join('')}</div><p>${esc(T('about_' + levels))}</p><div class="grid">${grid()}</div></main>`;
  } else if (screen === 'play' && h) {
    ui.innerHTML = `<main class="play${h.number === 1 ? ' first' : ''}"><div class="bar"><div>${sign('sheet', 'PAUSE', T('pause'), 'blue', 'pause')}</div><button class="badge h${h.hard}" data-a="board" aria-haspopup="dialog" aria-label="${esc(T('level_n', h.number))}, ${esc(T('levels'))}"><div>${h.hard ? art('art_flame', 'fire') : ''}${title(T('level_n', h.number))}${icon('DOWN')}</div>${h.three ? `<div class="goal">${icon('CLOCK')}<b dir="ltr"></b>${art('art_star').repeat(3)}</div>` : ''}<u><i style="width:6%"></i></u></button>${purse(h.coins - owed)}</div><div class="stage"></div><div class="tools">${h.tools.map((t, i) => `<div class="tl" data-t="${t.id}">${button('tool', art('art_' + ART[t.id]), 'tool', T('tool_' + t.id.toLowerCase()) + (touch ? '' : ` (${i + 1})`), t.id)}<kbd>${i + 1}</kbd><em></em></div>`).join('')}</div><div class="coach" hidden></div><div class="pick" hidden></div></main>`; status();
    if (h.hard && !h.done) { const w = document.createElement('div'); w.className = 'warn ' + (h.hard === 2 ? 'violet' : 'red'); w.innerHTML = `<div>${art('art_flame', 'fire').repeat(h.hard + 1)}</div>${title(T(h.hard === 2 ? 'very_hard' : 'hard'))}`; ui.firstChild.append(w); setTimeout(() => w.remove(), 1950); }
  }
  fit(ui); place(); if (screen === 'levels' && sheet !== 'settings') scroll(ui); }
/** Numbers of the running level, without building the screen anew. */
function status() {
  if (screen !== 'play' || sheet === 'settings' || !$('.play', ui)) return; $('.badge u i', ui).style.width = Math.max(6, 100 * h.done / Math.max(1, h.total)) + '%'; const p = $('.purse', ui), n = p.lastChild, c = (h.coins - owed).toLocaleString('en-US'); if (n.textContent !== c) n.textContent = c;
  for (const t of h.tools) { const e = $(`[data-t=${t.id}]`, ui); if (!e) continue; const m = e.lastChild; m.textContent = t.n || '+'; m.className = t.n ? '' : 'no'; m.hidden = !t.price; e.classList.toggle('busy', t.id === 'HINT' && h.thinking); e.classList.toggle('on', (t.id === 'CUT' || t.id === 'LIFT') && h.choosing); e.classList.toggle('idle', {UNDO: !h.canUndo, BACK: !h.canUndo, PEG: !h.canPeg, HOOK: !h.canHook}[t.id] === true); }
  // The time that is left, or without a clock how many moves so far; and the stars these moves would still bring.
  const g = $('.goal', ui); if (g) { const timed = h.time >= 0; g.classList.toggle('timed', timed); g.classList.toggle('low', timed && h.time <= 10); $('b', g).textContent = timed ? clock(h.time) : h.moves; const left = h.moves <= h.three ? 3 : h.moves <= h.two ? 2 : 1; g.querySelectorAll('img').forEach((x, i) => x.classList.toggle('gone', i >= left)); }
  const words = (c, text) => { const e = $(c, ui); e.hidden = !text; if (text) e.textContent = text; }, on = h.phase === 'PLAY'; words('.coach', on && h.coach > 0 && T('coach_' + h.mode)); words('.pick', on && h.choosing && T(h.mode === 'cargo' ? 'note_lift' : 'note_cut')); }

// ---- cards ----------------------------------------------------------------------------------------------------------------
const shop = (head, picture, text, price, buy) => card(head, `<div class="disc">${art(picture)}</div><p>${esc(text)}</p>${free('free', T('free'), 'main', {v: buy})}${wide(buy, String(price), 'gold' + (videos() ? '' : ' main'), {coin: 1})}`, {close: 'dismiss', k: 'duo'});
/** Challenge a friend: our own card with a link, or the portal's own window. */
const dare = c => P.sharing ? wide(P.sharing === 'link' ? 'sheet' : 'dare', T('share_title'), c + 'violet', {i: 'SHARE', v: 'share'}) : '';
const CARDS = {
  win() { const a = h.stars; return card(T(['', 'win_ok', 'win_good', 'win_title'][a]), `<div class="stars">${[0, 1, 2].map(i => `<span>${art('art_star_off', 'off')}${i < a ? art('art_star', 'got').replace('<img', `<img style="animation-delay:${starAt(i) - 170}ms"`) : ''}</span>`).join('')}</div><div class="sum">${COIN}<span class="t">+${h.reward * (h.doubled ? 2 : 1)}</span>${h.bonus ? `<em>${icon('CLOCK')}+${h.bonus * (h.doubled ? 2 : 1)}</em>` : ''}</div>${day ? `<button class="lit${day.prize ? ' big' : ''}" data-a="sheet" data-v="streak">${art('art_flame', 'fire')}<div>${esc(T('streak'))}${day.prize ? prize(day.prize) : dots(day.days)}</div><span class="t">${day.days}</span></button>` : ''}${h.doubled ? '' : free('double', T('win_double'), 'gold', {tail: '×2'})}${wide('next', T('next'), 'big main', {i: 'PLAY'})}<div class="row">${sign('home', 'HOME', T('home'))}${sign('retry', 'RETRY', T('restart'))}${dare('low ')}</div>`, {c: 'green', close: '', k: 'win duo'}).replace('<div>', art('art_win', 'fans') + '<div>'); },
  /** Only a pile of ropes can get stuck: every hook is taken. One more hook, or one step back. */
  stuck() {
    const id = h.canHook ? 'HOOK' : h.canUndo ? 'BACK' : '', t = h.tools.find(x => x.id === id);
    return card(T('stuck_title'), `${art('art_' + (id ? ART[id] : 'hook')).replace('<img', '<img style="height:112px;max-width:150px;object-fit:contain"')}<p>${esc(T(id === 'BACK' ? 'about_back' : 'stuck_text'))}</p>${t ? (t.n ? wide('use', T('use'), 'main', {tail: t.n, v: id}) : (saved < P.revives ? free('freeon', T('go_on'), 'main', {v: id}) : '') + wide('goon', T('go_on'), 'gold' + (videos() && saved < P.revives ? '' : ' main'), {coin: 1, tail: t.price, v: id})) : ''}<div class="row">${wide('retry', T('restart'), 'low blue', {i: 'RETRY'})}${sign('home', 'HOME', T('home'))}</div>`, {c: 'red', close: '', k: 'duo'}); },
  /** The clock has run out. The board stays; without videos the first helping of time is a present, so nobody is shut out for lack of coins. */
  late() {
    const film = saved < P.revives ? free('timeon', T('go_on'), 'main') : '', gift = !film && !h.extended ? wide('timefree', T('go_on'), 'main', {i: 'PLAY'}) : '';
    return card(T('late_title'), `<div class="more">${art('art_clock')}<span class="t" dir="ltr">+${clock(h.more)}</span></div><p>${esc(T('late_text'))}</p>${film}${gift || wide('timebuy', T('go_on'), 'gold' + (film ? '' : ' main'), {coin: 1, tail: urd.timePrice})}<div class="row">${wide('retry', T('restart'), 'low blue', {i: 'RETRY'})}${sign('home', 'HOME', T('home'))}</div>`, {c: 'red', close: '', k: 'duo'}); },
  offer: () => shop(T('tool_' + h.offer.toLowerCase()), 'art_' + ART[h.offer], T('about_' + h.offer.toLowerCase()), h.offerPrice, 'buy'),
  /** All levels, over the game that stands still. */
  levels: () => card(T('levels'), `<div class="tabs" role="tablist">${MODES.map(x => modeCard(x, true)).join('')}</div><div class="grid">${grid()}</div>`, {k: 'board'}),
  /** A locked level: won the usual way it is free. Or now: with a video, with coins, or ten at once for less. The way back to the own row is always there. */
  locked() {
    const {mode: m, n} = ask, many = urd.locked(m, n), price = urd.bundle(m, n), film = free('unfilm', T('open_one', n), 'main'), at = S.front[MODES.indexOf(m)];
    return card(T('level_n', n), `${purse(h.coins)}<div class="lockup">${art('art_lock_arch')}${art('art_lock_body')}</div><p>${esc(T('open_text'))}</p>${film}${wide('uncoin', T('open_one', n), 'gold', {coin: 1, tail: urd.lockPrice})}${price ? wide('unpack', T('open_more', n, many.at(-1)), 'violet', {coin: 1, tail: price}) : ''}${wide('upto', T('play') + ' · ' + T('level_n', at), film ? 'blue low' : 'blue main', {i: 'PLAY', v: at})}`, {k: 'duo locked'}); },
  intro: () => card(T('tool_' + intro.toLowerCase()), `<div class="disc">${art('art_' + ART[intro])}</div><p>${esc(T('about_' + intro.toLowerCase()))}</p>${wide('first', T('use'), 'main')}`, {k: 'duo'}),
  pause: () => card(T('pause'), `${newer ? `<p><b>${esc(T('web_fresh'))}</b></p>${wide('renew', T('web_update'), 'gold', {i: 'RETRY'})}` : ''}${wide('close', T('resume'), 'main', {i: 'PLAY'})}${wide('retry', T('restart'), 'blue', {i: 'RETRY'})}${dare('')}<div class="row">${sign('home', 'HOME', T('home'))}${sign('flip', 'SOUND', T('sound'), flag('sound', true) ? 'blue' : 'lock', 'sound')}${sign('flip', 'MUSIC', T('music'), flag('music', true) ? 'blue' : 'lock', 'music')}${sign('sheet', 'GEAR', T('settings'), 'blue', 'settings')}</div>`),
  gift: () => card(T('gift_title'), `<div class="days">${S.gifts.map((g, i) => { const d = i + 1, past = d < S.giftDay || d === S.giftDay && !S.giftReady; return `<div class="${past ? 'past' : d === S.giftDay ? 'now' : ''}">${esc(T('day_n', d))}<span>${d === 7 ? art('art_coins') : COIN}${g.tool ? art('art_' + ART[g.tool]) : ''}</span><b>+${g.coins}${past ? ' ✓' : ''}</b></div>`; }).join('')}</div>${S.giftReady ? free('take', T('gift_take'), 'gold', {tail: '×2', v: 2}) + wide('take', T('gift_take'), 'main', {i: 'CHECK', v: 1}) : `<p class="sm">${esc(T('gift_wait'))}</p>`}`, {c: 'violet', k: 'duo'}),
  streak: () => card(T('streak'), `<div class="big-fire${S.streak ? '' : ' off'}">${art('art_flame', S.done ? 'fire' : '')}<span class="t">${S.streak}</span></div>${dots(S.streak, 'l')}<p><b>${esc(T(S.done ? 'streak_done' : 'streak_today'))}</b></p>${S.lost && videos() ? `<div class="lost"><b>${esc(T('streak_lost', S.lost))}</b>${free('mend', T('streak_mend'), 'gold')}</div>` : ''}<div class="line"><span>${esc(T('streak_goal', S.goal))}</span>${prize(S.goalPrize)}</div><div class="line">${art('art_ticket').replace('<img', '<img style="height:40px"')}<span>${esc(T('streak_ticket'))} <span dir="ltr">${S.tickets}/2</span><small>${esc(T('streak_ticket_text'))}</small></span></div>`),
  ads: () => card(T('ask_ads_title'), `<p>${esc(T('ask_ads_brief'))}</p>${wide('agree', T('yes'), 'main', {i: 'VIDEO'})}`, {close: 'refuse'}),
  share() { const [t, u] = challenge(), e = encodeURIComponent; return card(T('share_title'), `<div class="pic">${art('mode_' + h.mode)}${title(T('share_head'), 'span')}</div><p>${esc(t)}</p>${navigator.share ? wide('send', T('share_link'), 'main', {i: 'SHARE'}) : `<div class="to">${[['WhatsApp', `https://wa.me/?text=${e(t + '\n' + u)}`], ['Telegram', `https://t.me/share/url?url=${e(u)}&text=${e(t)}`], ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${e(u)}`], ['X', `https://x.com/intent/post?text=${e(t)}&url=${e(u)}`]].map(([n, l]) => wide('open', n, 'low blue', {v: l})).join('')}</div>`}<input class="url" readonly value="${esc(u)}" aria-label="${esc(T('share_link'))}">`, {c: 'violet'}); },
  install: () => card(T(apple ? 'web_ios' : 'web_install'), `<img src="icon/192.png" class="face" alt="">${apple ? `<ol class="steps scroll">${A2HS.steps(lang).map(s => `<li><span class="ap">${s.svg}</span><span>${esc(s.text)}${s.more ? `<small>${esc(s.more)}</small>` : ''}</span></li>`).join('')}</ol>` : install ? wide('install', T('web_install'), 'main', {i: 'PLUS'}) : `<p>${esc(T('web_menu'))}</p>`}${apple ? '' : market('')}`),
  language: () => card(T('language'), `<div class="langs" role="radiogroup">${[['', T('language_auto')], ...LANGS].map(([t, n]) => { const on = (box.get('lang') || '') === t; return `<button role="radio" aria-checked="${on}" class="${on ? 'on' : ''}" data-a="lang" data-v="${t}"><b lang="${t || lang}">${esc(n)}</b>${on ? '✓' : ''}</button>`; }).join('')}</div>`),
};
const pick = (kind, list, now, w) => `<div class="picks" role="radiogroup">${list.map(([k, a, v, said]) => `<button class="pk${w ? ' wide' : ''}${k ? '' : ' bare'}${v === now ? ' on' : ''}" role="radio"${said ? ` aria-label="${esc(said)}"` : ''} aria-checked="${v === now}" data-a="dress" data-v="${kind}:${v}">${art(a)}${k ? `<span data-fit>${esc(T(k))}</span>` : ''}</button>`).join('')}</div>`;
const line = (i, k, on, text) => `<button class="line" role="switch" aria-checked="${on}" data-a="flip" data-v="${k}">${icon(i)}<span>${esc(T(k === 'shake' ? 'vibration' : k))}${text ? `<small>${esc(T(text))}</small>` : ''}</span><i class="tg"></i></button>`, go = (i, k, act, v) => `<button class="line" data-a="${act}"${v ? ` data-v="${v}"` : ''}>${icon(i)}<span>${esc(T(k))}</span></button>`;
const settings = () => `<main class="set"><div class="stage"></div>${card(T('settings'), `<div class="scroll">${line('CLOCK', 'clock', flag('clock', true), 'clock_text')}<h3>${esc(T('ropes'))}</h3>${pick('weave', [0, 1, 2, 3].map(n => ['weave_' + n, 'art_weave' + n, n]), S.weave)}${/untie|swap/.test(screen === 'play' && h ? h.mode : mode) ? `<h3>${esc(T('cast_posts'))}</h3>${pick('cast', [0, 1, 2, 3, 4, 5, 6].map(n => ['', 'art_cast' + n, n, `${T('cast_posts')} ${n + 1}`]), S.cast)}` : ''}<h3>${esc(T('scenery'))}</h3>${pick('scenery', [-1, 0, 1, 2, 3, 4].map(n => ['look_' + (n < 0 ? 'auto' : n), 'look_' + (n < 0 ? 'auto' : n), n]), S.scenery, true)}<h3>${esc(T('play_with'))}</h3>${line('SOUND', 'sound', flag('sound', true))}${line('MUSIC', 'music', flag('music', true))}${touch && navigator.vibrate ? line('SHAKE', 'shake', flag('shake', true)) : ''}${line('SHAPES', 'shapes', flag('shapes', false), 'shapes_text')}<h3>${esc(T('more'))}</h3>${go('GLOBE', 'language', 'sheet', 'language')}${standalone ? '' : go('PLUS', 'web_install', 'sheet', 'install')}${STORE ? go('PLAY', 'web_store', 'open', STORE) : ''}${P.sharing ? go('SHARE', 'invite', 'invite') : ''}${own ? go('SHIELD', 'privacy', 'open', '../privacy/') : ''}${P.consent?.open() ? go('VIDEO', 'ad_choices', 'choices') : ''}${own ? go('MAIL', 'contact', 'open', 'mailto:thanhnm0001@gmail.com?subject=Untie%20Rope%20Dock%20Web') : ''}<p class="ver" dir="ltr">Untie Rope Dock ${VERSION}</p></div>`)}</main>`;
/** Shows the card that belongs to the state of the game, or none. */
function cards(anew) {
  if (newer && screen === 'home' && !sheet && !busy) return reopen();
  const k = sheet && sheet !== 'settings' ? sheet : screen !== 'play' || !h || sheet ? '' : intro ? 'intro' : h.phase === 'WON' ? 'win' : h.offer ? 'offer' : h.phase === 'STUCK' ? 'stuck' : h.phase === 'LATE' ? 'late' : ''; P.playing = screen === 'play' && h?.phase === 'PLAY' && !k && !sheet; urd.hold(!P.playing); if (k === last && !anew) return; const new_ = k !== last; if (new_) settle(); if (last === 'win' && new_) { owed = 0; status(); } last = k; veil.classList.toggle('on', !!k); veil.classList.toggle('still', !new_); veil.innerHTML = k ? CARDS[k]() : ''; if (!k) return; if (new_) el('toast').classList.remove('on'); fit(veil); if (!new_) veil.firstChild.style.animation = 'none'; if (k === 'levels') scroll(veil);
  if (k === 'win' && new_) { throwPaper(h.stars); const t = starAt(h.stars - 1); setTimeout(() => { if (last === 'win') { const was = h.coins - owed; owed = 0; status(); pay($('.sum', veil), was); } }, t + 480); if (day) setTimeout(() => play(day?.prize ? 'unlock' : 'full', 1, 1.15), t + 760); } }
function show(k) { const was = sheet; sheet = k; if (screen === 'play' && h?.phase === 'PLAY' && !was !== !k) tell(k ? 'paused' : 'resumed', h); if ((was === 'settings') !== (k === 'settings') || k === 'settings') { urd.near(k === 'settings'); paint(); } if (k && k !== 'settings') load(); cards(true); }

// ---- a newer version ---------------------------------------------------------------------------------------------------------
/**
 * On our own page the service worker has already fetched all of the newer version when [newer] is set; a portal always opens the newest one itself. Opening the page again takes a moment and loses nothing: the running
 * level is stored and goes on where it was ([to], mode:number). So it happens by itself wherever nobody is playing: on the home screen, on the way there and before the next level. In a level there is only a word in
 * the top bar, a dot on the pause button, and a button on the pause card for whoever wants it at once.
 */
let newer = false, asked = 0; const edition = VERSION.split(' ')[0];
function reopen(to) { newer = false; urd.store(); P.flush(); try { to ? sessionStorage.setItem('urd_to', to) : sessionStorage.removeItem('urd_to'); } catch { /* Then it opens on the home screen. */ } location.reload(); }
/** A game that lies open on a phone for days never loads its page anew, so nobody would ask for a newer version: ask whenever the player comes back to it. */
function renewals() {
  const sw = navigator.serviceWorker; let known = !!sw.controller; sw.addEventListener('controllerchange', () => { if (!known) { known = true; return; } newer = true; page.classList.add('newer'); if (screen === 'play' && h?.phase === 'PLAY' && !sheet) say('web_fresh', null, true); cards(sheet === 'pause'); });
  sw.register('sw.js', {updateViaCache: 'none'}).then(r => { asked = Date.now(); const ask = () => { if (document.hidden || newer || Date.now() - asked < 60000) return; asked = Date.now(); r.update().catch(() => {}); }; document.addEventListener('visibilitychange', ask); for (const e of ['pageshow', 'focus', 'online']) addEventListener(e, ask); setInterval(ask, 1200000); }).catch(() => {}); }

// ---- what the player does ---------------------------------------------------------------------------------------------------
const challenge = () => [T('share_try', h.number, T('app_name')), `${location.origin}${location.pathname}?m=${h.mode}&l=${h.number}`];
const send = (text, url) => navigator.share ? navigator.share({text, url}).catch(() => {}) : navigator.clipboard?.writeText(text + '\n' + url).then(() => say('share_link'), () => {});
const start = (m, n) => { if (newer && !busy) return reopen(m + ':' + n); screen = 'play'; sheet = ''; saved = 0; intro = null; mode = m; day = null; owed = 0; aim = 0; wanted = TUNE[m]; music(); settle(); COINS.done(); leaving = true; urd.play(m, n); leaving = false; };
const next = () => { load(); rest('next', () => start(h.mode, urd.after(h.mode, h.number))); };
/** The lock springs open, paid coins fly there first; then the one level begins, or the board shows the ten light up. It is all paid and saved before anything moves, and nothing can be tapped meanwhile. */
function opened(many, film) {
  const {mode: m, n} = ask, list = many ? urd.locked(m, n) : [n], was = h.coins, lock = $('.lockup', veil); if (!urd.unlock(m, n, many, film)) { say('need_coins'); return; }
  busy = true; const ms = film ? 120 : COINS.move({purse: $('.purse', veil), other: lock, was, now: h.coins});
  setTimeout(() => { lock.classList.add('open'); play('unlock', .95); feel(22); }, ms); setTimeout(() => { busy = false; if (P.held) COINS.done(); if (!many) return start(m, n); fresh = list; aim = n; unasked(); }, ms + 760); }
/** Away from the lock, back to the board or the page it was asked from. */
function unasked() { if (screen === 'levels') { show(''); if (fresh.length) paint(); } else show('levels'); }
const lost = x => x?.phase === 'STUCK' || x?.phase === 'LATE';
/** Leaving or repeating a level that is over is a pause; in the middle of a level it is not. */
const over = (name, go) => { load(); h && (h.phase === 'WON' || lost(h)) && screen === 'play' ? rest(name, go) : go(); };
function home() { screen = 'home'; sheet = ''; intro = null; owed = 0; settle(); urd.home(mode); paint(); cards(true); if (!offered && S.giftReady && S.wins > 0) { offered = true; setTimeout(() => { if (screen === 'home' && !sheet) show('gift'); }, 700); } }
function back() {
  if (film || busy) return true; if (sheet === 'ads') ACTS.refuse(); else if (sheet === 'locked') unasked(); else if (sheet === 'language') show('settings'); else if ((sheet === 'settings' || sheet === 'share') && screen === 'play' && h.phase === 'PLAY') { show('pause'); } else if (sheet) show(''); else if (intro) { intro = null; cards(); } else if (screen === 'levels') { screen = 'home'; settle(); if (mode !== levels) { mode = levels; urd.home(mode); } paint(); }
  else if (screen === 'play' && h.offer) urd.dismiss(); else if (screen === 'play' && h.choosing) urd.tool(h.mode === 'cargo' ? 'LIFT' : 'CUT'); else if (screen === 'play' && h.phase === 'PLAY') show('pause'); else if (screen === 'play') home(); else return false; return true; }
const ACTS = {
  renew: () => reopen(h.mode + ':' + h.number), back, close: () => { if (intro) { intro = null; cards(); } else back0(); }, dismiss: () => urd.dismiss(), sheet: show, home: () => over('home', home), retry: () => over('retry', () => { sheet = ''; day = null; saved = 0; leaving = true; urd.retry(); leaving = false; }), next, dare: () => P.share('challenge'),
  mode: x => { settle(); if (x === mode) ACTS.map(); else { mode = x; urd.home(x); paint(); } }, map: () => { levels = mode; aim = 0; screen = 'levels'; settle(); paint(); }, tab: x => { levels = x; aim = 0; sheet === 'levels' ? cards(true) : paint(); }, play: () => start(mode, S.next[MODES.indexOf(mode)]),
  board: () => { if (h.phase !== 'PLAY') return; levels = h.mode; aim = 0; show('levels'); }, upto: n => start(ask.mode, +n), unfilm: () => watch('open_level', () => opened(false, true)), uncoin: () => opened(), unpack: () => opened(true),
  level: n => { n = +n; if (sheet === 'levels' && h.mode === levels && h.number === n) show(''); else if (urd.opened(levels)[n - 1] || n === S.next[MODES.indexOf(levels)]) start(levels, n); else { ask = {mode: levels, n}; aim = n; show('locked'); } },
  tool: t => { const x = h.tools.find(x => x.id === t); if (x.price && x.n > 0 && !h.choosing && !flag('seen_' + t, false) && !$(`[data-t=${t}].idle`, ui)) { intro = t; cards(); } else urd.tool(t); }, first: () => { const t = intro; urd.setFlag('seen_' + t, true); intro = null; cards(); urd.tool(t); }, use: t => urd.tool(t),
  buy: () => { const t = h.offer; urd.setFlag('seen_' + t, true); spend(`[data-t=${t}]`, () => urd.buy(t)); }, goon: t => spend(`[data-t=${t}]`, () => urd.buy(t)),
  free: () => watch('help', () => { urd.setFlag('seen_' + h.offer, true); urd.give(h.offer); }), freeon: t => watch('go_on', () => { saved++; urd.give(t); }), timeon: () => watch('go_on', () => { saved++; urd.extend(); }), timefree: () => urd.extend(), timebuy: () => spend('.badge', () => urd.buyTime()), double: () => watch('double', () => { const was = h.coins - owed; owed = 0; urd.double(); status(); cards(true); pay($('.sum', veil), was); }),
  mend: () => watch('streak', () => { urd.mend(today()); play('unlock'); load(); cards(true); }), agree: () => { P.consent.yes(); const [n, p, s] = wish; wish = null; sheet = s; cards(true); watch(n, p); }, refuse: () => { const s = wish?.[2] || ''; wish = null; show(s); }, choices: () => P.consent.change(),
  take: n => { if (+n === 2) return watch('gift', () => ACTS.took(2)); ACTS.took(1); }, took: n => { const was = S.coins, from = $('.now', veil).getBoundingClientRect(); urd.takeGift(today(), n); say('gift_done'); paint(); cards(true); COINS.move({purse: $('.purse', ui), other: from, was, now: S.coins}); },
  flip: k => { const v = !flag(k, k !== 'shapes'); urd.setFlag(k, v); music(); if (sheet === 'settings') { const e = $(`[data-v=${k}]`, ui); e.setAttribute('aria-checked', v); } else cards(true); },
  dress: v => { const [k, n] = v.split(':'); S[k] = +n; urd.dress(S.weave, S.cast, S.scenery); for (const e of ui.querySelectorAll(`[data-v^="${k}:"]`)) { const on = e.dataset.v === v; e.classList.toggle('on', on); e.setAttribute('aria-checked', on); } },
  lang: async t => { box.set('lang', t || null); await speak(t); paint(); cards(true); }, invite: () => P.sharing === 'portal' ? P.share('invite') : send(T('share_game', T('app_name')), new URL('..', location.href.split('?')[0]).href), send: () => send(...challenge()), open: u => window.open(u, /^mailto/.test(u) ? '_self' : '_blank', 'noopener'), install: async () => { if (!install) return; install.prompt(); await install.userChoice; install = null; show(''); },
};
const back0 = () => { if (sheet === 'pause') show(''); else back(); };
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (busy || P.held || early(e)) return; if (!b) { if (e.target.classList?.contains('url')) { e.target.select(); navigator.clipboard?.writeText(e.target.value).catch(() => {}); } return; } play('tap', .7); feel(6); ACTS[b.dataset.a](b.dataset.v); });
/* A finger counts as the player's own action only when it is lifted: an iPhone refuses sound that is asked for on the way down. Capture: before the button's own sound. */ for (const e of ['pointerdown', 'pointerup', 'touchend', 'click']) document.addEventListener(e, wake, true); el('stage').addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && window.urd && screen === 'play') e.target.style.cursor = urd.over(e.clientX, e.clientY) ? 'pointer' : ''; }); document.addEventListener('contextmenu', e => { if (!e.target.closest?.('input')) e.preventDefault(); });
// Keyboard: Esc back (our site only: the portals leave it to the browser), Enter the main button, 1 to 4 the helpers, H hint, P pause.
document.addEventListener('keydown', e => {
  const go = e.key === 'Enter' || e.key === ' '; if (go && !e.target.closest?.('input') && (e.repeat || performance.now() < shy)) { e.preventDefault(); return; }   // a key held down is one press
  if (e.ctrlKey || e.metaKey || e.altKey || !window.urd || !screen || busy || film || P.held) return; wake(e); const k = e.key;
  if (k === 'Escape') { if (own) { back(); e.preventDefault(); } } else if (go && !document.activeElement?.closest?.('button,input')) { ($('.main', veil.classList.contains('on') ? veil : ui) || {click() {}}).click(); e.preventDefault(); }
  else if (screen === 'play' && h?.phase === 'PLAY' && !last && !sheet && !e.repeat) { const t = /^[1-4]$/.test(k) ? h.tools[k - 1] : k === 'h' || k === 'H' ? h.tools.find(x => x.id === 'HINT') : null; if (t) ACTS.tool(t.id); else if (k === 'p' || k === 'P') show('pause'); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) { window.urd?.store(); P.flush(); } hush(); }); addEventListener('pagehide', () => { window.urd?.store(); P.flush(); });
addEventListener('beforeinstallprompt', e => { e.preventDefault(); install = e; }); addEventListener('resize', () => { strip(); fit(ui); fit(veil); });
/** iOS 26 and 27: a page put on the home screen with a see-through status bar (icons made before 22/12/2026) ends that much above the edge, and nothing can be drawn below. The home indicator lies in that strip, so the buttons may go down to the end of the page. */
function strip() { page.classList.remove('strip'); page.classList.toggle('strip', apple && standalone && innerHeight > innerWidth && screenHeight() - innerHeight > 30 && parseFloat(getComputedStyle(ui).paddingTop) > 30); }
const screenHeight = () => window.screen.height; strip();
// The back button of a phone closes what is open before it leaves the page.
let held = !own; document.addEventListener('pointerup', () => { if (!held && screen) { held = true; history.pushState(1, ''); } }); if (own) addEventListener('popstate', () => { held = false; if (back()) { held = true; history.pushState(1, ''); } });

// ---- what the game says -----------------------------------------------------------------------------------------------------
let noted = 0, shown = '', counting = false;
/** Asks the browser not to clear the saved levels when the disk is full. Firefox would show a question, so it is left alone. */
const keep = () => { if (own && !/firefox/i.test(navigator.userAgent)) navigator.storage?.persist?.().catch(() => {}); };
window.ui = {
  beat: name,
  hud(x) {
    const was = h; h = x; if (counting) return; if (x.phase === 'WON' && was?.phase !== 'WON') { counting = true; day = urd.played(today()); counting = false; x = h; owed = leaving || screen !== 'play' ? 0 : x.coins - was.coins; load(); keep(); tell('completed', x); } else if (screen === 'play' && lost(x) && !lost(was)) tell('failed', x);
    // Won on the way out: the last rope was free and still running off. It counts, but the player is already elsewhere.
    if (screen !== 'play' || leaving && x.phase === 'WON') return;
    const k = `${x.mode}:${x.number}:${x.phase === 'HOME'}`; if (k !== shown || x.done < (was?.done ?? 0) && !x.done) { shown = k; if (x.phase !== 'HOME') { paint(); if (x.phase === 'PLAY') tell('started', x); } } else status();
    if (x.noteId !== noted) { noted = x.noteId; const n = {FULL: 'note_full', FROZEN: 'note_frozen', WAIT: 'note_wait', FIXED: 'note_fixed', SHORT: 'note_short', COVERED: 'note_covered', HOOKED: 'note_hooked', CLOCK: 'note_clock'}[x.note]; if (n) say(n, x.noteValue, true); } cards(); },
  cue, wake, place,
  progress(k) { $('#load i').style.width = 6 + 94 * k + '%'; P.progress(k); },
  async start() {
    await speaking; urd.videos(P.videos); P.warm(flag('sound', true)); S = urd.read(today()); mode = S.last; let to = null; try { to = sessionStorage.getItem('urd_to')?.split(':'); sessionStorage.removeItem('urd_to'); } catch { /* No matter. */ } const m = query.get('m'), n = parseInt(query.get('l')); if (MODES.includes(m) && n > 0 && n <= urd.total(m)) { history.replaceState(null, '', location.pathname); start(m, n); } else if (to && MODES.includes(to[0])) start(to[0], +to[1]); else if (MODES.length < 2 && P.straight && !S.wins && S.open.every(n => n === 1)) start(mode, 1); else home();
    if (query.get('sheet')) { show(query.get('sheet')); history.replaceState(null, '', location.pathname); } if (query.get('levels')) { ACTS.map(); } el('load').classList.add('off'); setTimeout(() => { el('load').hidden = true; P.say('game_ready'); }, own ? 500 : 60);
    if (own && 'serviceWorker' in navigator && (location.protocol === 'https:' || query.has('sw'))) renewals();
    if (own) { const was = box.get('edition'); if (was !== edition) { box.set('edition', edition); if (was || S.wins) setTimeout(say, 1100, 'web_updated', edition, screen === 'play'); } } },
};
const speaking = P.ready.then(() => { page.classList.remove('wait'); return speak(query.get('lang') || box.get('lang')); }); if (!document.createElement('canvas').getContext('webgl2')) speaking.then(() => { $('#load p').textContent = T('web_old'); $('#load div').hidden = true; });
})();
