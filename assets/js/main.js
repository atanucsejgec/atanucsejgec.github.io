/* Page behaviour: reveals, counters, spotlight, magnetic buttons, timeline fill,
   filters, GitHub live data, heatmap and project dialog (shared modules), now, resume, contact form. */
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
  function observe() { $$('.reveal, .reveal-stagger, [data-count], .skill-groups, .lang-bars').forEach(el => { if (!el.classList.contains('is-inview')) io.observe(el); }); }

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

  /* ---- timeline progress fill ---- */
  function timeline() {
    const tl = $('.timeline');
    if (!tl || tl.dataset.bound) return;
    tl.dataset.bound = '1';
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
    const btn = initial && $$('button', filters).find(b => b.dataset.cat === initial);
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
      if (!form.reportValidity()) return;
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


  /* ---- GitHub contribution heatmap (shared module in heatmap.js) ---- */
  async function heatmap() {
    const host = $('#heatmap');
    if (!host || !window.renderHeatmap) return;
    const ok = await window.renderHeatmap(host, window.SITE.handle);
    if (ok) $$('#heatmap [data-count]').forEach(el => io.observe(el));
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
    const picks = P.filter(p => p.featured).slice(0, 4);
    const builds = P.filter(p => /apk/i.test(p.liveLabel || '')).length;
    const words = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
    const w = (n) => words[n] || String(n);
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
        <p>Two years building native Android apps in Kotlin and Jetpack Compose and the AWS systems behind them: Lambda services, RDS PostgreSQL schemas, S3 and IAM. GATE Computer Science 2026 qualified. ${w(P.length).replace(/^./, c => c.toUpperCase())} shipped projects on GitHub, ${w(builds)} with installable Android builds. ${S.availability}.</p>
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
    if (new URLSearchParams(location.search).get('print') === '1') (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(() => window.print(), 150));
  }

  /* ---- boot ---- */
  document.addEventListener('DOMContentLoaded', () => {
    [renderTimeline, renderSkills, renderNow, renderResume, projectsPage, contactForm, githubLive, heatmap, observe, timeline]
      .forEach(fn => { try { fn(); } catch (e) { console.error(fn.name + ' failed', e); } });
  });
})();
