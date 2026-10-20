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

    function render(slug) {
      const p = P.find(x => x.slug === slug);
      if (!p) return false;
      current = slug;
      const idx = P.indexOf(p);
      const prev = P[(idx - 1 + P.length) % P.length];
      const next = P[(idx + 1) % P.length];
      const live = p.page
        ? `<a class="pd-btn pd-btn-ghost" href="${esc(p.page)}">${I.arrow} Case page</a>`
        : (p.live ? `<a class="pd-btn pd-btn-ghost" href="${esc(p.live)}" target="_blank" rel="noopener">${I.ext} ${esc(p.liveLabel || 'Live')}</a>` : '');
      box.innerHTML = `
        <button type="button" class="pd-close" aria-label="Close project details" data-close>${I.close}</button>
        <div class="pd-cover"><img src="assets/covers/${esc(p.slug)}.svg" alt="" width="640" height="400"></div>
        <div class="pd-body">
          <div class="pd-meta"><span class="pd-chip">${esc(p.category)}</span><span class="pd-dim">${esc(p.year)}</span></div>
          <h2 class="pd-title" id="pd-title">${esc(p.name)}</h2>
          <p class="pd-tagline">${esc(p.tagline)}</p>
          <p class="pd-summary" id="pd-desc">${esc(p.summary)}</p>
          <div class="pd-chips">${p.stack.map(s => `<span class="pd-chip">${esc(s)}</span>`).join('')}</div>
          <div class="pd-actions">
            <a class="pd-btn pd-btn-primary" href="${esc(p.repo)}" target="_blank" rel="noopener">${I.code} View code</a>
            ${live}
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
      current = null;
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
    document.addEventListener('click', (e) => { const b = e.target.closest('[data-project]'); if (b) { e.preventDefault(); open(b.dataset.project); } });
    window.addEventListener('popstate', (e) => {
      const slug = e.state && e.state.pd;
      if (slug) open(slug, { history: 'none' });
      else if (dlg.open) { dlg.close(); current = null; pushed = false; }
    });

    const initial = new URLSearchParams(location.search).get('p');
    if (initial && P.some(x => x.slug === initial)) open(initial, { history: 'replace', focus: false });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
