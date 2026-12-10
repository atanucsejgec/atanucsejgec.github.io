/* Hero background: code that types itself on both sides of the portrait, and faint characters falling behind it.
   Press any key on the page: it types faster for a moment. With "reduce motion" the code is simply there. */
(function () {
  const hero = document.querySelector('.h-hero'), rain = document.getElementById('h-rain');
  const cols = [...document.querySelectorAll('.h-code')];
  if (!hero || !cols.length) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- numbers you can change ----
  const TYPE = 46;            // letters typed a second, in each column
  const PAUSE = [120, 420];   // rest at the end of a line (milliseconds)
  const FALL = 15;            // how fast the characters behind fall (steps a second)
  // --------------------------------

  // # comment, $ command and > answer colour the whole line. Everything else is coloured word by word.
  const LEFT = `$ whoami
> atanu
$ cat MainActivity.kt
class MainActivity : ComponentActivity() {
    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        setContent { App() }
    }
}

@Composable
fun App() {
    var count by remember { mutableStateOf(0) }
    Button(onClick = { count++ }) {
        Text("Clicked $count times")
    }
}

$ ./gradlew assembleRelease
> BUILD SUCCESSFUL
$ cat search.cpp
# binary search, O(log n)
int find(vector<int>& a, int key) {
    int lo = 0, hi = a.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == key) return mid;
        if (a[mid] < key) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}

$ g++ -O2 search.cpp -o search
$ ./search
> found at index 42
$ git add . && git commit -m "ship it"
$ git push
> everything up to date
`.split('\n');
  const RIGHT = `$ xxd hello.bin
> 00000000: 4865 6c6c 6f2c 2049
> 00000008: 2061 6d20 4174 616e
> 00000010: 752e 2057 656c 636f
> 00000018: 6d65 2e0a
$ ssh dev@localhost
> access granted
$ psql -d portfolio
SELECT name, stars
FROM projects
WHERE status = 'shipped'
ORDER BY released DESC;

$ nano decode.py
import hashlib, sys

def crack(target, words):
    for word in words:
        h = hashlib.sha256(word.encode())
        if h.hexdigest() == target:
            return word
    return None

with open("words.txt") as f:
    words = f.read().split()

print(crack(sys.argv[1], words))

$ python3 decode.py
> password found
$ node deploy.js
const res = await fetch("/api/repos");
const repos = await res.json();
for (const repo of repos) {
    console.log(repo.name, "ready");
}

$ sudo systemctl restart nginx
> active (running)
`.split('\n');
  const SCRIPTS = [LEFT, RIGHT];

  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
  const WORDS = /("[^"]*"?|'[^']*'?)|\b(class|override|fun|super|var|val|by|int|vector|while|if|else|return|import|def|for|in|with|as|None|const|await|of|SELECT|FROM|WHERE|ORDER|BY|DESC)\b|(@\w+|\b\w+(?=\())|\b(\d+)\b/g;
  function color(line) {
    const first = line[0];
    if (first === '#') return `<em class="c">${esc('//' + line.slice(1))}</em>`;
    if (first === '$') return `<em class="p">$</em><em class="w">${esc(line.slice(1))}</em>`;
    if (first === '>') return `<em class="o">${esc(line.slice(2))}</em>`;
    let out = '', at = 0;
    line.replace(WORDS, (m, str, key, fn, num, i) => {
      out += esc(line.slice(at, i)) + `<em class="${str ? 's' : key ? 'k' : fn ? 'f' : 'n'}">${esc(m)}</em>`;
      at = i + m.length;
      return m;
    });
    return out + esc(line.slice(at));
  }

  let boost = 1, seen = true;
  const makers = cols.map((el, i) => ({ el, lines: SCRIPTS[i], at: 0, n: 0, max: 0, wait: 0, row: null }));
  const add = m => { const d = document.createElement('div'); m.el.append(d); while (m.el.children.length > m.max) m.el.firstChild.remove(); return d; };
  function fill() {
    makers.forEach(m => {
      if (!m.el.clientHeight) { m.max = 0; return; }
      const max = Math.max(6, Math.floor(m.el.clientHeight / parseFloat(getComputedStyle(m.el).lineHeight)));
      if (max === m.max) return;
      m.max = max; m.el.textContent = ''; m.at = 0; m.n = 0; m.row = null;
      const start = calm ? max : max - 3;                     // the screen is nearly full already; new lines push the old ones up
      for (let k = 0; k < start; k++) { add(m).innerHTML = color(m.lines[m.at]); m.at = (m.at + 1) % m.lines.length; }
    });
  }
  function type(m, dt) {
    if (!m.max) return;
    if (m.wait > 0) { m.wait -= dt * 1000 * boost; return; }
    const line = m.lines[m.at];
    if (!m.row) { m.row = add(m); m.n = 0; m.row.classList.add('now'); }
    m.n += (line[0] === '>' ? 6 : 1) * TYPE * boost * dt * (.5 + Math.random());
    m.row.innerHTML = color(line.slice(0, Math.ceil(m.n)));
    if (m.n >= line.length) {
      const old = m.row; m.row = null; m.at = (m.at + 1) % m.lines.length;
      m.wait = PAUSE[0] + Math.random() * (PAUSE[1] - PAUSE[0]) + (line[0] === '$' ? 350 : 0);
      setTimeout(() => old.classList.remove('now'), m.wait / boost);
    }
  }

  /* falling characters */
  const g = rain.getContext('2d'), CHARS = '01{}[]()<>/;=+*#$&%!?_abcdefxyz', CELL = 20;
  let drops = [];
  function size() {
    rain.width = rain.clientWidth; rain.height = rain.clientHeight;
    drops = Array.from({ length: Math.ceil(rain.width / CELL) }, () => ({ y: -Math.random() * rain.height / CELL * 1.6, v: .35 + Math.random() * .65 }));
    g.font = '15px ui-monospace, Menlo, Consolas, monospace';
  }
  function fall() {
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0, 0, 0, .085)'; g.fillRect(0, 0, rain.width, rain.height);
    g.globalCompositeOperation = 'source-over';
    drops.forEach((d, i) => {
      const was = Math.floor(d.y); d.y += d.v;
      if (Math.floor(d.y) === was) return;
      g.fillStyle = Math.random() < .12 ? '#d6ffe9' : '#35e08c';
      g.fillText(CHARS[Math.random() * CHARS.length | 0], i * CELL, Math.floor(d.y) * CELL);
      if (d.y * CELL > rain.height) { d.y = -Math.random() * 30; d.v = .35 + Math.random() * .65; }
    });
  }

  fill(); size();
  if (document.fonts) document.fonts.ready.then(fill);
  let wide = innerWidth, timer;
  addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(() => { if (innerWidth !== wide || innerWidth > 899) { wide = innerWidth; fill(); size(); } }, 200); });
  for (let k = 0; k < 130; k++) fall();
  if (calm) return;

  new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; }).observe(hero);
  addEventListener('keydown', () => { boost = 7; });
  let last = 0, step = 0;
  requestAnimationFrame(function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!seen) return;
    boost += (1 - boost) * Math.min(1, dt * 1.6);
    makers.forEach(m => type(m, dt));
    step += dt; if (step > 1 / FALL) { step = 0; fall(); }
  });
})();
