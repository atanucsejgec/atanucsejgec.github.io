/* Home page extras that read from data.js: the Now snapshot card and the
   contribution heatmap inside the repository spotlight. The project dialog
   and command palette initialise themselves. Nothing here touches the canvas. */
(function () {
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const arrow = '<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';

  function nowSnapshot() {
    const host = document.getElementById('now-snap');
    const N = window.NOW;
    if (!host || !N) return;
    const row = (k, item, accent) => `<li style="--accent:${accent}"><span class="now-snap-k">${k}</span><span class="now-snap-v"><b>${esc(item.t)}</b> ${esc(item.d)}</span></li>`;
    const updated = new Date(N.updated + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    host.innerHTML = `
      <div class="now-snap-head">
        <h3 class="now-snap-title">Right now</h3>
        <span class="now-snap-updated">Updated <time datetime="${esc(N.updated)}">${updated}</time></span>
      </div>
      <ul class="now-snap-list">
        ${row('Building', N.building[0], '#ff4757')}
        ${row('Learning', N.learning[0], '#d4ff32')}
        ${row('Looking for', N.looking[0], '#7cc4ff')}
      </ul>
      <a href="now.html" class="btn-ghost next-link">The full Now page ${arrow}</a>`;
  }

  function heat() {
    const host = document.getElementById('heatmap');
    if (host && window.renderHeatmap && window.SITE) window.renderHeatmap(host, window.SITE.handle);
  }

  const boot = () => { nowSnapshot(); heat(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
