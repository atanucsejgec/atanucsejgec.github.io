/* Page behaviour: reveals, counters, spotlight, magnetic buttons,
   portrait scrub, timeline fill, filters, GitHub live data, contact form. */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---- reveal on scroll (once) ---- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-inview');
        if (e.target.dataset.count !== undefined) countUp(e.target);
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
  function observe() { $$('.reveal, .reveal-stagger, [data-count], .skill-groups, .lang-bars').forEach(el => io.observe(el)); }

  function countUp(el) {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (reduce) { el.textContent = target + suffix; return; }
    const start = performance.now();
    const dur = 1400;
    const step = (t) => {
      const k = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---- mouse spotlight on tiles ---- */
  document.addEventListener('pointermove', (e) => {
    const t = e.target.closest && e.target.closest('.tile');
    if (!t) return;
    const r = t.getBoundingClientRect();
    t.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    t.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  /* ---- magnetic primary buttons ---- */
  if (!reduce && matchMedia('(pointer: fine)').matches) {
    document.addEventListener('pointermove', (e) => {
      const b = e.target.closest && e.target.closest('.btn-primary');
      if (!b) return;
      const r = b.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.18;
      const y = (e.clientY - r.top - r.height / 2) * 0.28;
      b.style.transform = `translate(${x}px, ${y}px)`;
    }, { passive: true });
    document.addEventListener('pointerout', (e) => {
      const b = e.target.closest && e.target.closest('.btn-primary');
      if (b) b.style.transform = '';
    }, { passive: true });
  }

  /* ---- hero portrait: scroll-scrubbed torn-paper frames ---- */
  function portraitScrub() {
    const canvas = $('#portrait-canvas');
    if (!canvas) return;
    const FRAME_COUNT = 50;
    const ctx = canvas.getContext('2d');
    const frames = [];
    let current = 0, target = 0, last = -1, raf = 0;
    const url = i => `assets/frames/ezgif-frame-${String(i + 1).padStart(3, '0')}.jpg`;

    function size() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      last = -1; draw();
    }
    function draw() {
      const idx = Math.round(current);
      const img = frames[idx];
      if (!img || !img.complete || !img.naturalWidth) return;
      if (idx === last) return;
      last = idx;
      const cw = canvas.width, ch = canvas.height;
      const ratio = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * ratio, h = img.naturalHeight * ratio;
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    }
    function tick() {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.01) current = target;
      draw();
      if (current !== target) raf = requestAnimationFrame(tick); else raf = 0;
    }
    function onScroll() {
      const hero = canvas.closest('.hero');
      const span = Math.max(1, hero.offsetHeight - window.innerHeight * 0.35);
      const p = Math.min(1, Math.max(0, window.scrollY / span));
      target = p * (FRAME_COUNT - 1);
      if (reduce) { current = target; draw(); return; }
      if (!raf) raf = requestAnimationFrame(tick);
    }
    // first frame immediately, then the rest in order
    const first = new Image(); first.src = url(0); frames[0] = first;
    first.onload = () => { size(); for (let i = 1; i < FRAME_COUNT; i++) { const im = new Image(); im.src = url(i); frames[i] = im; } };
    window.addEventListener('resize', size);
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---- timeline progress fill ---- */
  function timeline() {
    const tl = $('.timeline');
    if (!tl) return;
    const items = $$('.tl-item', tl);
    const update = () => {
      const r = tl.getBoundingClientRect();
      const mid = window.innerHeight * 0.55;
      const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      tl.style.setProperty('--fill', (p * 100) + '%');
      items.forEach(it => {
        const ir = it.getBoundingClientRect();
        it.classList.toggle('is-active', ir.top < mid);
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ---- project gallery with filters ---- */
  function projectsPage() {
    const grid = $('#projects-grid');
    if (!grid) return;
    const filters = $('#filters');
    const counts = {};
    window.PROJECTS.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1; });
    const cats = ['All', ...Object.keys(counts)];
    filters.innerHTML = cats.map(c => `<button type="button" aria-pressed="${c === 'All'}" data-cat="${c}">${c}${c === 'All' ? ` (${window.PROJECTS.length})` : ` (${counts[c]})`}</button>`).join('');
    const render = (cat) => {
      const list = window.PROJECTS.filter(p => cat === 'All' || p.category === cat);
      grid.innerHTML = list.length
        ? list.map((p, i) => `<project-card slug="${p.slug}" style="animation-delay:${i * 50}ms"></project-card>`).join('')
        : '<div class="empty">Nothing in this category yet. The full list is on <a class="link" href="https://github.com/atanucsejgec?tab=repositories">GitHub</a>.</div>';
      observe();
    };
    filters.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', filters).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      render(b.dataset.cat);
    });
    const initial = new URLSearchParams(location.search).get('cat');
    const btn = initial && $(`button[data-cat="${initial}"]`, filters);
    if (btn) btn.click(); else render('All');
  }

  /* ---- GitHub live data (home strip + repositories page) ---- */
  const LANG_COLORS = { Kotlin: '#A97BFF', JavaScript: '#f1e05a', HTML: '#e34c26', CSS: '#563d7c', Python: '#3572A5', TypeScript: '#3178c6', 'C++': '#f34b7d', Java: '#b07219', Shell: '#89e051' };
  async function gh(path) {
    const key = 'gh:' + path;
    try {
      const cached = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (cached && Date.now() - cached.t < 15 * 60 * 1000) return cached.d;
    } catch (e) { /* ignore */ }
    const res = await fetch('https://api.github.com' + path, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) throw new Error('GitHub API ' + res.status);
    const d = await res.json();
    try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d })); } catch (e) { /* ignore */ }
    return d;
  }
  async function githubLive() {
    const user = window.SITE.handle;
    const repoCount = $$('[data-gh="repos"]');
    if (repoCount.length) {
      try {
        const u = await gh(`/users/${user}`);
        repoCount.forEach(el => { el.dataset.count = u.public_repos; if (el.classList.contains('is-inview')) countUp(el); });
      } catch (e) { /* keep fallback number */ }
    }
    const statsHost = $('#repo-stats');
    if (!statsHost) return;
    try {
      const [u, repos] = await Promise.all([gh(`/users/${user}`), gh(`/users/${user}/repos?per_page=100&sort=pushed`)]);
      const stars = repos.reduce((a, r) => a + r.stargazers_count, 0);
      const langs = {};
      repos.forEach(r => { if (r.language) langs[r.language] = (langs[r.language] || 0) + 1; });
      const sorted = Object.entries(langs).sort((a, b) => b[1] - a[1]).slice(0, 6);
      const max = sorted[0] ? sorted[0][1] : 1;
      const since = new Date(u.created_at).getFullYear();
      statsHost.innerHTML = `
        <div class="card"><b data-count="${u.public_repos}">0</b><span>Public repositories</span></div>
        <div class="card"><b data-count="${Object.keys(langs).length}">0</b><span>Languages in use</span></div>
        <div class="card"><b data-count="${stars}">0</b><span>Stars received</span></div>
        <div class="card"><b>${since}</b><span>On GitHub since</span></div>`;
      $('#lang-bars').innerHTML = sorted.map(([l, n]) => `
        <div class="lang-bar"><span>${l}</span><div class="track"><i style="--w:${(n / max) * 100}%;--c:${LANG_COLORS[l] || '#8b949e'}"></i></div><span class="n">${n}</span></div>`).join('');
      $('#recent').innerHTML = repos.slice(0, 6).map(r => `
        <a class="card" href="${r.html_url}" target="_blank" rel="noopener">
          <div class="name"><span>${r.name.replace(/_/g, ' ')}</span><small>${new Date(r.pushed_at).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</small></div>
          <p>${r.description ? r.description.replace(/[<>]/g, '') : 'No description yet.'}</p>
          <span class="lang"><i style="--c:${LANG_COLORS[r.language] || '#8b949e'}"></i>${r.language || 'Docs'}</span>
        </a>`).join('');
      observe();
      $$('#repo-stats [data-count]').forEach(el => io.observe(el));
    } catch (e) {
      statsHost.innerHTML = '<div class="card" style="grid-column:1/-1"><b>GitHub is rate-limiting this browser</b><span>Open the organizer below instead, or try again in a few minutes.</span></div>';
      const lb = $('#lang-bars'); if (lb) lb.innerHTML = '';
      const rc = $('#recent'); if (rc) rc.innerHTML = '';
    }
  }

  /* ---- contact form ---- */
  function contactForm() {
    const form = $('#contact-form');
    if (!form) return;
    const status = $('#form-status');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const id = window.SITE.formspreeId;
      const btn = $('button[type="submit"]', form);
      btn.disabled = true; btn.textContent = 'Sending';
      if (!id) {
        const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`);
        location.href = `mailto:${window.SITE.email}?subject=${encodeURIComponent(data.get('subject') || 'Hello from atanu.tech')}&body=${body}`;
        status.className = 'form-status ok'; status.textContent = 'Your email app should open with the message filled in.';
        btn.disabled = false; btn.textContent = 'Send message';
        return;
      }
      try {
        const res = await fetch(`https://formspree.io/f/${id}`, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error();
        form.reset();
        status.className = 'form-status ok'; status.textContent = 'Sent. I reply within a day.';
      } catch (err) {
        status.className = 'form-status err'; status.textContent = `Could not send. Email me directly at ${window.SITE.email}.`;
      }
      btn.disabled = false; btn.textContent = 'Send message';
    });
  }

  /* ---- home: featured grid ---- */
  function featured() {
    const host = $('#featured');
    if (!host) return;
    host.innerHTML = window.PROJECTS.filter(p => p.featured).slice(0, 6).map(p => `<project-card slug="${p.slug}"></project-card>`).join('');
  }

  /* ---- experience page / home teaser ---- */
  const KIND_ICON = {
    work: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/></svg>',
    education: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M22 9v6"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/></svg>'
  };
  function renderTimeline() {
    const host = $('#timeline');
    if (!host) return;
    const limit = parseInt(host.dataset.limit || '99', 10);
    host.innerHTML = window.TIMELINE.slice(0, limit).map(t => `
      <article class="tl-item" data-kind="${t.kind}">
        <div class="tl-dot">${KIND_ICON[t.kind]}</div>
        <div class="tl-card">
          <div class="when">${t.period}</div>
          <h3>${t.org}</h3>
          <div class="role">${t.role}</div>
          <p>${t.body}</p>
          ${t.tags.length ? `<div class="chips">${t.tags.map(x => `<span class="chip">${x}</span>`).join('')}</div>` : ''}
        </div>
      </article>`).join('');
    timeline();
  }

  /* ---- skills page ---- */
  function renderSkills() {
    const host = $('#skill-groups');
    if (!host) return;
    host.innerHTML = window.SKILLS.map(g => `
      <section class="tile skill-group">
        <header><h3>${g.domain}</h3><p>${g.lead}</p></header>
        <ul>${g.items.map(s => `<li class="skill"><span>${s.name}</span><span class="lvl">${s.level}</span><div class="bar"><i style="--w:${s.level}%"></i></div></li>`).join('')}</ul>
      </section>`).join('');
    const tools = $('#tools');
    if (tools) tools.innerHTML = window.TOOLS.map(t => `<span>${t}</span>`).join('');
  }


  /* ---- GitHub contribution heatmap (repositories page) ---- */
  async function heatmap() {
    const host = $('#heatmap');
    if (!host) return;
    const user = window.SITE.handle;
    const key = 'gh:contrib';
    let data = null;
    try {
      const cached = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (cached && Date.now() - cached.t < 60 * 60 * 1000) data = cached.d;
    } catch (e) { /* ignore */ }
    try {
      if (!data) {
        const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`);
        if (!res.ok) throw new Error(String(res.status));
        data = await res.json();
        try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d: data })); } catch (e) { /* ignore */ }
      }
    } catch (e) {
      host.innerHTML = `<p class="muted">The contribution graph could not be loaded right now. It is on <a class="link" href="https://github.com/${user}" target="_blank" rel="noopener">my GitHub profile</a>.</p>`;
      return;
    }
    const days = data.contributions;
    // streaks and totals
    let total = 0, cur = 0, best = 0, run = 0, busiest = days[0];
    days.forEach(d => { total += d.count; if (d.count > 0) { run++; best = Math.max(best, run); } else run = 0; if (d.count > busiest.count) busiest = d; });
    for (let i = days.length - 1; i >= 0; i--) { if (days[i].count > 0) cur++; else if (i !== days.length - 1) break; }
    const activeDays = days.filter(d => d.count > 0).length;
    // pad so the first column starts on Sunday
    const first = new Date(days[0].date + 'T00:00:00');
    const pad = first.getDay();
    const cells = [];
    for (let i = 0; i < pad; i++) cells.push('<i class="pad"></i>');
    const months = [];
    days.forEach((d, i) => {
      const dt = new Date(d.date + 'T00:00:00');
      const col = Math.floor((i + pad) / 7);
      const mKey = dt.getFullYear() * 12 + dt.getMonth();
      if (dt.getDate() <= 7 && (!months.length || months[months.length - 1].key !== mKey)) months.push({ col, key: mKey, label: dt.toLocaleString('en-GB', { month: 'short' }) });
      const label = `${d.count} contribution${d.count === 1 ? '' : 's'} on ${dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`;
      cells.push(`<i data-l="${d.level}" title="${label}" aria-label="${label}"></i>`);
    });
    const cols = Math.ceil((days.length + pad) / 7);
    const fmt = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    host.innerHTML = `
      <div class="hm-stats">
        <div><b data-count="${total}">0</b><span>contributions in the last year</span></div>
        <div><b data-count="${activeDays}">0</b><span>active days</span></div>
        <div><b data-count="${best}">0</b><span>longest streak, days</span></div>
        <div><b data-count="${cur}">0</b><span>current streak, days</span></div>
      </div>
      <div class="hm-scroll">
        <div class="hm" style="--cols:${cols}">
          <div class="hm-months">${months.map(m => `<span style="grid-column:${m.col + 1}">${m.label}</span>`).join('')}</div>
          <div class="hm-days" aria-hidden="true"><span>Mon</span><span>Wed</span><span>Fri</span></div>
          <div class="hm-grid" role="img" aria-label="${total} contributions in the last year">${cells.join('')}</div>
        </div>
      </div>
      <div class="hm-foot">
        <span>Busiest day: ${busiest.count} on ${fmt(busiest.date)}</span>
        <span class="hm-legend">Less <i data-l="0"></i><i data-l="1"></i><i data-l="2"></i><i data-l="3"></i><i data-l="4"></i> More</span>
      </div>`;
    $$('#heatmap [data-count]').forEach(el => io.observe(el));
  }

  /* ---- project detail dialog (projects page, ?p=slug deep links) ---- */
  function projectDialog() {
    const dlg = $('#project-dialog');
    if (!dlg) return;
    const I = window.ICONS;
    const openSlug = (slug, push) => {
      const p = window.PROJECTS.find(x => x.slug === slug);
      if (!p) return;
      const idx = window.PROJECTS.indexOf(p);
      const prev = window.PROJECTS[(idx - 1 + window.PROJECTS.length) % window.PROJECTS.length];
      const next = window.PROJECTS[(idx + 1) % window.PROJECTS.length];
      const live = p.page ? `<a class="btn btn-ghost" href="${p.page}">${I.arrow} Case page</a>` : (p.live ? `<a class="btn btn-ghost" href="${p.live}" target="_blank" rel="noopener">${I.external} ${p.liveLabel || 'Live'}</a>` : '');
      dlg.innerHTML = `
        <article class="pd">
          <button type="button" class="pd-close" aria-label="Close" data-close>${I.close}</button>
          <div class="pd-cover"><img src="assets/covers/${p.slug}.svg" alt="" width="640" height="400"></div>
          <div class="pd-body">
            <div class="pd-meta"><span class="chip">${p.category}</span><span class="dim">${p.year}</span></div>
            <h2 class="display t-lg">${p.name}</h2>
            <p class="pd-tagline">${p.tagline}</p>
            <p class="muted">${p.summary}</p>
            <div class="chips">${p.stack.map(s => `<span class="chip">${s}</span>`).join('')}</div>
            <div class="pd-actions">
              <a class="btn btn-primary" href="${p.repo}" target="_blank" rel="noopener">${I.code} View code</a>
              ${live}
              <button type="button" class="btn btn-ghost" data-copy>${I.external} Copy link</button>
            </div>
            <div class="pd-nav">
              <button type="button" data-go="${prev.slug}">${I.up} ${prev.name}</button>
              <button type="button" data-go="${next.slug}">${next.name} ${I.up}</button>
            </div>
          </div>
        </article>`;
      if (!dlg.open) dlg.showModal();
      const url = new URL(location.href); url.searchParams.set('p', slug);
      if (push) history.replaceState(null, '', url);
    };
    const closeDlg = () => { dlg.close(); };
    dlg.addEventListener('close', () => { const url = new URL(location.href); url.searchParams.delete('p'); history.replaceState(null, '', url); });
    dlg.addEventListener('click', async (e) => {
      if (e.target === dlg) return closeDlg();
      if (e.target.closest('[data-close]')) return closeDlg();
      const go = e.target.closest('[data-go]'); if (go) return openSlug(go.dataset.go, true);
      const cp = e.target.closest('[data-copy]');
      if (cp) {
        try { await navigator.clipboard.writeText(location.href); cp.lastChild.textContent = ' Link copied'; } catch (err) { cp.lastChild.textContent = ' ' + location.href; }
      }
    });
    dlg.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') $('.pd-nav [data-go]:last-child', dlg).click(); if (e.key === 'ArrowLeft') $('.pd-nav [data-go]:first-child', dlg).click(); });
    document.addEventListener('click', (e) => { const b = e.target.closest('.project-card .details'); if (b) openSlug(b.dataset.project, true); });
    const initial = new URLSearchParams(location.search).get('p');
    if (initial) openSlug(initial, false);
  }

  /* ---- now page ---- */
  function renderNow() {
    const host = $('#now-lists');
    if (!host) return;
    const N = window.NOW;
    const block = (title, list, accent) => `
      <section class="tile now-block reveal" style="--accent:${accent}">
        <h2 class="t-md">${title}</h2>
        <ol>${list.map(x => `<li><b>${x.t}</b><p>${x.d}</p></li>`).join('')}</ol>
      </section>`;
    host.innerHTML = block('Building', N.building, '#ff4f5e') + block('Learning', N.learning, '#d4ff32') + block('Looking for', N.looking, '#7cc4ff');
    const uses = $('#uses');
    if (uses) uses.innerHTML = N.uses.map(u => `<div class="use-row"><span class="k">${u.k}</span><div class="chips">${u.v.map(v => `<span class="chip">${v}</span>`).join('')}</div></div>`).join('');
    $$('.now-updated').forEach(el => { el.textContent = new Date(N.updated + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); el.setAttribute('datetime', N.updated); });
  }

  /* ---- resume page ---- */
  function renderResume() {
    const host = $('#resume');
    if (!host) return;
    const S = window.SITE, T = window.TIMELINE, K = window.SKILLS, P = window.PROJECTS;
    const short = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
    const work = T.filter(t => t.kind === 'work'), edu = T.filter(t => t.kind === 'education'), awards = T.filter(t => t.kind === 'award');
    const picks = P.filter(p => p.featured).slice(0, 6);
    host.innerHTML = `
      <header class="rs-head">
        <div>
          <h1>${S.name}</h1>
          <p class="rs-role">Android and AWS engineer. B.Tech Computer Science, class of 2027.</p>
        </div>
        <ul class="rs-contact">
          <li><a href="mailto:${S.email}">${S.email}</a></li>
          <li><a href="https://atanu.tech">atanu.tech</a></li>
          <li><a href="${S.github}">${short(S.github)}</a></li>
          <li><a href="${S.linkedin}">${short(S.linkedin)}</a></li>
          <li>${S.location}</li>
        </ul>
      </header>
      <section class="rs-sec">
        <h2>Summary</h2>
        <p>Two years building native Android apps in Kotlin and Jetpack Compose and the AWS systems behind them: Lambda services, RDS PostgreSQL schemas, S3 and IAM. GATE Computer Science 2026 qualified. Sixteen shipped projects on GitHub, six with installable builds. ${S.availability}.</p>
      </section>
      <section class="rs-sec">
        <h2>Experience</h2>
        ${work.map(w => `<div class="rs-item"><div class="rs-when">${w.period}</div><div><h3>${w.role} <span>${w.org}</span></h3><p>${w.body}</p><p class="rs-tags">${w.tags.join(' · ')}</p></div></div>`).join('')}
      </section>
      <section class="rs-sec">
        <h2>Selected projects</h2>
        ${picks.map(p => `<div class="rs-item"><div class="rs-when">${p.year}</div><div><h3>${p.name} <span>${p.category}</span></h3><p>${p.summary}</p><p class="rs-tags">${p.stack.join(' · ')} · <a href="${p.repo}">${short(p.repo)}</a></p></div></div>`).join('')}
      </section>
      <div class="rs-cols">
        <section class="rs-sec">
          <h2>Education</h2>
          ${edu.map(e => `<div class="rs-item stack"><h3>${e.org}</h3><p>${e.role}</p><p class="rs-tags">${e.period}</p></div>`).join('')}
          <h2 style="margin-top:14pt">Achievements</h2>
          ${awards.map(a => `<div class="rs-item stack"><h3>${a.org}</h3><p>${a.role}, ${a.period}</p></div>`).join('')}
        </section>
        <section class="rs-sec">
          <h2>Skills</h2>
          ${K.map(g => `<div class="rs-skill"><b>${g.domain}</b><p>${g.items.map(i => i.name).join(', ')}</p></div>`).join('')}
          <div class="rs-skill"><b>Tools</b><p>${window.TOOLS.join(', ')}</p></div>
        </section>
      </div>
      <footer class="rs-foot">Generated from atanu.tech on ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}. Live version with links: atanu.tech/resume.html</footer>`;
    $$('[data-print]').forEach(b => b.addEventListener('click', () => window.print()));
    if (new URLSearchParams(location.search).get('print') === '1') setTimeout(() => window.print(), 600);
  }

  /* ---- boot ---- */
  document.addEventListener('DOMContentLoaded', () => {
    featured();
    renderTimeline();
    renderSkills();
    renderNow();
    renderResume();
    projectsPage();
    projectDialog();
    portraitScrub();
    contactForm();
    githubLive();
    heatmap();
    observe();
    timeline();
  });
})();
