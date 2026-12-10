/* "Just released" shelf: what is in RELEASES (data.js) first, then GitHub is asked for anything newer,
   so a new repo or release shows up here by itself. At most 8 calls, kept for 30 minutes. */
(function () {
  const host = document.getElementById('shelf');
  if (!host) return;
  const USER = window.SITE.handle, P = window.PROJECTS, KEEP = 24, KEY = 'gh:shelf:1';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nice = r => r.replace(/[-_]+/g, ' ').trim();
  const FILE = [[/\.apk$/i, 'Download APK'], [/\.deb$/i, 'Get for Linux'], [/\.exe$/i, 'Get for Windows'], [/\.zip$/i, 'Download']];
  const GENERIC = { Kotlin: ['phone', 'sky'], Java: ['phone', 'sky'], Python: ['folder', 'yellow'], JavaScript: ['doc', 'lime'], HTML: ['doc', 'lilac'] };
  const project = repo => P.find(p => p.repo.split('/').pop().toLowerCase() === repo.toLowerCase());
  const ago = d => {
    const n = Math.floor((Date.now() - new Date(d)) / 864e5);
    return n < 1 ? 'today' : n < 2 ? 'yesterday' : n < 14 ? `${n} days ago` : new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  function card(r) {
    const p = project(r.repo), g = GENERIC[r.lang] || ['folder', 'lilac'];
    const title = p ? p.name : nice(r.repo), text = p ? p.tagline : (r.desc || '');
    const img = p ? p.img : g[0], bg = p ? p.bg : g[1], repo = `https://github.com/${USER}/${r.repo}`;
    const file = FILE.find(f => f[0].test(r.file || ''));
    const main = r.file ? `<a class="btn btn-primary" href="${repo}/releases/download/${encodeURIComponent(r.tag)}/${encodeURIComponent(r.file)}">${file ? file[1] : 'Download'}</a>` : '';
    return `<article class="rel">
      <${p ? `button type="button" data-project="${p.slug}" aria-label="About ${esc(title)}"` : 'div'} class="pic tile-${bg}"><img src="assets/obj/${img}.webp" alt="" loading="lazy" width="400" height="400"></${p ? 'button' : 'div'}>
      <div class="txt"><div class="when">${r.tag ? `<b>${esc(r.tag)}</b>` : '<b>New</b>'}<time datetime="${esc(r.date)}">${ago(r.date)}</time></div>
        <h3>${esc(title)}</h3><p>${esc(text)}</p>
        <div class="acts">${main}<a class="btn btn-ghost" ${main ? '' : 'style="flex:1"'} href="${repo}" target="_blank" rel="noopener">Code</a></div></div></article>`;
  }
  const draw = list => {
    const seen = {};
    list.forEach(r => { const k = r.repo.toLowerCase(); if (!seen[k] || new Date(r.date) > new Date(seen[k].date) || (r.tag && !seen[k].tag)) seen[k] = { ...seen[k], ...r }; });
    const rows = Object.values(seen).sort((a, b) => new Date(b.date) - new Date(a.date));
    host.innerHTML = rows.slice(0, KEEP).map(card).join('') + `<a class="rel-all" href="repositories.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>All my repositories</a>`;
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  };
  draw(window.RELEASES);

  const get = async u => { const r = await fetch('https://api.github.com' + u, { headers: { Accept: 'application/vnd.github+json' } }); if (!r.ok) throw r.status; return r.json(); };
  (async () => {
    try { const c = JSON.parse(sessionStorage.getItem(KEY)); if (c && Date.now() - c.t < 18e5) { draw([...window.RELEASES, ...c.d]); return; } } catch (e) { /* ask again */ }
    const since = new Date(window.RELEASES_CHECKED);
    const repos = (await get(`/users/${USER}/repos?per_page=40&sort=pushed`)).filter(r => !r.fork && !r.archived && !/github\.io$/.test(r.name) && new Date(r.pushed_at) > since);
    const found = await Promise.all(repos.slice(0, 7).map(async r => {
      try {
        const l = await get(`/repos/${USER}/${r.name}/releases/latest`);
        const a = l.assets.find(x => /\.apk$/i.test(x.name)) || l.assets.find(x => /\.deb$/i.test(x.name)) || l.assets[0];
        return { repo: r.name, tag: l.tag_name, date: l.published_at, file: a && a.name, lang: r.language, desc: r.description };
      } catch (e) { return new Date(r.created_at) > since && r.description ? { repo: r.name, date: r.created_at, lang: r.language, desc: r.description } : null; }
    }));
    const d = found.filter(Boolean);
    try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d })); } catch (e) { /* fine */ }
    if (d.length) draw([...window.RELEASES, ...d]);
  })().catch(() => { /* the saved list stays */ });
})();
