/* BLACKIRON ARCHIVE — read-only internal document viewer (Korean only; English source text stays in the data).
   Root = document index. Each document is ONE continuous page: everything is visible, no detail pages.
   A table of contents (where useful) scrolls inside the same document. Content: data/blackiron.js. Styles: css/blackiron.css. */
(function () {
  'use strict';
  const WP = window.WP;
  const { esc } = WP;
  const D = WP.data.blackiron;
  if (!D) return;
  let nav = null;

  /* ---------- helpers ---------- */
  const res = (x) => (x && x.ref ? D.facts[x.ref] : x) || {};
  const ko = (x) => { const o = res(x); return o.ko || o.en || ''; };
  const label = (r) => esc(r.ko_l || D.labels[r.l] || r.l);
  const rec = (c) => `${esc(D.meta.record)}<b>${esc(c)}</b>`;
  const mark = () => `<div class="bi-top"><span class="bi-brand">${esc(D.meta.brand)}</span><span class="bi-stamp">${esc(D.meta.stamp)}</span></div>`;
  const docHead = (m) => `${mark()}<div class="bi-rec">${rec(m.code)}</div>
    <h1 class="bi-title">${esc(m.en)}</h1><div class="bi-ksub">${esc(m.ko)}</div><div class="bi-rule"></div>`;
  const foot = (m) => `<div class="bi-foot"><span>${esc(D.meta.brand)} / ${esc(m.code)}</span><span>${esc(D.meta.footer)}</span></div>`;
  // text with its key figure highlighted inline (one information unit, nothing printed twice)
  const txt = (r) => (r.hl || []).reduce((h, k) => h.replace(esc(k), '<mark>$&</mark>'), esc(ko(r)));
  // rows sharing a label (e.g. two BEHAVIOR lines) become one row with a short bullet list
  const rows = (list) => {
    const g = [];
    list.forEach((r) => { const f = g.find((x) => x.l === r.l); f ? f.v.push(r) : g.push({ l: r.l, r, v: [r] }); });
    return g.map((x) => `<div class="bi-row${x.r.tone ? ' ' + x.r.tone : ''}"><div class="bi-l">${label(x.r)}</div><div class="bi-v">${x.v.length > 1 ? `<ul>${x.v.map((r) => `<li>${txt(r)}</li>`).join('')}</ul>` : `<p>${txt(x.r)}</p>`}</div></div>`).join('');
  };
  const steps = (r) => `<div class="bi-sub">${label(r)}</div><div class="bi-prog">${r.steps.map((s) => `<div><span class="bi-code">${esc(s.t)}</span><p>${esc(ko(s))}</p></div>`).join('')}</div>`;
  const section = (no, s) => `<section class="bi-sec" id="${s.id}"><div class="bi-bar"><span class="bi-no">${no}</span><b>${esc(s.ko || s.title)}</b>${s.ko ? `<em>${esc(s.title)}</em>` : ''}</div>`;
  const toc = (items) => `<nav class="bi-toc" aria-label="목차">${items.map(([id, t, n]) => `<button data-to="${id}">${n ? `<i>${n}</i>` : ''}${esc(t)}</button>`).join('')}</nav>`;

  /* ---------- document page ---------- */
  function docPage(m, render) {
    const p = WP.page(nav, { titleHtml: `<span class="bi-navt">${esc(m.code)}</span>`, back: 'ARCHIVE', cls: 'bi-page' });
    p.body.innerHTML = `<article class="bi-doc">${render()}</article>`;
    // TOC: scroll inside this document only (no navigation)
    p.body.addEventListener('click', (e) => {
      const b = e.target.closest('[data-to]');
      if (!b) return;
      const t = p.body.querySelector('#' + b.dataset.to);
      const sc = p.scroller;
      sc.scrollTo({ top: sc.scrollTop + (t.getBoundingClientRect().top - sc.getBoundingClientRect().top) / WP.scale - 98 - 6, behavior: 'smooth' });
    });
    return p;
  }

  /* ---------- WORLD BRIEF ---------- */
  function worldDoc() {
    const m = D.menu[0], S = D.world.sections;
    const body = S.map((s, i) => {
      const no = String(i + 1).padStart(2, '0');
      let inner;
      if (s.regions) inner = `<div class="bi-regions">${s.rows.map((r) => `<div class="bi-reg"><div class="bi-rn">${label(r)}</div><p>${txt(r)}</p></div>`).join('')}</div>`;
      else inner = rows(s.rows.filter((r) => !r.steps)) + s.rows.filter((r) => r.steps).map(steps).join('');
      return section(no, s) + inner + '</section>';
    }).join('');
    return docPage(m, () => `${docHead(m)}${toc(S.map((s, i) => [s.id, s.ko || s.title, String(i + 1).padStart(2, '0')]))}${body}${foot(m)}`);
  }

  /* ---------- CHRONOLOGY ---------- */
  function chronoDoc() {
    const m = D.menu[1];
    const ev = D.chrono.events.map((e) => {
      const d = e.date ? e.date.ko || e.date.en : '날짜 미상';
      const title = e.koTitle || e.title;
      const items = e.items.filter((it) => ko(it).replace(/\.$/, '') !== e.koTitle); // first line identical to the heading is not printed twice
      return `<li class="${e.date ? '' : 'nd'}"><div class="bi-date">${esc(d)}</div><h2 class="bi-et">${esc(title)}</h2>
        <ul>${items.map((it) => `<li>${esc(ko(it))}</li>`).join('')}</ul></li>`;
    }).join('');
    return docPage(m, () => `${docHead(m)}<ol class="bi-tl">${ev}</ol>${foot(m)}`);
  }

  /* ---------- INFECTED FIELD GUIDE ---------- */
  function infectedDoc() {
    const m = D.menu[2], I = D.infected;
    const common = `<section class="bi-sec" id="common"><div class="bi-bar"><span class="bi-no">00</span><b>공통 특성</b><em>${esc(I.common.title)}</em></div>${rows(I.common.rows)}</section>`;
    const list = I.list.map((x) => `<section class="bi-sec bi-inf" id="${x.id}">
      <div class="bi-ih"><span class="bi-in">${x.no}</span><h2>${esc(x.en)}</h2><span class="bi-ik">${esc(x.ko)}</span></div>
      ${x.img ? `<div class="bi-img">${WP.img(x.img, '', x.en)}</div>` : ''}${rows(x.rows)}</section>`).join('');
    const t = [['common', '공통 특성', '00']].concat(I.list.map((x) => [x.id, x.en, x.no]));
    return docPage(m, () => `${docHead(m)}${toc(t)}${common}${list}${foot(m)}`);
  }

  /* ---------- FACTION RECORDS ---------- */
  function factionsDoc() {
    const m = D.menu[3], F = D.factions.list;
    const recs = F.map((f, i) => {
      const st = f.tone ? f.rows.find((r) => r.l === 'STANCE') : null;
      const rs = f.rows.map((r) => (r === st ? Object.assign({}, r, { tone: f.tone }) : r));
      const main = f.ko || f.en, sub = f.ko && !f.ko.includes(f.en) ? f.en : '';
      return `<section class="bi-sec bi-fac ${f.tone || ''}" id="${f.id}">
        <div class="bi-fh"><span class="bi-no">${String(i + 1).padStart(2, '0')}</span><div><h2>${esc(main)}</h2>${sub ? `<div class="bi-en">${esc(sub)}</div>` : ''}</div></div>
        ${rows(rs)}</section>`;
    }).join('');
    const t = F.map((f, i) => [f.id, f.ko || f.en, String(i + 1).padStart(2, '0')]);
    return docPage(m, () => `${docHead(m)}${toc(t)}${recs}${foot(m)}`);
  }

  /* ---------- root: document index ---------- */
  const DOCS = { world: worldDoc, chrono: chronoDoc, infected: infectedDoc, factions: factionsDoc };
  function rootPage() {
    const p = WP.page(nav, { titleHtml: '', cls: 'bi-page nb-clear' });
    p.body.innerHTML = `<div class="bi-doc">${mark()}
      <div class="bi-rec bi-sys"><span>${esc(D.meta.sub)}</span></div><div class="bi-rec">${esc(D.meta.record)}</div>
      <div class="bi-ksub">${esc(D.meta.koSub)}</div><div class="bi-rule"></div>
      <div class="bi-idx">${D.menu.map((m) => `<button data-m="${m.id}"><span class="bi-in">${m.no}<small>${esc(m.code)}</small></span><span class="bi-mt"><b>${esc(m.en)}</b><span>${esc(m.ko)}</span></span><span class="bi-arr">${WP.icon('chevR', 18)}</span></button>`).join('')}</div>
      <div class="bi-foot"><span>${esc(D.meta.brand)} / ARCHIVE</span><span>${esc(D.meta.footer)}</span></div></div>`;
    p.body.addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (b) nav.push(DOCS[b.dataset.m]()); });
    return p;
  }

  WP.registerApp({
    id: 'blackiron', name: 'BLACKIRON',
    mount(win) { nav = win.nav; nav.setRoot(rootPage()); }, // dark app: the phone's default light status bar/home indicator is kept
  });
})();
