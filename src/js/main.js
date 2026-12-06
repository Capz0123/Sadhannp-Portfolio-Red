/* =========================================================
   Renders everything from src/data/portfolio.js.
   You don't need to edit this file to update content.
   ========================================================= */
(function () {
  const D = window.PORTFOLIO, A = D.about, C = D.contact;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const catName = id => (D.categories.find(c => c.id === id) || { name: id }).name;
  D.projects.forEach((p, i) => { p.index = i; p.categoryName = catName(p.category); });
  const skillsOf = l => (l || []).map(s => typeof s === 'string' ? { name: s, level: '' } : s);
  const allSkills = skillsOf(A.technicalSkills).concat(skillsOf(A.creativeSkills), skillsOf(A.marketingSkills));
  const LV = { advanced: 92, proficient: 78, intermediate: 65, learning: 45 };
  const pct = s => typeof s.level === 'number' ? s.level : (LV[String(s.level).toLowerCase()] || 70);

  /* ---------- hero ---------- */
  const hl = D.site.headline || D.site.name.split(' ');
  $('#headline').innerHTML = hl.map((w, i) => `<span class="hl"><span>${esc(w)}</span>${i === 0 ? '<b class="star" aria-hidden="true">*</b>' : ''}</span>`).join('');
  $('#tl1').textContent = D.site.taglineLine1;
  $('#tl2').textContent = D.site.taglineLine2;
  $('#heroIntro').textContent = `${D.site.roles.join(', ').replace(/, ([^,]*)$/, ' and $1')}. ${D.site.openTo ? D.site.openTo + '.' : ''}`;
  $('#loc').textContent = C.location || '';
  if (D.site.heroPhoto) $('#heroImg').src = D.site.heroPhoto;
  $$('.cv-link').forEach(a => { a.href = D.site.cv; a.setAttribute('download', D.site.cvFileName); });

  /* ---------- stats (counted from your data) ---------- */
  const stats = [];
  if (A.yearsExperience) stats.push([A.yearsExperience, '+', 'Years of experience']);
  stats.push([D.projects.length, '+', 'Projects completed'], [allSkills.length, '', 'Skills and tools'], [(D.services || []).length, '', 'Services offered'], [D.categories.length, '', 'Creative fields']);
  $('#stats').innerHTML = stats.slice(0, 4).map(([v, s, l]) => `<div class="stat"><b data-n="${esc(v)}" data-s="${esc(s)}">${esc(v)}${esc(s)}</b><span>${esc(l)}</span></div>`).join('');

  /* ---------- selected work ---------- */
  const feat = D.projects.filter(p => p.featured);
  const sel = (feat.length >= 3 ? feat : D.projects).slice(0, 3);
  $('#selected').innerHTML = sel.map(p => `<button class="work rv" type="button" data-i="${p.index}">
    <img src="${esc(p.image)}" alt="" loading="lazy" width="1200" height="750">
    <h3>${esc(p.title)}</h3><span class="meta">${esc(p.categoryName)}<br>${esc((p.tech || []).slice(0, 2).join(' · '))}</span><span class="go" aria-hidden="true">↗</span></button>`).join('');
  $('#selected').addEventListener('click', e => { const w = e.target.closest('.work'); if (w) openViewer(+w.dataset.i, sel); });

  /* ---------- all projects ---------- */
  let filter = 'all', expanded = false, visible = [];
  $('#filters').innerHTML = [{ id: 'all', name: 'All' }].concat(D.categories).map(c => {
    const n = c.id === 'all' ? D.projects.length : D.projects.filter(p => p.category === c.id).length;
    return `<button type="button" data-f="${esc(c.id)}" aria-pressed="${c.id === 'all'}">${esc(c.name)}<b>${n}</b></button>`;
  }).join('');
  function renderGrid() {
    visible = D.projects.filter(p => filter === 'all' || p.category === filter);
    const shown = expanded ? visible : visible.slice(0, 6);
    $('#moreWrap').hidden = shown.length === visible.length;
    $('#more').textContent = `Show all ${visible.length} projects`;
    $('#grid').innerHTML = shown.map(p => `<article class="card" data-i="${p.index}"><div class="ph"><img src="${esc(p.image)}" alt="${esc(p.title)} preview" loading="lazy" width="1200" height="750"></div>
      <div class="bd"><span class="eyebrow">${esc(p.categoryName)}</span><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>
      <ul class="chips">${(p.tech || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul><button class="btn line" type="button">View project ↗</button></div></article>`).join('');
  }
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    filter = b.dataset.f; expanded = false;
    $$('#filters button').forEach(x => x.setAttribute('aria-pressed', x === b)); renderGrid();
  });
  $('#more').onclick = () => { expanded = true; renderGrid(); };
  $('#grid').addEventListener('click', e => { const c = e.target.closest('.card'); if (c) openViewer(+c.dataset.i, visible); });
  renderGrid();

  /* ---------- services ---------- */
  const I = {
    support: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="2" y="14" width="5" height="7" rx="1"/><rect x="17" y="14" width="5" height="7" rx="1"/>',
    inventory: '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
    web: '<rect x="3" y="4" width="18" height="13" rx="1"/><path d="M8 21h8M12 17v4"/>',
    landing: '<rect x="4" y="3" width="16" height="18"/><path d="M8 8h8M8 12h5M8 16h3"/>',
    dashboard: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    excel: '<rect x="3" y="3" width="18" height="18"/><path d="M3 9h18M3 15h18M9 3v18"/>',
    brand: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    social: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/>',
    marketing: '<path d="M3 11l14-6v14L3 13z"/><path d="M7 13v5a2 2 0 0 0 4 0v-4"/>'
  };
  $('#svc').innerHTML = (D.services || []).map(s => `<div class="svc rv"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[s.icon] || I.web}</svg></span><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></div>`).join('');

  /* ---------- about + skills ---------- */
  $('#h-about').textContent = A.heading || 'About me';
  $('#aboutOpen').textContent = D.site.openTo || '';
  $('#aboutIntro').textContent = A.intro;
  $('#aboutBg').textContent = A.background;
  $('#sign').textContent = A.signature || D.site.name;
  $('#aboutPhoto').src = A.photo;
  const sorted = allSkills.slice().sort((a, b) => pct(b) - pct(a));
  $('#bars').innerHTML = sorted.slice(0, 7).map(s => `<div class="bar"><div class="t"><span>${esc(s.name)}</span><em>${esc(s.level || '')}</em></div><div class="tr"><i style="--w:${pct(s)}%"></i></div></div>`).join('');
  $('#moreSkills').innerHTML = sorted.slice(7).map(s => `<li>${esc(s.name)}</li>`).join('');
  $('#timeline').innerHTML = A.timeline.map(t => `<li class="rv"><span class="p">${esc(t.period)}</span><span class="tg">${t.type === 'education' ? 'Education' : 'Experience'}</span><h3>${esc(t.title)}</h3><div class="pl">${esc(t.place)}</div>${t.text ? `<p>${esc(t.text)}</p>` : ''}</li>`).join('');

  /* ---------- tools strip ---------- */
  const tools = [...new Set(skillsOf(A.technicalSkills).concat(skillsOf(A.creativeSkills)).map(s => s.name))].slice(0, 8);
  $('#tools').innerHTML = tools.map(t => `<span>${esc(t)}</span>`).join('');

  /* ---------- contact ---------- */
  const touch = [`<li><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></li>`];
  if (C.phone) touch.push(`<li><a href="tel:${esc(C.phone.replace(/[^\d+]/g, ''))}">${esc(C.phone)}</a></li>`);
  if (C.location) touch.push(`<li>${esc(C.location)}</li>`);
  $('#touch').innerHTML = touch.join('');
  const follow = [];
  if (C.linkedin) follow.push(`<li><a href="${esc(C.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></li>`);
  if (C.github) follow.push(`<li><a href="${esc(C.github)}" target="_blank" rel="noopener">GitHub</a></li>`);
  if (C.whatsapp) follow.push(`<li><a href="https://wa.me/${esc(String(C.whatsapp).replace(/\D/g, ''))}" target="_blank" rel="noopener">WhatsApp</a></li>`);
  follow.push(`<li><a href="${esc(D.site.cv)}" download="${esc(D.site.cvFileName)}">Download CV</a></li>`);
  $('#follow').innerHTML = follow.join('');
  $('#year').textContent = new Date().getFullYear();

  /* ---------- dialogs ---------- */
  const talk = $('#talk'), V = $('#viewer');
  $$('[data-talk]').forEach(b => b.addEventListener('click', () => { menuClose(); talk.showModal(); }));
  $$('[data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
  [talk, V].forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));
  $('#form').addEventListener('submit', async e => {
    e.preventDefault();
    const f = { name: $('#fName').value.trim(), email: $('#fEmail').value.trim(), subject: $('#fSubject').value.trim(), message: $('#fMsg').value.trim() };
    const st = $('#status');
    if (!f.name || !/^\S+@\S+\.\S+$/.test(f.email) || !f.subject || !f.message) { st.textContent = 'Please fill in your name, a valid email, a subject and a message.'; return; }
    if (D.site.formEndpoint) {
      st.textContent = 'Sending…';
      try {
        const r = await fetch(D.site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(f) });
        if (!r.ok) throw 0; st.textContent = `Thank you, ${f.name}! Your message has been sent.`; e.target.reset();
      } catch (_) { st.textContent = 'Sorry, it could not be sent. Please email ' + C.email; }
    } else {
      location.href = `mailto:${C.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(f.message + '\n\n— ' + f.name + ' (' + f.email + ')')}`;
      st.textContent = `Opening your email app… If nothing opens, email ${C.email}`;
    }
  });
  let vl = D.projects, vi = 0;
  function openViewer(i, list) { vl = list && list.some(p => p.index === i) ? list : D.projects; vi = vl.findIndex(p => p.index === i); showV(); if (!V.open) V.showModal(); }
  function showV() {
    vi = (vi + vl.length) % vl.length; const p = vl[vi];
    $('#vImg').src = p.image; $('#vImg').alt = p.title + ' preview';
    $('#vCat').textContent = p.categoryName; $('#vTitle').textContent = p.title; $('#vDesc').textContent = p.description;
    $('#vTech').innerHTML = (p.tech || []).map(t => `<li>${esc(t)}</li>`).join('');
    const l = $('#vLink');
    if (p.link) { l.href = p.link; l.textContent = 'View project ↗'; l.removeAttribute('aria-disabled'); }
    else { l.removeAttribute('href'); l.textContent = 'Link coming soon'; l.setAttribute('aria-disabled', 'true'); }
  }
  $('#vPrev').onclick = () => { vi--; showV(); };
  $('#vNext').onclick = () => { vi++; showV(); };
  V.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { vi--; showV(); } if (e.key === 'ArrowRight') { vi++; showV(); } });

  /* ---------- nav ---------- */
  const menu = $('#menu'), burger = $('#burger');
  function menuClose() { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
  burger.onclick = () => { const o = !menu.classList.contains('open'); menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); };
  menu.addEventListener('click', e => { if (e.target.closest('a')) menuClose(); });
  const links = $$('#menu a[href^="#"]');
  const so = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  ['work', 'services', 'about', 'skills', 'contact'].forEach(id => $('#' + id) && so.observe($('#' + id)));

  /* ---------- reveal + counters ---------- */
  $$('.head, .about-text, .about-photo, .skills, .svc-block, .cta > *, .tools, .stats').forEach(el => el.classList.add('rv'));
  const count = el => {
    const n = parseFloat(el.dataset.n); if (isNaN(n) || reduce) return;
    const t0 = performance.now(), d = 1400;
    const f = now => { const k = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(n * e) + el.dataset.s; if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  };
  const ro = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in'); ro.unobserve(en.target);
    en.target.querySelectorAll && en.target.querySelectorAll('.stat b').forEach(count);
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv, .bar').forEach(el => ro.observe(el));
})();
