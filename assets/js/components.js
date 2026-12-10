/* Light-DOM web components so the global stylesheet applies.
   <site-header current="home">, <site-footer>, <project-card slug="...">,
   <cta-band>, <tech-marquee> */
(function () {
  const S = window.SITE;

  const ICONS = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.75a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28z"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.19-.08-.05-.19-.02-.27 0-.12.03-1.99 1.27-5.62 3.72-.53.36-1.01.54-1.44.53-.47-.01-1.38-.27-2.06-.49-.83-.27-1.49-.42-1.43-.88.03-.24.37-.49 1.02-.75 3.99-1.74 6.66-2.88 7.99-3.44 3.8-1.58 4.59-1.86 5.11-1.87.11 0 .37.03.54.17.14.12.18.28.2.45-.02.07-.02.13-.04.22z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>'
  };
  window.ICONS = ICONS;

  const brandMark = '<svg class="mark" viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect width="64" height="64" rx="15" fill="#0c1222"/><rect x="12" y="12" width="26" height="26" rx="6" stroke="#ff4757" stroke-width="4"/><rect x="26" y="26" width="26" height="26" rx="6" stroke="#fff" stroke-width="4"/><circle cx="25" cy="25" r="4" fill="#ff4757"/><circle cx="39" cy="39" r="4" fill="#d4ff32"/></svg>';

  function escapeHtml(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  class SiteHeader extends HTMLElement {
    connectedCallback() {
      const current = this.getAttribute('current') || '';
      const link = n => `<a href="${n.href}"${n.key === current ? ' aria-current="page"' : ''}>${n.label}</a>`;
      const links = S.nav.map(link).join('');
      this.innerHTML = `
        <div class="progress" aria-hidden="true"><i></i></div>
        <header class="site-header">
          <div class="wrap">
            <a class="brand" href="index.html" aria-label="Atanu Biswas, home">${brandMark}<span>Atanu Biswas</span></a>
            <nav class="nav" aria-label="Primary">${S.nav.filter(n => n.main).map(link).join('')}</nav>
            <div class="header-tools">
              <button class="kbd-btn header-search" type="button" data-palette-open aria-label="Search pages, projects and actions">${ICONS.search}<span>Search</span><kbd>⌘K</kbd></button>
              <button class="theme-btn" type="button" data-theme-toggle aria-label="Switch theme"><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg></button>
              <a class="btn btn-primary btn-sm header-cta" href="contact.html">Contact</a>
              <button class="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="drawer">${ICONS.menu}</button>
            </div>
          </div>
        </header>
        <nav class="drawer" id="drawer" aria-label="Mobile">${links}<button type="button" class="drawer-search" data-palette-open>${ICONS.search} Search the site</button></nav>
        <nav class="tabs" aria-label="Main pages">${[['index.html', 'Home', 'home', '<path d="M3 11 12 4l9 7v8a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'], ['projects.html', 'Work', 'projects', '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>'], ['repositories.html', 'GitHub', 'repositories', '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>'], ['about.html', 'About', 'about', '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>'], ['contact.html', 'Contact', 'contact', '<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4V6"/>']].map(t => `<a href="${t[0]}"${t[2] === current ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t[3]}</svg>${t[1]}</a>`).join('')}</nav>`;

      const header = this.querySelector('.site-header');
      const btn = this.querySelector('.menu-btn');
      const drawer = this.querySelector('.drawer');
      const bar = this.querySelector('.progress i');
      const onScroll = () => {
        const y = window.scrollY;
        header.classList.toggle('is-scrolled', y > 24);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.setProperty('--p', max > 0 ? Math.min(1, y / max) : 0);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      const setDrawer = (open) => {
        drawer.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', String(open));
        btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        btn.innerHTML = open ? ICONS.close : ICONS.menu;
        if (open) header.classList.add('is-scrolled');
      };
      btn.addEventListener('click', () => setDrawer(!drawer.classList.contains('is-open')));
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer.classList.contains('is-open')) { setDrawer(false); btn.focus(); } });
    }
  }

  class SiteFooter extends HTMLElement {
    connectedCallback() {
      const year = new Date().getFullYear();
      this.innerHTML = `
        <footer class="site-footer">
          <div class="wrap">
            <div class="footer-grid">
              <div>
                <p class="footer-big display"><a href="contact.html">Say hello.</a></p>
                <p class="muted measure">Android apps, the AWS systems behind them, and the algorithms inside. Open to internships, freelance builds and full-time roles from 2027.</p>
              </div>
              <div>
                <h4>Pages</h4>
                <ul>${S.nav.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}</ul>
              </div>
              <div>
                <h4>Elsewhere</h4>
                <ul>
                  <li><a href="${S.github}" target="_blank" rel="noopener">GitHub</a></li>
                  <li><a href="${S.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li>
                  <li><a href="${S.telegram}" target="_blank" rel="noopener">Telegram</a></li>
                </ul>
              </div>
              <div>
                <h4>Tools I made</h4>
                <ul>
                  <li><a href="${S.organizer}" target="_blank" rel="noopener">Repository Organizer</a></li>
                  <li><a href="https://atanucsejgec.github.io/Markdown_to_Printable/" target="_blank" rel="noopener">Markdown to Printable</a></li>
                  <li><a href="https://atanu.tech/Aux-Mic-Enhancer/" target="_blank" rel="noopener">Mic Test</a></li>
                  <li><a href="https://atanucsejgec.github.io/Telegram.com/" target="_blank" rel="noopener">Telegram Drive</a></li>
                  <li><a href="https://atanucsejgec.github.io/Files-Text-Exporter-kt-and-xml-/" target="_blank" rel="noopener">Files Text Exporter</a></li>
                </ul>
              </div>
            </div>
            <div class="footer-note">
              <span>© ${year} Atanu Biswas. ${S.location}.</span>
              <span class="footer-live"><i></i>${S.availability}. <time class="local-time" data-tz="${S.timezone}">--:--</time> in Kolkata.</span>
              <span>Hand-built with HTML, CSS and JavaScript. No framework, no tracker. Android robot by Google, <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>, modified. <button type="button" class="link-btn" data-palette-open>Press <kbd>⌘K</kbd> to search</button></span>
            </div>
          </div>
        </footer>
        <button class="to-top" aria-label="Back to top">${ICONS.up}</button>`;
      const top = this.querySelector('.to-top');
      window.addEventListener('scroll', () => top.classList.toggle('is-shown', window.scrollY > window.innerHeight), { passive: true });
      top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      const tick = () => document.querySelectorAll('.local-time').forEach(clock => { try { clock.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: clock.dataset.tz || 'Asia/Kolkata' }).format(new Date()); } catch (e) { clock.textContent = ''; } });
      tick(); setInterval(tick, 30000);
    }
  }

  class ProjectCard extends HTMLElement {
    connectedCallback() {
      const slug = this.getAttribute('slug');
      const p = window.PROJECTS.find(x => x.slug === slug);
      if (!p) { this.remove(); return; }
      this.dataset.category = p.category;
      this.innerHTML = `<button type="button" class="pc tile-${p.bg}" data-project="${p.slug}"><div class="pc-pic"><img src="assets/obj/${p.img}.webp" alt="" loading="lazy" width="400" height="400" data-obj></div><b>${escapeHtml(p.name)}</b><span>${escapeHtml(p.tagline)}</span></button>`;
    }
  }

  class CtaBand extends HTMLElement {
    connectedCallback() {
      const title = this.getAttribute('title') || 'Have something to build?';
      const text = this.getAttribute('text') || 'I take on Android apps, AWS backends and the odd browser tool. Tell me what you need and when.';
      this.innerHTML = `
        <section class="section-tight"><div class="wrap">
          <div class="cta-band reveal">
            <div><h2 class="display">${escapeHtml(title)}</h2><p>${escapeHtml(text)}</p></div>
            <div class="btns">
              <a class="btn btn-primary" href="contact.html">Start a conversation ${ICONS.arrow}</a>
              <a class="btn btn-ghost" href="${S.telegram}" target="_blank" rel="noopener">Telegram</a>
            </div>
          </div>
        </div></section>`;
    }
  }

  class TechMarquee extends HTMLElement {
    connectedCallback() {
      const items = (this.getAttribute('items') || window.TOOLS.join(',')).split(',').map(s => s.trim()).filter(Boolean);
      const row = items.map(i => `<span>${escapeHtml(i)}</span>`).join('');
      this.innerHTML = `<div class="marquee ${this.hasAttribute('reverse') ? 'reverse' : ''}" aria-hidden="true"><div class="marquee-track">${row}${row}</div></div>`;
    }
  }

  customElements.define('site-header', SiteHeader);
  customElements.define('site-footer', SiteFooter);
  customElements.define('project-card', ProjectCard);
  customElements.define('cta-band', CtaBand);
  customElements.define('tech-marquee', TechMarquee);
})();
