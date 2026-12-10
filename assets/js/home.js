/* Home page. Animations follow the Web Animation Kit: parallax layers (travel), scroll story
   (tech product), drag (learning). Without JavaScript or with "reduce motion" everything is simply there. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const P = window.PROJECTS;

  // ---- numbers you can change ----
  const MOUSE_PX = 26;             // how far the closest object drifts with the mouse
  const SHELF_SPEED = 2.6;         // just released: how fast the row moves (1 = as fast as you scroll)
  const STORY_LENGTH = '+=320%';   // how much scrolling the four apps take
  // --------------------------------

  /* work tiles */
  const HOME = ['photo-sorter', 'whatsapp-locker', 'study-focus-lock', 'split-7z', 'force-sleep', 'bill-printer', 'yt-downloader', 'window-manager', 'pdf-to-voice', 'telegram-drive', 'screen-lens', 'railfare', 'netpulse', 'animation-toolkit'];
  $('#work-home').innerHTML = HOME.slice(0, 14).map(s => `<project-card slug="${s}"></project-card>`).join('');
  $$('[data-total]').forEach(el => { el.textContent = P.length; });

  /* skills keyboard: press a key, see what was made with it */
  const KEYS = [
    ['Kotlin', /kotlin/i], ['Compose', /compose/i], ['Python', /python/i], ['JavaScript', /javascript/i],
    ['AWS', null, 'Lambda, RDS, S3 and IAM, at Crontel Technologies.'],
    ['Postgres', null, 'Schema design on Amazon RDS at Crontel Technologies.'],
    ['C++', null, 'Data structures and algorithms. The habit behind a GATE CS 2026 score of 278.'],
    ['Linux', /linux|gnome/i], ['Firebase', /firebase|supabase/i], ['ML Kit', /ml kit|opencv|ocr/i], ['Rust', /rust/i], ['Web', /javascript|html|css/i]
  ];
  const keys = $('#keys'), out = $('#key-out');
  keys.innerHTML = KEYS.map((k, i) => `<button type="button" class="key" aria-pressed="false" data-i="${i}">${k[0]}</button>`).join('');
  const press = (i) => {
    $$('.key', keys).forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
    const [name, re, text] = KEYS[i];
    const made = re ? P.filter(p => p.stack.some(s => re.test(s))) : [];
    out.innerHTML = `<b>${name}</b>` + (text ? `<p>${text}</p>` : '') +
      (made.length ? `<div class="made">${made.slice(0, 5).map(p => `<button type="button" data-project="${p.slug}"><img src="assets/obj/${p.img}.webp" alt="" width="32" height="32">${p.name}</button>`).join('')}</div>` : '');
  };
  keys.addEventListener('click', e => { const b = e.target.closest('.key'); if (b) press(+b.dataset.i); });
  press(0);
  /* shelf arrows */
  const shelf = $('#shelf');
  $$('.shelf-nav button').forEach((b, i) => b.addEventListener('click', () => { const d = (i ? 1 : -1) * 350; (document.querySelector('.pin-shelf') ? window : shelf).scrollBy({ [document.querySelector('.pin-shelf') ? 'top' : 'left']: document.querySelector('.pin-shelf') ? d / SHELF_SPEED : d, behavior: calm ? 'auto' : 'smooth' }); }));

  if (!window.gsap || calm) return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  /* hero: letters rise, the portrait steps up, objects pop in (transforms only, so nothing stays hidden) */
  const name = $('.h-name [aria-hidden]');
  name.innerHTML = [...name.textContent].map(c => `<i>${c}</i>`).join('');
  const objs = $$('.h-obj'), me = $('.h-me');
  gsap.from('.h-name i', { yPercent: 70, rotation: 8, duration: .9, stagger: .06, ease: 'back.out(1.6)' });
  gsap.from(me, { y: 120, duration: 1.1, ease: 'power3.out' });
  gsap.from($$('.h-obj img'), { scale: 0, duration: .8, delay: .35, stagger: .07, ease: 'back.out(1.8)', clearProps: 'scale,transform' });

  /* parallax on scroll */
  const hero = { trigger: '.h-hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.h-name', { yPercent: 35, ease: 'none', scrollTrigger: hero });
  objs.forEach(o => gsap.to(o, { yPercent: -110 * +o.dataset.d, ease: 'none', scrollTrigger: { ...hero } }));

  /* mouse drift + drag an object, let go and it springs home */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const drift = objs.map(o => { const im = o.firstElementChild; return { d: +o.dataset.d, x: gsap.quickTo(im, 'x', { duration: .9, ease: 'power3' }), y: gsap.quickTo(im, 'y', { duration: .9, ease: 'power3' }) }; });
    const mx = gsap.quickTo(me, 'x', { duration: 1.2, ease: 'power3' });
    $('.h-hero').addEventListener('pointermove', e => {
      const px = e.clientX / innerWidth - .5, py = e.clientY / innerHeight - .5;
      drift.forEach(q => { q.x(-px * MOUSE_PX * 2 * q.d); q.y(-py * MOUSE_PX * 2 * q.d); });
      mx(px * 10);
    });
    objs.forEach(o => {
      let sx, sy, moved;
      o.addEventListener('dragstart', e => e.preventDefault());
      o.addEventListener('pointerdown', e => { if (e.button) return; sx = e.clientX; sy = e.clientY; moved = false; o.setPointerCapture(e.pointerId); gsap.killTweensOf(o, 'x,y'); });
      o.addEventListener('pointermove', e => {
        if (sx === undefined) return;
        const dx = e.clientX - sx, dy = e.clientY - sy;
        if (Math.hypot(dx, dy) > 6) moved = true;
        if (moved) gsap.set(o, { x: dx, y: dy, rotation: dx / 14, zIndex: 9 });
      });
      const up = () => { if (sx === undefined) return; sx = undefined; gsap.to(o, { x: 0, y: 0, rotation: 0, duration: 1.2, ease: 'elastic.out(1, .4)', clearProps: 'zIndex' }); };
      o.addEventListener('pointerup', up); o.addEventListener('pointercancel', up);
      o.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
    });
  }

  /* just released: on computers the page holds still and scrolling moves the row, to the last card (phones swipe) */
  gsap.matchMedia().add('(min-width: 900px) and (min-height: 600px)', () => {
    const sec = $('#new'), far = () => Math.max(0, shelf.scrollWidth - shelf.clientWidth);
    sec.classList.add('pin-shelf');
    const st = ScrollTrigger.create({ trigger: sec, start: 'top top', end: () => '+=' + far() / SHELF_SPEED, pin: true, invalidateOnRefresh: true, anticipatePin: 1, onUpdate: s => { shelf.scrollLeft = s.progress * far(); } });
    return () => { st.kill(); sec.classList.remove('pin-shelf'); shelf.scrollLeft = 0; };
  });

  /* scroll story: the page holds still while the phone turns from app to app (computers only; phones swipe) */
  gsap.matchMedia().add('(min-width: 900px) and (min-height: 600px)', () => {
    const sec = $('.apps'), apps = $$('.app', sec), scr = $$('.apps-stage > .phone .scr img', sec), dots = $$('.apps-dots i', sec), phone = $('.apps-stage > .phone', sec);
    sec.classList.add('is-story');
    gsap.set(phone, { transformPerspective: 1400 });
    gsap.set(scr.slice(1), { yPercent: 101 });
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: .5 }, scrollTrigger: {
      trigger: '.apps-stage', start: 'top top', end: STORY_LENGTH, pin: true, scrub: .5,
      onUpdate: s => { const n = Math.min(apps.length - 1, Math.floor(s.progress * apps.length)); dots.forEach((d, i) => d.classList.toggle('on', i === n)); }
    } });
    apps.forEach((a, i) => {
      if (!i) { tl.to({}, { duration: .45 }); return; }
      const t = '>';
      tl.to(phone, { rotationY: i % 2 ? -24 : 24, rotationX: 5, scale: .94, duration: .35 }, t)
        .to(apps[i - 1], { autoAlpha: 0, y: -40, duration: .3 }, '<')
        .to(scr[i - 1], { yPercent: -30, duration: .5 }, '<.15').to(scr[i], { yPercent: 0, duration: .5 }, '<')
        .to(phone, { rotationY: 0, rotationX: 0, scale: 1, duration: .4 }, '<.25')
        .fromTo(a, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .35 }, '<')
        .to({}, { duration: .5 });
    });
    return () => { sec.classList.remove('is-story'); gsap.set([apps, scr, phone], { clearProps: 'all' }); };
  });
  if ($('.apps-me')) gsap.from('.apps-me', { x: -120, ease: 'power2.out', scrollTrigger: { trigger: '.apps', start: 'top 80%', end: 'top top', scrub: true } });

  /* the last hello: he steps in, then waves once */
  gsap.from('.hi img', { yPercent: 22, rotation: 5, duration: 1, ease: 'back.out(1.5)', scrollTrigger: { trigger: '.hi img', start: 'top 92%' } });
  /* keys drop in one after another */
  gsap.from('.key', { y: -50, rotation: () => gsap.utils.random(-14, 14), duration: .55, stagger: .04, ease: 'bounce.out', clearProps: 'transform', scrollTrigger: { trigger: '#keys', start: 'top 80%' } });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
