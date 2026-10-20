/* Command palette for atanu.tech.
   Open with Ctrl/Cmd + K, "/" (when not typing), or any [data-palette-open] button.
   Pages, projects and quick actions come from data.js. Shortcuts: g then a letter. */
(function () {
  const S = window.SITE, P = window.PROJECTS || [];
  if (!S) return;
  const onHome = /(^|\/)(index\.html)?$/.test(location.pathname);

  const ICON = {
    page: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h8l6 6v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M14 3v6h6"/></svg>',
    project: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg>'
  };

  const KEYS = { home: 'h', about: 'a', skills: 's', experience: 'e', projects: 'p', repositories: 'r', now: 'n', resume: 'v', contact: 'c' };
  const pages = S.nav.map(n => ({ group: 'Pages', icon: ICON.page, label: n.label, hint: n.href, key: KEYS[n.key] ? 'g ' + KEYS[n.key] : '', run: () => go(n.href), words: n.label + ' ' + n.key }));
  if (onHome) {
    ['about', 'skills', 'experience', 'projects', 'explore', 'contact'].forEach(id => {
      pages.push({ group: 'This page', icon: ICON.page, label: 'Scroll to ' + id[0].toUpperCase() + id.slice(1), hint: '#' + id, run: () => { close(); location.hash = '#' + id; }, words: id });
    });
  }
  const projects = P.map(p => ({ group: 'Projects', icon: ICON.project, label: p.name, hint: p.tagline, run: () => go(p.page || p.repo, !p.page), words: [p.name, p.tagline, p.category, ...(p.stack || [])].join(' ') }));
  const actions = [
    { group: 'Actions', icon: ICON.copy, label: 'Copy email address', hint: S.email, run: copyEmail, words: 'copy email address mail' },
    { group: 'Actions', icon: ICON.mail, label: 'Write an email', hint: 'opens your mail app', run: () => go('mailto:' + S.email), words: 'email write mail contact' },
    { group: 'Actions', icon: ICON.print, label: 'Print or save resume as PDF', hint: 'resume.html', run: () => go('resume.html?print=1'), words: 'resume cv pdf print download' },
    { group: 'Actions', icon: ICON.link, label: 'GitHub profile', hint: '@' + S.handle, run: () => go(S.github, true), words: 'github profile code repos' },
    { group: 'Actions', icon: ICON.link, label: 'LinkedIn', hint: 'in/' + S.handle, run: () => go(S.linkedin, true), words: 'linkedin hire role' },
    { group: 'Actions', icon: ICON.link, label: 'Telegram', hint: '@Atanucse', run: () => go(S.telegram, true), words: 'telegram chat message' },
    { group: 'Actions', icon: ICON.link, label: 'Repository Organizer (live app)', hint: S.organizer, run: () => go(S.organizer, true), words: 'organizer github tool app' }
  ];
  const ALL = [...pages, ...actions, ...projects];

  /* ---- DOM ---- */
  const root = document.createElement('div');
  root.className = 'cp';
  root.hidden = true;
  root.innerHTML = `
    <div class="cp-backdrop" data-cp-close></div>
    <div class="cp-panel" role="dialog" aria-modal="true" aria-label="Site search and commands">
      <div class="cp-head">${ICON.search}<input class="cp-input" type="text" placeholder="Search pages, projects, actions" autocomplete="off" spellcheck="false" aria-label="Search" aria-controls="cp-list" aria-expanded="true" role="combobox"><kbd class="cp-esc">esc</kbd></div>
      <div class="cp-list" id="cp-list" role="listbox"></div>
      <div class="cp-foot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span><span><kbd>g</kbd> then a letter jumps to a page</span><span class="cp-status" role="status" aria-live="polite"></span></div>
    </div>`;
  document.body.appendChild(root);
  const input = root.querySelector('.cp-input');
  const list = root.querySelector('.cp-list');
  const status = root.querySelector('.cp-status');
  let items = [], active = 0, lastFocus = null;

  function go(href, blank) {
    close();
    if (blank) window.open(href, '_blank', 'noopener'); else location.href = href;
  }
  async function copyEmail() {
    try { await navigator.clipboard.writeText(S.email); status.textContent = 'Email copied'; }
    catch (e) { status.textContent = S.email; }
    setTimeout(() => { status.textContent = ''; }, 1800);
  }

  function score(item, q) {
    if (!q) return 1;
    const hay = (item.label + ' ' + item.words).toLowerCase();
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    let s = 0;
    for (const t of terms) {
      if (item.label.toLowerCase().startsWith(t)) s += 3;
      else if (item.label.toLowerCase().includes(t)) s += 2;
      else if (hay.includes(t)) s += 1;
      else return 0;
    }
    return s;
  }
  function render() {
    const q = input.value.trim();
    items = ALL.map(i => ({ i, s: score(i, q) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s).map(x => x.i);
    if (!q) items = ALL; // keep grouped order when idle
    active = 0;
    if (!items.length) { list.innerHTML = `<div class="cp-empty">Nothing matches "${esc(q)}". Try a project name, a page or "email".</div>`; return; }
    let html = '', group = '';
    items.forEach((it, idx) => {
      if (it.group !== group) { group = it.group; html += `<div class="cp-group">${group}</div>`; }
      html += `<button type="button" class="cp-item" role="option" id="cp-opt-${idx}" data-i="${idx}" aria-selected="${idx === 0}" tabindex="-1">${it.icon}<span class="cp-label">${esc(it.label)}</span><span class="cp-hint">${esc(it.hint || '')}</span>${it.key ? `<kbd class="cp-key">${it.key}</kbd>` : ''}</button>`;
    });
    list.innerHTML = html;
    input.setAttribute('aria-activedescendant', 'cp-opt-0');
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function setActive(n) {
    const els = list.querySelectorAll('.cp-item');
    if (!els.length) return;
    active = (n + els.length) % els.length;
    els.forEach((el, i) => el.setAttribute('aria-selected', String(i === active)));
    input.setAttribute('aria-activedescendant', els[active].id);
    els[active].scrollIntoView({ block: 'nearest' });
  }
  function open() {
    if (!root.hidden) return;
    if (window.closeProjectDialog) window.closeProjectDialog();
    document.querySelectorAll('dialog[open]').forEach(d => d.close());
    lastFocus = document.activeElement;
    root.hidden = false;
    document.documentElement.classList.add('cp-open');
    input.value = ''; render();
    requestAnimationFrame(() => input.focus());
  }
  function close() {
    if (root.hidden) return;
    root.hidden = true;
    document.documentElement.classList.remove('cp-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  window.openCommandPalette = open;
  // Label the trigger with the key the visitor actually has
  if (!/Mac|iPhone|iPad/.test(navigator.platform || '')) document.querySelectorAll('[data-palette-open] kbd').forEach(k => { if (k.textContent.trim() === '⌘K') k.textContent = 'Ctrl K'; });

  input.addEventListener('input', render);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); const it = items[active]; if (it) it.run(); }
    else if (e.key === 'Tab') { e.preventDefault(); setActive(active + (e.shiftKey ? -1 : 1)); }
  });
  list.addEventListener('click', (e) => { const b = e.target.closest('.cp-item'); if (b) items[+b.dataset.i].run(); });
  list.addEventListener('pointermove', (e) => { const b = e.target.closest('.cp-item'); if (b && +b.dataset.i !== active) setActive(+b.dataset.i); });
  root.addEventListener('click', (e) => { if (e.target.hasAttribute('data-cp-close')) close(); });
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-palette-open]'); if (b) { e.preventDefault(); open(); } });

  /* ---- global keys ---- */
  const typing = (el) => el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
  let pendingG = 0;
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); root.hidden ? open() : close(); return; }
    if (e.key === 'Escape' && !root.hidden) { e.preventDefault(); close(); return; }
    if (typing(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === '/' && root.hidden) { e.preventDefault(); open(); return; }
    if (!root.hidden) return;
    if (e.key === 'g') { pendingG = Date.now(); return; }
    if (pendingG && Date.now() - pendingG < 1200) {
      const k = Object.keys(KEYS).find(key => KEYS[key] === e.key);
      const n = k && S.nav.find(x => x.key === k);
      if (n) { pendingG = 0; location.href = n.href; }
    }
  });
})();
