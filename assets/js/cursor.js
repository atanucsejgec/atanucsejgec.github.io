/* Extras for the mouse pointer (cursor.css): a blinking _ beside the arrow and a light trail of code characters.
   Nothing here on touch screens or with "reduce motion". */
(function () {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // ---- numbers you can change ----
  const EVERY = 34;                  // pixels the mouse moves between two characters
  const MOST = 14;                   // most characters at once
  const CHARS = '{}();<>=01/*#$';
  // --------------------------------

  const line = document.createElement('i');
  line.className = 'cur line'; line.setAttribute('aria-hidden', 'true');
  document.body.append(line);
  let x = 0, y = 0, lastX = 0, lastY = 0, live = 0;

  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY;
    const busy = e.target.closest && e.target.closest('a, button, input, textarea, select, summary, label, dialog, .cp, iframe, .h-obj');
    line.classList.toggle('on', !busy);
    line.style.transform = `translate(${x + 18}px, ${y + 20}px)`;
    if (Math.hypot(x - lastX, y - lastY) < EVERY) return;
    lastX = x; lastY = y;
    if (live >= MOST || (e.target.closest && e.target.closest('input, textarea, dialog, .cp'))) return;
    drop();
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => line.classList.remove('on'));

  function drop() {
    const c = document.createElement('i');
    c.className = 'cur'; c.setAttribute('aria-hidden', 'true'); c.style.fontStyle = 'normal';
    c.textContent = CHARS[Math.random() * CHARS.length | 0];
    document.body.append(c); live++;
    const left = x + 2 + Math.random() * 10, top = y + 14, side = (Math.random() - .5) * 26;
    c.animate([
      { transform: `translate(${left}px, ${top}px)`, opacity: .75 },
      { transform: `translate(${left + side}px, ${top + 46}px) rotate(${side * 2}deg) scale(.7)`, opacity: 0 }
    ], { duration: 850, easing: 'cubic-bezier(.3, 0, .8, .6)', fill: 'forwards' }).onfinish = () => { c.remove(); live--; };
  }
})();
