/* Salesforce Beyond Code reader.
   1. loads book.json (one section per record)
   2. typesets it into fixed-size pages for the current window (paginate)
   3. shows the pages as a book whose leaves turn with a curl (flip engine)
   No libraries. Everything from book.json is the author's own manuscript,
   already escaped to HTML by build.py. */
{
const $ = id => document.getElementById(id);
const root = document.documentElement;
const stage = $('stage'), book = $('book'), hint = $('hint'), label = $('label'), scrub = $('scrub'), measure = $('measure');
const sideL = book.querySelector('.side.l'), sideR = book.querySelector('.side.r');
const shadeL = book.querySelector('.shade.l'), shadeR = book.querySelector('.shade.r');
const stackL = book.querySelector('.stack.l'), stackR = book.querySelector('.stack.r'), boards = book.querySelector('.boards');
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const STRIPS = 12, CURL = 1.2, SCALES = [0.9, 1, 1.12, 1.25];

let sections = [];          // from book.json
let pages = [];             // {el, sec, b0}  one per paper page
let secStart = [];          // first page index of each section
let leaves = [];            // {front, back, hard}  face builders
let maxT = 0, t = 0;        // t = number of leaves turned
let spread = true, pw = 0, ph = 0;
let anim = null;            // flip in progress
let ready = false, setting = 0;
let store = {};
try { store = JSON.parse(localStorage.getItem('sbc-reader') || '{}') || {}; } catch (e) {}
let scaleIx = SCALES[store.scale] ? store.scale : 1;
let soundOn = !!store.sound;
const save = () => { try { localStorage.setItem('sbc-reader', JSON.stringify(store)); } catch (e) {} };

const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const secName = s => s.kind === 'chapter' ? 'Chapter ' + s.n : s.kind === 'appendix' ? 'Workbench' : s.title || 'Title page';

/* ================= sizing ================= */
function size() {
  const r = stage.getBoundingClientRect();
  const aw = r.width - (compact.matches ? 16 : 44), ah = r.height - (compact.matches ? 18 : 56);
  spread = aw >= 760 && aw / ah > 1.12;
  let w = compact.matches && ah < 360 ? Math.min(aw / (spread ? 2 : 1), 460) : Math.min(ah * 2 / 3, spread ? aw / 2 : aw);
  pw = Math.max(240, Math.floor(w / STRIPS) * STRIPS);
  ph = Math.min(Math.round(pw * 1.5), Math.max(160, Math.floor(ah)));
  const fs = clamp(pw / 30, 13, 17.5) * SCALES[scaleIx];
  const mx = Math.round(pw * 0.088);
  const inner = pw - 2 * mx;
  const s = root.style;
  s.setProperty('--pw', pw + 'px'); s.setProperty('--ph', ph + 'px');
  s.setProperty('--fs', fs.toFixed(2) + 'px'); s.setProperty('--lh', Math.round(fs * 1.52) + 'px');
  s.setProperty('--mx', mx + 'px'); s.setProperty('--mt', Math.round(ph * 0.045) + 'px'); s.setProperty('--mb', Math.round(ph * 0.04) + 'px');
  s.setProperty('--cfs', clamp((inner - 0.9 * 2 * 12) / (58 * 0.6), 10.5, 13.5).toFixed(2) + 'px');
  root.classList.toggle('just', inner >= 300);
  book.classList.toggle('single', !spread);
}

/* ================= typesetting ================= */
function blockEl(b) {
  switch (b[0]) {
    case 'p': return el('p', '', b[1]);
    case 'h2': return el('h2', '', b[1]);
    case 'h3': return el('h3', '', b[1]);
    case 'quote': return el('blockquote', '', b[1]);
    case 'li': return el('p', 'li', b[1]);
    case 'ref': return el('p', 'ref', b[1]);
    case 'table': return el('div', 'tw', b[1]);
    case 'fig': return el('figure', '', `${b[2]}<figcaption>${b[1]}</figcaption>`);
    case 'pre': { const p = el('pre'); for (const l of b[1].split('\n')) { const d = el('div', 'ln'); d.textContent = l; p.append(d); } return p; }
    default: return b[1];             // ready-made element
  }
}
function opener(s) {
  if (s.kind === 'chapter') return el('div', 'op', `<small>Part ${s.part} · ${esc(s.partName)}</small><em>${s.n}</em><strong>${esc(s.title)}</strong>`);
  if (s.kind === 'appendix') return el('div', 'op', `<small>Companion · Interview practice</small><strong>${esc(s.title)}</strong>`);
  return el('h2', '', esc(s.title));
}
function tocBlocks() {
  const out = []; let part = '';
  sections.forEach((s, i) => {
    if (s.kind === 'chapter') {
      if (s.part !== part) { part = s.part; out.push(['x', el('p', 'tp', `Part ${s.part} · ${esc(s.partName)}`)]); }
      const e = el('p', 'te', `<i>${s.n}</i><span>${esc(s.title)}</span><b></b>`); e.dataset.go = i; out.push(['x', e]);
    } else if (s.kind === 'appendix') {
      out.push(['x', el('p', 'tp', 'Companion · Interview practice')]);
      const e = el('p', 'te', `<i></i><span>${esc(s.title)}</span><b></b>`); e.dataset.go = i; out.push(['x', e]);
    }
  });
  return out;
}

// Split a text block so that its first lines stay on this page; returns the remainder.
function splitText(e, limit) {
  const cs = getComputedStyle(e), lh = parseFloat(cs.lineHeight);
  const padT = parseFloat(cs.paddingTop), padB = parseFloat(cs.paddingBottom);
  const r = e.getBoundingClientRect(), top = r.top + padT;
  const n = Math.round((r.height - padT - padB) / lh);
  let k = Math.floor((limit + 0.5 - padB - top) / lh);
  if (n - k < 2) k = n - 2;
  if (k < 2) return null;
  const nodes = []; let total = 0;
  const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
  for (let nd; (nd = w.nextNode());) { nodes.push([nd, total]); total += nd.length; }
  const rg = document.createRange();
  const locate = g => { let i = nodes.length - 1; while (i > 0 && nodes[i][1] > g) i--; return [nodes[i][0], g - nodes[i][1]]; };
  const lineAt = g => {                       // line index of the first drawn character at or after g
    for (; g < total; g++) {
      const [nd, o] = locate(g); rg.setStart(nd, o); rg.setEnd(nd, o + 1);
      const q = rg.getClientRects()[0];
      if (q && q.width > 0) return Math.floor((q.top + q.height / 2 - top) / lh);
    }
    return Infinity;
  };
  let lo = 0, hi = total;                     // first g with lineAt(g) >= k
  while (lo < hi) { const mid = (lo + hi) >> 1; if (lineAt(mid) >= k) hi = mid; else lo = mid + 1; }
  if (lo <= 0 || lo >= total) return null;
  const [nd, o] = locate(lo);
  rg.setStart(nd, o); rg.setEndAfter(e.lastChild);
  const rest = e.cloneNode(false); rest.append(rg.extractContents());
  if (!rest.textContent.trim()) return null;
  e.classList.add('brk'); rest.classList.add('cont');
  return rest;
}
function splitPre(e, limit) {
  const padB = parseFloat(getComputedStyle(e).paddingBottom) + 1;
  const ls = [...e.children]; let k = 0;
  while (k < ls.length && ls[k].getBoundingClientRect().bottom <= limit - padB + 0.5) k++;
  if (ls.length - k < 2) k = ls.length - 2;
  if (k < 2) return null;
  const rest = e.cloneNode(false); rest.append(...ls.slice(k));
  e.classList.add('brk'); rest.classList.add('cont');
  return rest;
}

function setSection(s, si) {
  const out = [];
  if (s.kind === 'title') {
    const pg = el('div', 'pg', `<div class="pc"><div class="tt"><small>Salesforce</small><strong>Beyond Code</strong><span>From developer to technical lead</span><i></i><b>Yusuf Khan</b><u>Complete working manuscript · December 2026</u></div></div>`);
    return [{ el: pg, sec: si, b0: 0, bare: true }];
  }
  const blocks = s.kind === 'toc' ? tocBlocks() : s.blocks;
  let pg, pc, limit, bi = 0;
  const open = () => {
    if (pg) pg.remove();
    pg = el('div', 'pg', '<div class="rh"></div><div class="pc"></div><div class="fo"></div>');
    pc = pg.children[1]; measure.append(pg);
    limit = pc.getBoundingClientRect().bottom;
    out.push({ el: pg, sec: si, b0: bi });
  };
  const fits = e => e.getBoundingClientRect().bottom <= limit + 0.5;
  const place = (e, moved) => {
    pc.append(e);
    if (fits(e)) return;
    const tag = e.tagName;
    const rest = tag === 'PRE' ? splitPre(e, limit) : (tag === 'P' && !e.classList.contains('te') && !e.classList.contains('tp')) || tag === 'BLOCKQUOTE' ? splitText(e, limit) : null;
    if (rest) { open(); place(rest, true); return; }
    if (moved || pc.firstElementChild === e) return;        // cannot do better: it stays (and is clipped)
    e.remove();
    const carry = [];                                        // headings never end a page
    while (pc.lastElementChild && /^(H2|H3)$/.test(pc.lastElementChild.tagName) || (pc.lastElementChild && pc.lastElementChild.classList.contains('tp'))) { carry.unshift(pc.lastElementChild); pc.lastElementChild.remove(); }
    if (pc.firstElementChild) open();
    carry.forEach(h => pc.append(h));
    place(e, true);
  };
  open();
  pc.append(opener(s));
  for (bi = 0; bi < blocks.length; bi++) place(blockEl(blocks[bi]), false);
  pg.remove();
  return out;
}

async function typeset(keep) {
  const my = ++setting;
  ready = false; book.classList.add('busy'); scrub.disabled = true;
  if (anim) finishNow();
  size();
  await Promise.race([
    Promise.all(['400 16px Lora', 'italic 400 16px Lora', '600 16px Lora', '700 16px "Playfair Display"', '500 16px Outfit', '600 16px Outfit', '400 16px "JetBrains Mono"'].map(f => document.fonts.load(f).catch(() => 0))),
    new Promise(r => setTimeout(r, 2500))]);
  if (my !== setting) return;
  const out = [], starts = [];
  let tick = performance.now();
  for (let i = 0; i < sections.length; i++) {
    starts[i] = out.length;
    out.push(...setSection(sections[i], i));
    if (performance.now() - tick > 45) {
      hint.textContent = `Setting the pages… ${Math.round(100 * i / sections.length)}%`;
      await new Promise(r => setTimeout(r));
      if (my !== setting) return;
      tick = performance.now();
    }
  }
  pages = out; secStart = starts;
  // page numbers into the contents pages
  for (const p of pages) for (const e of p.el.querySelectorAll('[data-go]')) e.lastElementChild.textContent = secStart[+e.dataset.go] + 1;
  buildLeaves();
  buildToc();
  // restore the reading position
  let page = -1;
  if (keep) { page = secStart[keep.sec]; while (page + 1 < pages.length && pages[page + 1].sec === keep.sec && pages[page + 1].b0 <= keep.b0) page++; }
  t = keep && keep.open ? tOfPage(page) : 0;
  ready = true; book.classList.remove('busy');
  scrub.max = maxT; scrub.disabled = false;
  renderStatic(); ui();
}

/* ================= faces and leaves ================= */
const coverFace = back => () => { const f = el('div', 'face cover' + (back ? ' back' : '')); f.style.backgroundImage = `url(cover-${back ? 'back' : 'front'}.jpg)`; return f; };
const plainFace = cls => () => el('div', 'face ' + cls);
function pageFace(i, side) {
  return () => {
    const f = el('div', 'face'), p = pages[i];
    const pg = p.el.cloneNode(true); pg.classList.add(side);
    if (!p.bare) {
      const s = sections[p.sec];
      pg.firstElementChild.textContent = i === secStart[p.sec] ? '' : side === 'verso' ? 'Salesforce Beyond Code' : s.kind === 'chapter' ? `${s.n} · ${s.title}` : s.title;
      pg.lastElementChild.textContent = i + 1;
    }
    f.append(pg); return f;
  };
}
function buildLeaves() {
  leaves = [];
  const end = plainFace('endpaper'), blank = plainFace('blank');
  if (spread) {
    leaves.push({ front: coverFace(false), back: end, hard: true });
    for (let i = 0; i < pages.length; i += 2) leaves.push({ front: pageFace(i, 'recto'), back: i + 1 < pages.length ? pageFace(i + 1, 'verso') : blank });
    leaves.push({ front: end, back: coverFace(true), hard: true });
    maxT = leaves.length;
  } else {
    leaves.push({ front: coverFace(false), back: end, hard: true });
    pages.forEach((p, i) => leaves.push({ front: pageFace(i, 'recto'), back: blank }));
    leaves.push({ front: coverFace(true), back: end, hard: true });
    maxT = leaves.length - 1;
  }
}
const rightFace = n => (n < leaves.length ? leaves[n].front : null);
const leftFace = n => (n > 0 ? leaves[n - 1].back : null);
const tOfPage = i => (spread ? 1 + Math.ceil(i / 2) : i + 1);
const pageOfT = n => {                     // the page a position is "on": right page, else left; -1 cover, -2 back
  if (n < 1) return -1; if (n >= maxT && (spread || n > pages.length)) return -2;
  if (!spread) return n - 1 < pages.length ? n - 1 : -2;
  for (let i = 2 * (n - 1); i >= 2 * (n - 1) - 2 && i >= 0; i--) if (i < pages.length) return i;
  return -2;
};
const shiftOf = n => (!spread ? -pw / 2 : n === 0 ? -pw / 2 : n === maxT ? pw / 2 : 0);

function setSide(side, face) { side.replaceChildren(); if (face) side.append(face()); }
function renderStatic() {
  setSide(sideL, spread ? leftFace(t) : null); setSide(sideR, rightFace(t));
  shadeL.style.opacity = shadeR.style.opacity = 0;
  book.style.transform = `translateX(${shiftOf(t)}px)`;
  dress(t);
}
function dress(n) {                       // page-block thickness and cover boards for position n
  const paper = Math.max(1, maxT - 2), done = clamp((n - 1) / paper, 0, 1), thick = Math.min(14, pages.length / 30);
  const front = n === 0, back = spread && n === maxT;
  const tl = spread && !front ? Math.round(thick * done) : 0, tr = back ? 0 : Math.round(thick * (1 - done));
  stackL.style.width = tl + 'px'; stackR.style.width = tr + 'px';
  boards.style.left = (front || !spread ? pw - 2 : -(tl + 6)) + 'px';
  boards.style.right = (back ? pw - 2 : -(tr + 6)) + 'px';
}

/* ================= the flip ================= */
function buildLeaf(front, back, hard) {
  const leaf = el('div', 'leaf'), n = hard ? 1 : STRIPS, w = pw / n, strips = [];
  let parent = leaf;
  for (let i = 0; i < n; i++) {
    const s = el('div', 'strip'); s.style.width = w + 'px'; s.style.left = (i ? w : 0) + 'px';
    const mk = (face, cls, off) => {
      const sl = el('div', 'sl ' + cls); sl.style.width = (w + 0.6) + 'px';
      if (face) { const f = face(); f.style.left = -off + 'px'; sl.append(f); }
      const d = el('div', 'dim'); sl.append(d); s.append(sl); return d;
    };
    strips.push({ s, df: mk(front, 'f', i * w), db: mk(back, 'b', (n - 1 - i) * w) });
    parent.append(s); parent = s;
  }
  return { leaf, strips };
}
function begin(T) {
  if (!ready || T === t || T < 0 || T > maxT) return false;
  const dir = T > t ? 1 : -1;
  const front = dir > 0 ? rightFace(t) : rightFace(T);
  const back = dir > 0 ? leftFace(T) : leftFace(t);
  const hard = (dir > 0 ? leaves[t] : leaves[T]).hard || (dir > 0 ? leaves[T - 1] : leaves[t - 1]).hard || reduced.matches;
  const b = buildLeaf(front, spread ? back : hard ? back : plainFace('blank'), hard);
  if (dir > 0) setSide(sideR, rightFace(T)); else if (spread) setSide(sideL, leftFace(T));
  if (dir < 0) setSide(sideR, rightFace(t));      // unchanged, but keeps the DOM fresh under the landing leaf
  book.append(b.leaf);
  anim = { from: t, to: T, dir, p: 0, ...b, raf: 0 };
  if (dir > 0 && t === 0) dress(1); if (dir < 0 && t === maxT && spread) dress(maxT - 1);
  draw(0);
  return true;
}
function draw(p) {
  const a = anim; a.p = p;
  const th = -Math.PI * (a.dir > 0 ? p : 1 - p);
  const n = a.strips.length, c = n > 1 ? CURL * Math.sin(Math.PI * p) : 0;
  const A = [], f = [];
  for (let i = 0; i < n; i++) {
    const u = n > 1 ? i / (n - 1) : 0.5;
    A[i] = clamp(th - a.dir * c * (u - 0.5), -Math.PI, 0);
    const sh = Math.sin(-A[i]); f[i] = 0.36 * sh * sh;
  }
  for (let i = 0; i < n; i++) {             // shade runs smoothly across strip joins
    a.strips[i].s.style.transform = `rotateY(${(A[i] - (i ? A[i - 1] : 0)).toFixed(4)}rad)`;
    const l = (i ? (f[i - 1] + f[i]) / 2 : f[0]).toFixed(3), r = (i < n - 1 ? (f[i] + f[i + 1]) / 2 : f[i]).toFixed(3);
    a.strips[i].df.style.background = `linear-gradient(90deg,rgba(0,0,0,${l}),rgba(0,0,0,${r}))`;
    a.strips[i].db.style.background = `linear-gradient(90deg,rgba(20,10,0,${r}),rgba(20,10,0,${l}))`;
  }
  const lift = Math.sin(Math.PI * p), q = a.dir > 0 ? p : 1 - p;
  shadeR.style.opacity = (0.75 * lift * (1 - q)).toFixed(3);
  shadeL.style.opacity = (0.75 * lift * q).toFixed(3);
  book.style.transform = `translateX(${(shiftOf(a.from) + (shiftOf(a.to) - shiftOf(a.from)) * p).toFixed(1)}px)`;
}
function run(target, ms, ease) {
  const a = anim; cancelAnimationFrame(a.raf);
  const p0 = a.p, t0 = performance.now(), dur = reduced.matches ? 0 : ms * Math.abs(target - p0);
  const step = now => {
    if (anim !== a) return;
    const k = dur ? clamp((now - t0) / dur, 0, 1) : 1;
    draw(p0 + (target - p0) * ease(k));
    if (k < 1) a.raf = requestAnimationFrame(step); else finish(target === 1);
  };
  a.raf = requestAnimationFrame(step);
}
function finish(done) {
  const a = anim; if (!a) return;
  cancelAnimationFrame(a.raf); anim = null;
  if (done) { t = a.to; lastSwitch = null; }
  a.leaf.remove();
  renderStatic(); ui(); remember();
}
function finishNow() { if (anim) finish(true); }
const easeIO = k => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const easeOut = k => 1 - Math.pow(1 - k, 3);
function go(T) {
  T = clamp(T, 0, maxT);
  finishNow();
  if (begin(T)) { paperSound(); run(1, anim.strips.length === 1 ? 900 : 720, easeIO); }
}
const next = () => go((anim ? anim.to : t) + 1), prev = () => go((anim ? anim.to : t) - 1);
const goSection = si => go(tOfPage(secStart[si]));

/* ================= input ================= */
let drag = null;
book.addEventListener('pointerdown', e => {
  if (!ready || e.button > 0) return;
  drag = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false, target: e.target, live: false, lastX: e.clientX, v: 0, lastT: e.timeStamp };
});
addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x;
  if (!drag.moved && Math.abs(dx) > 7) {
    drag.moved = true;
    finishNow();
    drag.live = begin(t + (dx < 0 ? 1 : -1));
    if (drag.live) { try { book.setPointerCapture(e.pointerId); } catch (err) {} drag.x = e.clientX; }
  }
  if (drag.live && anim) {
    drag.v = (e.clientX - drag.lastX) / Math.max(1, e.timeStamp - drag.lastT); drag.lastX = e.clientX; drag.lastT = e.timeStamp;
    draw(clamp(-anim.dir * (e.clientX - drag.x) / (pw * (spread ? 1.7 : 1.05)), 0, 1));
  }
});
const drop = e => {
  if (!drag || e.pointerId !== drag.id) return;
  const d = drag; drag = null;
  if (d.live && anim) {
    const fling = -anim.dir * d.v;                       // px per ms towards completion
    const done = e.type !== 'pointercancel' && (fling > 0.35 || (anim.p > 0.32 && fling > -0.35));
    if (done) paperSound();
    run(done ? 1 : 0, 520, easeOut);
    return;
  }
  if (d.moved || e.type === 'pointercancel') return;
  const a = d.target.closest && d.target.closest('a'); if (a) return;
  const g = d.target.closest('[data-go]'); if (g) return goSection(+g.dataset.go);
  const fig = d.target.closest('figure'); if (fig) return openZoom(fig);
  const r = book.getBoundingClientRect();
  if (t === 0 && !anim) return go(store.open && store.t ? tOfPage(pageFromStore()) : 1);
  const x = e.clientX - r.left;
  if (spread ? x < pw : x < pw + pw * 0.28) prev(); else next();
};
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
book.addEventListener('dragstart', e => e.preventDefault());
addEventListener('keydown', e => {
  if (scrollMode && e.key !== 'Escape') return;
  if (e.target.closest && e.target.closest('input,#toc,#modes')) { if (e.key === 'Escape') closeToc(); return; }
  if (e.key === 'Escape') { closeToc(); closeZoom(); return; }
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') { e.preventDefault(); next(); }
  else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); prev(); }
  else if (k === 'Home') go(0); else if (k === 'End') go(maxT);
});
$('b-next').onclick = next; $('b-prev').onclick = prev;
scrub.addEventListener('input', () => ui(+scrub.value));
scrub.addEventListener('change', () => go(+scrub.value));

/* ================= labels, contents, memory ================= */
function describe(n) {
  const i = pageOfT(n);
  if (n === 0) return ['Cover', ready ? 'click the cover or press → to open' : ''];
  if (i < 0) return ['Back cover', ''];
  const s = sections[pages[i].sec];
  return [s.kind === 'chapter' ? `${s.n} · ${s.title}` : s.title || 'Salesforce Beyond Code', `page ${i + 1} of ${pages.length}`];
}
function ui(preview) {
  const n = preview != null ? preview : t, [a, b] = describe(n);
  label.innerHTML = `<b>${esc(a)}</b>${b ? ' — ' + esc(b) : ''}`;
  if (preview == null) scrub.value = t;
  $('b-prev').disabled = !ready || t <= 0; $('b-next').disabled = !ready || t >= maxT;
  book.classList.toggle('closed', t === 0 || t === maxT);
  hint.textContent = !ready ? hint.textContent : t === 0 ? (store.open ? 'Click the cover to pick up where you left off' : 'Click the cover to open · drag a page to turn it') : '';
  const i = pageOfT(t), cur = i >= 0 ? pages[i].sec : -1;
  for (const b2 of $('toc-list').querySelectorAll('button')) b2.setAttribute('aria-current', +b2.dataset.go === cur);
}
function pageFromStore() {
  let page = secStart[store.sec] || 0;
  while (page + 1 < pages.length && pages[page + 1].sec === store.sec && pages[page + 1].b0 <= store.b0) page++;
  return page;
}
function remember() {
  const i = pageOfT(t);
  if (i >= 0) { store.sec = pages[i].sec; store.b0 = pages[i].b0; store.open = true; store.t = 1; }
  else if (t === maxT) store.open = false;
  save();
}
function buildToc() {
  let h = '', part = '';
  sections.forEach((s, i) => {
    if (s.kind === 'title') return;
    if (s.kind === 'chapter' && s.part !== part) { part = s.part; h += `<h3>Part ${s.part} · ${esc(s.partName)}</h3>`; }
    if (s.kind === 'appendix') h += '<h3>Companion</h3>';
    h += `<button data-go="${i}"><i>${s.kind === 'chapter' ? s.n : ''}</i><span>${esc(s.title)}</span><b>${secStart[i] + 1}</b></button>`;
  });
  $('toc-list').innerHTML = h;
}
const toc = $('toc');
function openToc() { toc.hidden = false; $('b-toc').setAttribute('aria-expanded', true); const c = toc.querySelector('[aria-current=true]') || toc.querySelector('button'); if (c) { c.scrollIntoView({ block: 'center' }); c.focus(); } }
function closeToc() { if (toc.hidden) return; toc.hidden = true; $('b-toc').setAttribute('aria-expanded', false); $('b-toc').focus(); }
$('b-toc').onclick = () => (toc.hidden ? openToc() : closeToc());
$('b-toc-x').onclick = closeToc;
$('toc-list').onclick = e => { const b = e.target.closest('button'); if (b) { closeToc(); goSection(+b.dataset.go); } };
stage.addEventListener('pointerdown', closeToc);

const zoom = $('zoom');
function openZoom(fig) { $('zoom-in').innerHTML = ''; const i = fig.querySelector('svg').cloneNode(true); const c = el('p'); c.textContent = fig.querySelector('figcaption').textContent; $('zoom-in').append(i, c); zoom.hidden = false; $('b-zoom-x').focus(); }
function closeZoom() { zoom.hidden = true; }
zoom.onclick = e => { if (!e.target.closest('#zoom-in')) closeZoom(); };

/* ================= tools ================= */
const where = () => { const i = pageOfT(t); return i >= 0 ? { sec: pages[i].sec, b0: pages[i].b0, open: true } : null; };
function rescale(d) {
  const n = clamp(scaleIx + d, 0, SCALES.length - 1); if (n === scaleIx || !ready) return;
  const keep = where(); scaleIx = n; store.scale = n; save(); typeset(keep);
}
$('b-smaller').onclick = () => rescale(-1); $('b-larger').onclick = () => rescale(1);
$('b-full').onclick = () => { try { (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen()).catch(() => {}); } catch (e) {} };
let rsTimer = 0, lastW = 0, lastH = 0;
const sizeWatch = new ResizeObserver(() => {
  const r = stage.getBoundingClientRect();
  if (scrollMode) return;
  if (!selectedMode && compact.matches && ready) return switchMode('scroll', false);
  if (!sections.length || (Math.abs(r.width - lastW) < 2 && Math.abs(r.height - lastH) < 2)) return;
  lastW = r.width; lastH = r.height;
  clearTimeout(rsTimer); rsTimer = setTimeout(() => typeset(ready ? where() : null), 220);
});

let audio = null;
$('b-sound').setAttribute('aria-pressed', soundOn);
$('b-sound').onclick = () => { soundOn = !soundOn; store.sound = soundOn; save(); $('b-sound').setAttribute('aria-pressed', soundOn); if (soundOn) paperSound(); };
function paperSound() {                   // a short brushed-noise swish, only if switched on
  if (!soundOn) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
    const len = 0.34, n = Math.floor(audio.sampleRate * len), buf = audio.createBuffer(1, n, audio.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(Math.sin(Math.PI * i / n), 2);
    const src = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain(), now = audio.currentTime;
    src.buffer = buf; f.type = 'bandpass'; f.Q.value = 0.8;
    f.frequency.setValueAtTime(1100, now); f.frequency.exponentialRampToValueAtTime(3800, now + len);
    g.gain.value = 0.16; src.connect(f).connect(g).connect(audio.destination); src.start();
  } catch (e) {}
}

/* ================= start ================= */
// On small screens let the browser wrap and scroll one chapter at a time.
function startFlow(anchor) {
  const controls = ['b-prev','b-next','b-smaller','b-larger','toc-list'].map($);
  const handlers = controls.map(node => node.onclick);
  root.classList.remove('just');
  for (const prop of ['--lh','--cfs','--ph']) root.style.removeProperty(prop);
  root.classList.add('flow');
  const article = el('article', 'pc');
  article.tabIndex = -1;
  stage.replaceChildren(article);
  const list = $('toc-list');
  const progress = el('progress');
  progress.max = 100;
  progress.setAttribute('aria-label', 'Chapter progress');
  scrub.replaceWith(progress);
  const previous = $('b-prev'), following = $('b-next');
  previous.setAttribute('aria-label','Previous section');
  following.setAttribute('aria-label','Next section');
  let current = 0, timer;
  let font = clamp(Number(store.mobileSize) || 18, 16, 26);
  function setFont(n) {
    font = clamp(n,16,26);
    root.style.setProperty('--fs', font + 'px');
    $('b-smaller').disabled = font === 16;
    $('b-larger').disabled = font === 26;
  }
  function fraction() {
    const range = stage.scrollHeight - stage.clientHeight;
    return range > 0 ? clamp(stage.scrollTop / range, 0, 1) : 0;
  }
  function remember() {
    store.mobile = {section:current, fraction:fraction()};
    store.mobileSize = font;
    save();
  }
  function update() {
    const pct = Math.round(fraction()*100);
    progress.value = pct;
    label.textContent = current ? secName(sections[current]) + ' · ' + pct + '%' : 'Front cover';
    clearTimeout(timer);
    timer = setTimeout(remember, 200);
  }
  function resizeText(d) {
    const pos = fraction();
    setFont(font+d);
    stage.scrollTop = pos*(stage.scrollHeight-stage.clientHeight);
    update();
  }
  function jumpButton(i, title) {
    const b = el('button','jump');
    b.dataset.go = i;
    b.textContent = title;
    return b;
  }
  function show(i, pos=0) {
    if (!sections[i]) return;
    current = i;
    const s = sections[i];
    article.replaceChildren();
    if (!i) {
      const cover = jumpButton(1,'Start reading →');
      const img = el('img');
      img.src = 'cover-front.jpg';
      img.alt = 'Salesforce Beyond Code by Yusuf Khan';
      cover.prepend(img);
      article.append(cover);
    } else {
      const title = el('h1');
      title.textContent = s.title;
      if (s.kind === 'chapter') {
        const part = el('small');
        part.textContent = 'Part ' + s.part + ' · Chapter ' + s.n;
        article.append(part);
      }
      article.append(title);
      if (s.kind === 'toc') {
        sections.forEach((item,j) => {
          if (j>i) article.append(jumpButton(j,(item.n ? item.n + '. ' : '') + item.title));
        });
      } else {
        s.blocks.forEach((block, index) => {
          const node = blockEl(block);
          node.dataset.block = index;
          article.append(node);
        });
        if (sections[i+1]) article.append(jumpButton(i+1,'Next · '+sections[i+1].title+' →'));
      }
    }
    previous.disabled = i===0;
    following.disabled = i===sections.length-1;
    for (const b of list.querySelectorAll('button')) b.setAttribute('aria-current',String(+b.dataset.go===i));
    article.focus({preventScroll:true});
    stage.scrollTop = pos*(stage.scrollHeight-stage.clientHeight);
    update();
  }
  setFont(font);
  secStart = sections.map((_,i)=>i);
  buildToc();
  list.querySelectorAll('b').forEach(b=>b.remove());
  list.prepend(jumpButton(0,'Front cover'));
  list.onclick = e => {
    const b = e.target.closest('button');
    if (b) { closeToc(); show(+b.dataset.go); }
  };
  article.onclick = e => {
    const b = e.target.closest('[data-go]');
    if (b) show(+b.dataset.go);
    const fig = e.target.closest('figure');
    if (fig) openZoom(fig);
  };
  previous.onclick = () => show(current-1);
  following.onclick = () => show(current+1);
  $('b-smaller').onclick = () => resizeText(-2);
  $('b-larger').onclick = () => resizeText(2);
  stage.addEventListener('scroll',update,{passive:true});
  addEventListener('pagehide',remember);
  const observer = new ResizeObserver(update);
  observer.observe(stage);
  const saved = store.mobile;
  show(anchor ? anchor.sec : (saved && sections[saved.section] ? saved.section : 0),
       anchor ? 0 : saved?.fraction || 0);
  if (anchor?.b0 > 0) {
    const target = article.querySelector('[data-block="' + anchor.b0 + '"]');
    if (target) stage.scrollTop += target.getBoundingClientRect().top - stage.getBoundingClientRect().top - 12;
    update();
  }
  leaveFlow = () => {
    const top = stage.getBoundingClientRect().top;
    const block = Array.from(article.querySelectorAll('[data-block]')).find(n => n.getBoundingClientRect().bottom > top);
    const position = current ? {sec:current, b0:Number(block?.dataset.block || 0), open:true} : null;
    remember();
    clearTimeout(timer);
    observer.disconnect();
    stage.removeEventListener('scroll',update);
    removeEventListener('pagehide',remember);
    controls.forEach((node,i) => { node.onclick = handlers[i]; node.disabled = false; });
    previous.setAttribute('aria-label','Previous page');
    following.setAttribute('aria-label','Next page');
    progress.replaceWith(scrub);
    stage.scrollTop = 0;
    stage.replaceChildren(book,hint);
    root.classList.remove('flow');
    root.style.removeProperty('--fs');
    return position;
  };
}

const compact = matchMedia('(max-width: 820px), (max-height: 540px)');
const validMode = value => ['scroll','book'].includes(value) ? value : null;
let selectedMode = validMode(new URLSearchParams(location.search).get('view')) || validMode(store.mode);
let scrollMode = selectedMode ? selectedMode === 'scroll' : compact.matches;
let leaveFlow, switching = false, lastSwitch;
function modeUI(busy) {
  for (const mode of ['book','scroll']) {
    const button = $('mode-' + mode);
    button.disabled = busy;
    button.setAttribute('aria-pressed', String((mode === 'scroll') === scrollMode));
    button.onclick = () => switchMode(mode);
  }
}
async function switchMode(mode, explicit=true) {
  if (switching) return;
  if (explicit) {
    store.mode = selectedMode = mode;
    save();
    const url = new URL(location.href);
    url.searchParams.set('view',mode);
    history.replaceState(null,'',url);
  }
  if ((mode === 'scroll') === scrollMode) return;
  switching = true;
  closeToc();
  closeZoom();
  clearTimeout(rsTimer);
  sizeWatch.disconnect();
  finishNow();
  const anchor = scrollMode ? leaveFlow() : (lastSwitch?.turn === t ? lastSwitch.anchor : where());
  scrollMode = mode === 'scroll';
  modeUI(true);
  if (scrollMode) {
    ++setting;
    startFlow(anchor || {sec:0,b0:0});
  } else {
    ready = false;
    size();
    renderCoverOnly();
    await typeset(anchor);
    lastSwitch = {turn:t, anchor};
    if (anchor) remember();
    const rect = stage.getBoundingClientRect();
    lastW = rect.width; lastH = rect.height;
    sizeWatch.observe(stage);
  }
  switching = false;
  modeUI(false);
}
modeUI(true);
async function load() {
  if (!scrollMode) { size(); renderCoverOnly(); }
  try {
    const res = await fetch('book.json');
    if (!res.ok) throw new Error(res.status);
    const reader = res.body.getReader(), chunks = []; let got = 0;
    for (;;) { const { done, value } = await reader.read(); if (done) break; chunks.push(value); got += value.length; hint.textContent = `Loading the manuscript… ${Math.round(got / 1024)} KB`; }
    sections = JSON.parse(await new Blob(chunks).text());
  } catch (e) { hint.textContent = 'The manuscript could not be loaded. Reload the page to try again.'; return; }
  if (scrollMode) { await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 900))]); startFlow(); modeUI(false); return; }
  const r = stage.getBoundingClientRect(); lastW = r.width; lastH = r.height;
  await typeset(store.open ? { sec: store.sec | 0, b0: store.b0 | 0, open: selectedMode === "book" } : null);
  modeUI(false);
  sizeWatch.observe(stage);
}
function renderCoverOnly() {              // something to look at while the text loads
  leaves = [{ front: coverFace(false), back: plainFace('endpaper'), hard: true }]; maxT = 1; t = 0;
  setSide(sideR, rightFace(0)); book.style.transform = `translateX(${-pw / 2}px)`; boards.style.left = (pw - 2) + 'px'; boards.style.right = '-6px';
}
window.__reader = { get state() { return { t, maxT, pages: pages.length, spread, pw, ph, ready }; }, go, begin, draw, pagesRef: () => pages };
load();
}
