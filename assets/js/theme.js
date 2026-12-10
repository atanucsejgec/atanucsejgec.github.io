/* Light and dark theme. Loaded first in <head>, so the page never flashes the wrong colours.
   First visit: the theme of the device. After pressing the sun/moon button: that choice, saved in this browser. */
(function () {
  const root = document.documentElement, device = matchMedia('(prefers-color-scheme: dark)');
  const read = () => { try { return localStorage.getItem('theme'); } catch (e) { return null; } };
  const isDark = () => root.dataset.theme === 'dark';

  function label() {
    document.querySelectorAll('[data-theme-toggle]').forEach(b => b.setAttribute('aria-label', isDark() ? 'Switch to light theme' : 'Switch to dark theme'));
  }
  function set(theme) {
    root.dataset.theme = theme;
    const bar = document.querySelector('meta[name="theme-color"]');
    if (bar) bar.content = theme === 'dark' ? '#0b1122' : '#f1f3f7';
    label();
  }
  set(read() || (device.matches ? 'dark' : 'light'));
  device.addEventListener('change', () => { if (!read()) set(device.matches ? 'dark' : 'light'); });
  addEventListener('storage', e => { if (e.key === 'theme' && e.newValue) set(e.newValue); });   // other open tabs follow
  document.addEventListener('DOMContentLoaded', label);

  /* the new theme opens as a circle from the button */
  window.toggleTheme = function (from) {
    const next = isDark() ? 'light' : 'dark';
    const go = () => { set(next); try { localStorage.setItem('theme', next); } catch (e) { /* private window: works until it closes */ } };
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return go();
    const r = from && from.getBoundingClientRect(), x = r && r.width ? r.left + r.width / 2 : innerWidth / 2, y = r && r.width ? r.top + r.height / 2 : 0;
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add('theming');
    const t = document.startViewTransition(go);
    t.ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 650, easing: 'cubic-bezier(.4, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
    t.finished.finally(() => root.classList.remove('theming'));
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-theme-toggle]'); if (b) window.toggleTheme(b); });
})();
