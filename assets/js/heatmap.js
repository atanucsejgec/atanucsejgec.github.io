/* GitHub contribution heatmap, shared by the home page and repositories.html.
   window.renderHeatmap(hostOrSelector, user) -> Promise<boolean>
   Data: github-contributions-api.jogruber.de (public), cached one hour in sessionStorage.
   Every value from the API is validated before it reaches innerHTML. */
(function () {
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

  function clean(raw) {
    const list = Array.isArray(raw && raw.contributions) ? raw.contributions : [];
    return list
      .filter(d => d && DATE_RE.test(String(d.date)))
      .map(d => ({ date: String(d.date), count: Math.max(0, Number(d.count) || 0), level: Math.max(0, Math.min(4, parseInt(d.level, 10) || 0)) }))
      .sort((a, b) => a.date < b.date ? -1 : 1);
  }

  async function load(user) {
    const key = 'gh:contrib:' + user;
    try {
      const cached = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (cached && Date.now() - cached.t < 60 * 60 * 1000 && Array.isArray(cached.d)) return cached.d;
    } catch (e) { /* ignore */ }
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(user)}?y=last`);
    if (!res.ok) throw new Error(String(res.status));
    const days = clean(await res.json());
    if (!days.length) throw new Error('empty');
    try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d: days })); } catch (e) { /* ignore */ }
    return days;
  }

  window.renderHeatmap = async function (hostOrSelector, user) {
    const host = typeof hostOrSelector === 'string' ? document.querySelector(hostOrSelector) : hostOrSelector;
    if (!host) return false;
    let days;
    try { days = await load(user); }
    catch (e) {
      host.innerHTML = `<p class="hm-error">The contribution graph could not be loaded right now. It is on <a href="https://github.com/${encodeURIComponent(user)}" target="_blank" rel="noopener">my GitHub profile</a>.</p>`;
      return false;
    }
    let total = 0, cur = 0, best = 0, run = 0, busiest = days[0];
    days.forEach(d => { total += d.count; if (d.count > 0) { run++; best = Math.max(best, run); } else run = 0; if (d.count > busiest.count) busiest = d; });
    for (let i = days.length - 1; i >= 0; i--) { if (days[i].count > 0) cur++; else if (i !== days.length - 1) break; }
    const activeDays = days.filter(d => d.count > 0).length;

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
      cells.push(`<i data-l="${d.level}" title="${esc(label)}"></i>`);
    });
    const cols = Math.ceil((days.length + pad) / 7);
    const fmt = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    const stat = (n, label) => `<div><b data-count="${n}">${n}</b><span>${label}</span></div>`;
    host.innerHTML = `
      <div class="hm-stats">
        ${stat(total, 'contributions in the last year')}
        ${stat(activeDays, 'active days')}
        ${stat(best, 'longest streak, days')}
        ${stat(cur, 'current streak, days')}
      </div>
      <div class="hm-scroll">
        <div class="hm" style="--cols:${cols}">
          <div class="hm-months">${months.map(m => `<span style="grid-column:${m.col + 1}">${m.label}</span>`).join('')}</div>
          <div class="hm-days" aria-hidden="true"><span>Mon</span><span>Wed</span><span>Fri</span></div>
          <div class="hm-grid" role="img" aria-label="${total} contributions in the last year, ${activeDays} active days">${cells.join('')}</div>
        </div>
      </div>
      <div class="hm-foot">
        <span>Busiest day: ${busiest.count} on ${fmt(busiest.date)}</span>
        <span class="hm-legend">Less <i data-l="0"></i><i data-l="1"></i><i data-l="2"></i><i data-l="3"></i><i data-l="4"></i> More</span>
      </div>`;
    return true;
  };
})();
