/* Project detail dialog, shared by projects.html and the home page.
   Needs <dialog id="project-dialog"> in the page and window.PROJECTS from data.js.
   Opens from any [data-project="slug"] button and from ?p=slug in the URL.
   Browser Back closes it; Left/Right arrows move between projects; focus is managed. */
(function () {
  const I = {
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/></svg>'
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function init() {
    const dlg = document.getElementById('project-dialog');
    const P = window.PROJECTS;
    if (!dlg || !P) return;
    dlg.innerHTML = '<div class="pd"></div>';
    const box = dlg.firstElementChild;
    let current = null, pushed = false;

    /* ---- a skill: its logo and every public repository made with it ---- */
    const SK = window.SKILL_LOGOS || [];
    let repos = window.REPOS || [], asked = false, from = null;
    const project = (r) => P.find(p => p.repo.split('/').pop().toLowerCase() === r.repo.toLowerCase());
    const title = (r) => { const p = project(r); return p ? p.name : r.repo.replace(/[-_]+/g, ' ').trim(); };
    const month = (d) => new Date(d).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
    const listOf = (id) => repos.filter(r => r.skills.includes(id));
    const row = (r) => {
      const p = project(r), url = `https://github.com/${window.SITE.handle}/${r.repo}`;
      const inner = `${p ? `<span class="pd-thumb tile-${esc(p.bg)}"><img src="assets/obj/${esc(p.img)}.webp" alt="" width="48" height="48" loading="lazy"></span>` : `<span class="pd-thumb pd-letter" aria-hidden="true">${esc(title(r)[0].toUpperCase())}</span>`}
        <span class="pd-what"><b>${esc(title(r))}${r.tag ? ` <em>${esc(r.tag)}</em>` : ''}</b>${p || r.desc ? `<span>${esc(p ? p.tagline : r.desc)}</span>` : ''}<small>${esc([r.lang, month(r.date)].filter(Boolean).join(' · '))}</small></span>`;
      return `<li>${p ? `<button type="button" class="pd-open" data-go="${esc(p.slug)}">${inner}</button>` : `<a class="pd-open" href="${esc(url)}" target="_blank" rel="noopener">${inner}</a>`}
        <a class="pd-git" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(title(r))} on GitHub">${I.code}</a></li>`;
    };
    /* once per visit: newer repositories, by their main language */
    async function askGitHub() {
      if (asked) return; asked = true;
      try {
        const KEY = 'gh:skills:1'; let d;
        try { const c = JSON.parse(sessionStorage.getItem(KEY)); if (c && Date.now() - c.t < 18e5) d = c.d; } catch (e) { /* ask again */ }
        if (!d) {
          const res = await fetch(`https://api.github.com/users/${window.SITE.handle}/repos?per_page=100&sort=pushed`);
          if (!res.ok) return;
          d = (await res.json()).filter(r => !r.fork).map(r => ({ repo: r.name, date: r.pushed_at, created: r.created_at, lang: r.language || '', desc: r.description || '', topics: r.topics || [] }));
          try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d })); } catch (e) { /* fine */ }
        }
        const BY = { Kotlin: ['android', 'kotlin'], Java: ['android'], Python: ['python'], JavaScript: ['javascript'], TypeScript: ['javascript'], 'C++': ['cpp'], PLpgSQL: ['postgres'] };
        const known = new Set(repos.map(r => r.repo.toLowerCase())), since = new Date(window.RELEASES_CHECKED || 0);
        const fresh = d.filter(r => !known.has(r.repo.toLowerCase()) && new Date(r.created) > since).map(r => {
          const s = new Set(BY[r.lang] || []);
          SK.forEach(k => { if (r.topics.includes(k.id) || (k.id === 'linux' && /linux|gnome/i.test(r.repo))) s.add(k.id); });
          return { ...r, skills: [...s] };
        }).filter(r => r.skills.length);
        if (!fresh.length) return;
        repos = [...fresh, ...repos];
        if (dlg.open && String(current).startsWith('skill:')) renderSkill(current.slice(6));
      } catch (e) { /* the saved list stays */ }
    }
    function renderSkill(id) {
      const s = SK.find(x => x.id === id);
      if (!s) return false;
      current = from = 'skill:' + id;
      const list = listOf(id), i = SK.indexOf(s), prev = SK[(i - 1 + SK.length) % SK.length], next = SK[(i + 1) % SK.length];
      box.innerHTML = `
        <button type="button" class="pd-close" aria-label="Close" data-close>${I.close}</button>
        <div class="pd-cover tile-${esc(s.bg)}"><img src="assets/skill/${esc(s.id)}.webp" alt="" width="400" height="400"></div>
        <div class="pd-body pd-skill">
          <div class="pd-meta"><span class="pd-chip">Skill</span><span class="pd-dim">${list.length ? `${list.length} ${list.length === 1 ? 'repository' : 'repositories'}` : ''}</span></div>
          <h2 class="pd-title" id="pd-title">${esc(s.name)}</h2>
          <p class="pd-summary" id="pd-desc">${esc(s.text)}</p>
          ${s.chips ? `<div class="pd-chips">${s.chips.map(x => `<span class="pd-chip">${esc(x)}</span>`).join('')}</div>` : ''}
          ${list.length ? `<ul class="pd-list" tabindex="0" aria-label="Repositories">${list.map(row).join('')}</ul>` : `<p class="pd-summary">${esc(s.none || '')}</p>`}
          <div class="pd-nav">
            <button type="button" data-go="skill:${esc(prev.id)}" aria-label="Previous skill: ${esc(prev.name)}">${I.arrow} <span>${esc(prev.name)}</span></button>
            <button type="button" data-go="skill:${esc(next.id)}" aria-label="Next skill: ${esc(next.name)}"><span>${esc(next.name)}</span> ${I.arrow}</button>
          </div>
        </div>`;
      dlg.setAttribute('aria-labelledby', 'pd-title');
      dlg.setAttribute('aria-describedby', 'pd-desc');
      askGitHub();
      return true;
    }

    function render(slug) {
      if (String(slug).startsWith('skill:')) return renderSkill(slug.slice(6));
      const p = P.find(x => x.slug === slug);
      if (!p) return false;
      current = slug;
      const idx = P.indexOf(p);
      const prev = P[(idx - 1 + P.length) % P.length];
      const next = P[(idx + 1) % P.length];
      const live = p.page
        ? `<a class="pd-btn pd-btn-ghost" href="${esc(p.page)}">${I.arrow} Case page</a>`
        : (p.live ? `<a class="pd-btn pd-btn-primary" href="${esc(p.live)}" target="_blank" rel="noopener">${I.ext} ${esc(p.liveLabel || 'Live')}</a>` : '');
      box.innerHTML = `
        <button type="button" class="pd-close" aria-label="Close project details" data-close>${I.close}</button>
        <div class="pd-cover tile-${esc(p.bg)}"><img src="assets/obj/${esc(p.img)}.webp" alt="" width="400" height="400"></div>
        <div class="pd-body">
          ${from ? `<button type="button" class="pd-back" data-go="${esc(from)}">${I.arrow} <span>All ${esc(SK.find(x => 'skill:' + x.id === from).name)} repositories</span></button>` : ''}
          <div class="pd-meta"><span class="pd-chip">${esc(p.category)}</span><span class="pd-dim">${esc(p.year)}</span></div>
          <h2 class="pd-title" id="pd-title">${esc(p.name)}</h2>
          <p class="pd-tagline">${esc(p.tagline)}</p>
          <p class="pd-summary" id="pd-desc">${esc(p.summary)}</p>
          <div class="pd-chips">${p.stack.map(s => `<span class="pd-chip">${esc(s)}</span>`).join('')}</div>
          <div class="pd-actions">
            ${live}
            <a class="pd-btn ${p.live ? 'pd-btn-ghost' : 'pd-btn-primary'}" href="${esc(p.repo)}" target="_blank" rel="noopener">${I.code} View code</a>
            <button type="button" class="pd-btn pd-btn-ghost" data-copy>${I.link} <span>Copy link</span></button>
          </div>
          <div class="pd-nav">
            <button type="button" data-go="${esc(prev.slug)}" aria-label="Previous project: ${esc(prev.name)}">${I.arrow} <span>${esc(prev.name)}</span></button>
            <button type="button" data-go="${esc(next.slug)}" aria-label="Next project: ${esc(next.name)}"><span>${esc(next.name)}</span> ${I.arrow}</button>
          </div>
        </div>`;
      dlg.setAttribute('aria-labelledby', 'pd-title');
      dlg.setAttribute('aria-describedby', 'pd-desc');
      return true;
    }

    function urlFor(slug) { const u = new URL(location.href); if (slug) u.searchParams.set('p', slug); else u.searchParams.delete('p'); return u; }

    function open(slug, { history: mode = 'push', focus = true } = {}) {
      if (!render(slug)) return;
      if (!dlg.open) dlg.showModal();
      if (mode === 'push') { history.pushState({ pd: slug }, '', urlFor(slug)); pushed = true; }
      else if (mode === 'replace') history.replaceState({ pd: slug }, '', urlFor(slug));
      if (focus) box.querySelector('.pd-close').focus();
    }
    function close() {
      if (!dlg.open) return;
      dlg.close();
      current = from = null;
      if (pushed) { pushed = false; history.back(); } else history.replaceState(null, '', urlFor(null));
    }
    window.closeProjectDialog = close;
    window.openProjectDialog = (slug) => open(slug);

    dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    dlg.addEventListener('click', async (e) => {
      if (e.target === dlg) return close();
      if (e.target.closest('[data-close]')) return close();
      const go = e.target.closest('[data-go]'); if (go) return open(go.dataset.go, { history: 'replace' });
      const cp = e.target.closest('[data-copy]');
      if (cp) {
        const label = cp.querySelector('span');
        try { await navigator.clipboard.writeText(urlFor(current).href); label.textContent = 'Link copied'; }
        catch (err) { label.textContent = 'Copy failed'; }
        setTimeout(() => { label.textContent = 'Copy link'; }, 1600);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (!dlg.open) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); box.querySelector('.pd-nav [data-go]:last-child').click(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); box.querySelector('.pd-nav [data-go]:first-child').click(); }
    });
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-project], [data-skill]');
      if (!b) return;
      e.preventDefault();
      // the photo glides from where it was pressed into the dialog (Web Animation Kit: "card opens into a page")
      const rect = b.querySelector('img') && b.querySelector('img').getBoundingClientRect();
      open(b.dataset.skill ? 'skill:' + b.dataset.skill : b.dataset.project);
      const img = box.querySelector('.pd-cover img');
      if (!rect || !img || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const to = img.getBoundingClientRect(), k = Math.min(rect.width / to.width, rect.height / to.height);
      img.animate([
        { transform: `translate(${rect.x + rect.width / 2 - to.x - to.width / 2}px, ${rect.y + rect.height / 2 - to.y - to.height / 2}px) scale(${k})` },
        { transform: 'rotate(-6deg) scale(1.05)', offset: .75 }, { transform: 'none' }
      ], { duration: 620, easing: 'cubic-bezier(.16, 1, .3, 1)' });
    });
    window.addEventListener('popstate', (e) => {
      const slug = e.state && e.state.pd;
      if (slug) open(slug, { history: 'none' });
      else if (dlg.open) { dlg.close(); current = from = null; pushed = false; }
    });

    const initial = new URLSearchParams(location.search).get('p');
    if (initial && (P.some(x => x.slug === initial) || SK.some(x => 'skill:' + x.id === initial))) open(initial, { history: 'replace', focus: false });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
