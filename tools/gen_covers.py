#!/usr/bin/env python3
"""Draw a themed SVG cover for every project in assets/js/data.js.

No external image generator is used: each cover is procedural geometry
seeded by the project slug, with a motif chosen per project so the art
says something about what the thing does.

    python3 tools/gen_covers.py
"""
import math
import os
import random
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets', 'covers')
W, H = 640, 400

PALETTES = {
    'Android': ('#1a1f3a', '#2a2156', '#ff4f5e', '#ffb3b9'),
    'Web': ('#0f1b33', '#143050', '#7cc4ff', '#d4ff32'),
    'Python': ('#141c2e', '#1f2d3d', '#fbbf24', '#7cc4ff'),
}

MOTIFS = {
    'netpulse': 'signal', 'yt-downloader': 'download', 'voicestock': 'wave',
    'repo-organizer': 'folders', 'telegram-drive': 'cloud', 'local-share': 'server',
    'notisync': 'twin', 'markdown-printable': 'pages', 'pdf-builder-pro': 'pages',
    'linkedin-banner': 'frames', 'autopilot': 'cursor', 'image-to-text': 'scan',
    'railone': 'rails', 'quicktouch': 'tiles', 'files-text-exporter': 'lines',
    'barcode-printer': 'barcode',
}


def parse_projects():
    src = open(os.path.join(ROOT, 'assets', 'js', 'data.js'), encoding='utf-8').read()
    body = src.split('window.PROJECTS = [', 1)[1].split('\n];', 1)[0]
    out = []
    for block in body.split('\n  {')[1:]:
        slug = re.search(r"slug: '([^']+)'", block).group(1)
        cat = re.search(r"category: '([^']+)'", block).group(1)
        name = re.search(r"name: '([^']+)'", block).group(1)
        out.append((slug, cat, name))
    return out


def head(bg1, bg2, slug):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="">'
            f'<defs><linearGradient id="g-{slug}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{bg1}"/><stop offset="1" stop-color="{bg2}"/></linearGradient>'
            f'<radialGradient id="r-{slug}" cx=".8" cy=".1" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'
            f'<pattern id="p-{slug}" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0v32" fill="none" stroke="#fff" stroke-opacity=".05"/></pattern></defs>'
            f'<rect width="{W}" height="{H}" fill="url(#g-{slug})"/><rect width="{W}" height="{H}" fill="url(#p-{slug})"/><rect width="{W}" height="{H}" fill="url(#r-{slug})"/>')


def motif(kind, a, b, rnd):
    s = []
    cx, cy = W * 0.5, H * 0.5
    if kind == 'signal':
        for i, r in enumerate(range(40, 260, 44)):
            s.append(f'<path d="M{cx - r} {cy + 70} A{r} {r} 0 0 1 {cx + r} {cy + 70}" fill="none" stroke="{a if i % 2 == 0 else b}" stroke-width="{10 - i}" stroke-opacity="{1 - i * 0.14:.2f}" stroke-linecap="round"/>')
        s.append(f'<circle cx="{cx}" cy="{cy + 70}" r="14" fill="{a}"/>')
        for i in range(6):
            x = 90 + i * 92
            h = 40 + rnd.random() * 120
            s.append(f'<rect x="{x}" y="{H - 40 - h}" width="26" height="{h}" rx="6" fill="{b}" fill-opacity=".35"/>')
    elif kind == 'download':
        for i in range(5):
            x = 110 + i * 105
            s.append(f'<rect x="{x}" y="{60 + i * 18}" width="60" height="{200 - i * 20}" rx="12" fill="{b}" fill-opacity="{.18 + i * .1:.2f}"/>')
        s.append(f'<path d="M{cx} 110 V{cy + 50} M{cx - 60} {cy - 10} L{cx} {cy + 50} L{cx + 60} {cy - 10}" fill="none" stroke="{a}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>')
        s.append(f'<rect x="{cx - 120}" y="{H - 90}" width="240" height="22" rx="11" fill="{a}" fill-opacity=".9"/>')
    elif kind == 'wave':
        pts = []
        for x in range(0, W + 1, 8):
            y = cy + math.sin(x / 38) * 60 * math.sin(x / 160) + math.sin(x / 11) * 14
            pts.append(f'{x},{y:.1f}')
        s.append(f'<polyline points="{" ".join(pts)}" fill="none" stroke="{a}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>')
        for i in range(30):
            x = 20 + i * 20.5
            h = 10 + abs(math.sin(i / 2.3)) * 90
            s.append(f'<rect x="{x}" y="{H - 40 - h}" width="9" height="{h}" rx="4" fill="{b}" fill-opacity=".5"/>')
    elif kind == 'folders':
        for i, (x, y) in enumerate([(70, 90), (250, 70), (430, 110), (160, 230), (360, 240)]):
            c = a if i % 2 else b
            s.append(f'<path d="M{x} {y} h60 l18 18 h92 a14 14 0 0 1 14 14 v86 a14 14 0 0 1 -14 14 h-170 a14 14 0 0 1 -14 -14 v-104 a14 14 0 0 1 14 -14z" fill="{c}" fill-opacity=".9"/>')
            s.append(f'<rect x="{x + 14}" y="{y + 44}" width="90" height="10" rx="5" fill="#0f1628" fill-opacity=".35"/><rect x="{x + 14}" y="{y + 64}" width="60" height="10" rx="5" fill="#0f1628" fill-opacity=".25"/>')
    elif kind == 'cloud':
        s.append(f'<path d="M190 250 a60 60 0 0 1 20 -116 a90 90 0 0 1 170 -20 a70 70 0 0 1 60 136z" fill="{b}" fill-opacity=".25" stroke="{b}" stroke-width="6"/>')
        s.append(f'<path d="M120 300 L520 150 L300 330 L270 250z" fill="{a}"/><path d="M270 250 L520 150 L300 330z" fill="#0f1628" fill-opacity=".25"/>')
    elif kind == 'server':
        s.append(f'<rect x="90" y="70" width="110" height="220" rx="22" fill="{b}" fill-opacity=".9"/><rect x="104" y="92" width="82" height="150" rx="10" fill="#0f1628" fill-opacity=".5"/>')
        for i in range(3):
            y = 110 + i * 70
            s.append(f'<rect x="300" y="{y}" width="250" height="48" rx="10" fill="{a if i == 1 else b}" fill-opacity=".85"/><circle cx="330" cy="{y + 24}" r="7" fill="#d4ff32"/>')
        for i in range(4):
            s.append(f'<path d="M200 {120 + i * 40} q50 0 100 {30 - i * 20}" fill="none" stroke="{a}" stroke-width="3" stroke-dasharray="6 8"/>')
    elif kind == 'twin':
        for x, c in ((110, a), (390, b)):
            s.append(f'<rect x="{x}" y="60" width="140" height="280" rx="26" fill="{c}" fill-opacity=".9"/><rect x="{x + 14}" y="84" width="112" height="220" rx="14" fill="#0f1628" fill-opacity=".5"/>')
            for i in range(4):
                s.append(f'<rect x="{x + 26}" y="{104 + i * 44}" width="88" height="30" rx="8" fill="#fff" fill-opacity=".18"/>')
        s.append(f'<path d="M250 200 C300 160 340 240 390 200" fill="none" stroke="#d4ff32" stroke-width="5" stroke-dasharray="8 10"/>')
    elif kind == 'pages':
        for i in range(3):
            o = i * 26
            s.append(f'<rect x="{200 + o}" y="{50 + o}" width="220" height="290" rx="10" fill="{"#f2f3f6" if i == 2 else b}" fill-opacity="{.35 + i * .3:.2f}"/>')
        for i in range(9):
            w = 150 if i % 3 else 90
            s.append(f'<rect x="276" y="{130 + i * 22}" width="{w}" height="8" rx="4" fill="#0f1628" fill-opacity=".35"/>')
        s.append(f'<rect x="276" y="112" width="110" height="12" rx="4" fill="{a}"/>')
    elif kind == 'frames':
        s.append(f'<rect x="80" y="90" width="480" height="220" rx="18" fill="{b}" fill-opacity=".22" stroke="{b}" stroke-width="4"/>')
        s.append(f'<rect x="110" y="120" width="200" height="160" rx="12" fill="{a}"/><rect x="330" y="130" width="200" height="16" rx="8" fill="#fff" fill-opacity=".6"/><rect x="330" y="160" width="150" height="12" rx="6" fill="#fff" fill-opacity=".35"/><rect x="330" y="240" width="110" height="34" rx="17" fill="#d4ff32"/>')
    elif kind == 'cursor':
        pts = [(70, 300), (160, 120), (260, 260), (380, 90), (470, 240), (560, 150)]
        s.append('<path d="M' + ' L'.join(f'{x} {y}' for x, y in pts) + f'" fill="none" stroke="{a}" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round"/>')
        for x, y in pts:
            s.append(f'<circle cx="{x}" cy="{y}" r="9" fill="{b}" fill-opacity=".8"/>')
        x, y = pts[-1]
        s.append(f'<path d="M{x} {y} l0 40 l12 -10 l10 20 l10 -5 l-9 -20 l16 -2z" fill="#fff"/>')
    elif kind == 'scan':
        s.append(f'<rect x="150" y="70" width="340" height="260" rx="16" fill="#0f1628" fill-opacity=".4" stroke="{b}" stroke-width="4"/>')
        for i in range(7):
            s.append(f'<rect x="190" y="{110 + i * 30}" width="{260 - (i % 3) * 60}" height="10" rx="5" fill="#fff" fill-opacity=".25"/>')
        s.append(f'<rect x="150" y="200" width="340" height="4" fill="{a}"/><rect x="150" y="190" width="340" height="24" fill="{a}" fill-opacity=".18"/>')
        for x, y in ((150, 70), (490, 70), (150, 330), (490, 330)):
            s.append(f'<circle cx="{x}" cy="{y}" r="10" fill="{a}"/>')
    elif kind == 'rails':
        s.append(f'<path d="M0 360 C200 300 300 160 640 120" fill="none" stroke="{b}" stroke-width="10"/><path d="M0 400 C220 330 330 200 640 160" fill="none" stroke="{b}" stroke-width="10"/>')
        for i in range(14):
            t = i / 13
            x = t * 640
            y1 = 360 + (120 - 360) * (3 * t * t - 2 * t * t * t)
            s.append(f'<rect x="{x - 4}" y="{y1 - 6}" width="8" height="54" rx="3" fill="{a}" fill-opacity=".8" transform="rotate(-12 {x} {y1})"/>')
        s.append(f'<rect x="250" y="60" width="200" height="110" rx="14" fill="{a}"/><rect x="270" y="80" width="60" height="44" rx="8" fill="#fff" fill-opacity=".8"/><rect x="340" y="80" width="90" height="12" rx="6" fill="#fff" fill-opacity=".5"/>')
    elif kind == 'tiles':
        for r in range(3):
            for c in range(5):
                on = (r * 5 + c) in (1, 6, 7, 12)
                s.append(f'<rect x="{80 + c * 100}" y="{70 + r * 90}" width="80" height="70" rx="16" fill="{a if on else b}" fill-opacity="{.95 if on else .3}"/>')
    elif kind == 'lines':
        s.append(f'<rect x="60" y="50" width="220" height="300" rx="12" fill="{b}" fill-opacity=".25"/><rect x="360" y="50" width="220" height="300" rx="12" fill="#f2f3f6"/>')
        for i in range(11):
            s.append(f'<rect x="84" y="{80 + i * 24}" width="{60 + (i * 37) % 120}" height="8" rx="4" fill="{b}" fill-opacity=".8"/>')
            s.append(f'<rect x="384" y="{80 + i * 24}" width="{70 + (i * 53) % 110}" height="8" rx="4" fill="#0f1628" fill-opacity=".5"/>')
        s.append(f'<path d="M290 200 h60 m-18 -18 l18 18 l-18 18" fill="none" stroke="{a}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>')
    elif kind == 'barcode':
        x = 110
        while x < 530:
            w = rnd.choice((4, 6, 10, 14))
            s.append(f'<rect x="{x}" y="90" width="{w}" height="200" fill="#f2f3f6"/>')
            x += w + rnd.choice((5, 8, 12))
        s.append(f'<rect x="90" y="70" width="460" height="260" rx="14" fill="none" stroke="{a}" stroke-width="6"/><rect x="200" y="300" width="240" height="20" rx="4" fill="{b}" fill-opacity=".7"/>')
    return ''.join(s)


def main():
    os.makedirs(OUT, exist_ok=True)
    for slug, cat, name in parse_projects():
        bg1, bg2, a, b = PALETTES.get(cat, PALETTES['Web'])
        rnd = random.Random(slug)
        kind = MOTIFS.get(slug, 'tiles')
        svg = head(bg1, bg2, slug) + motif(kind, a, b, rnd)
        svg += f'<rect x="24" y="{H - 56}" width="{12 + 7.4 * len(name)}" height="32" rx="16" fill="#0f1628" fill-opacity=".55"/>'
        svg += f'<text x="38" y="{H - 35}" font-family="Bricolage Grotesque, Inter, system-ui, sans-serif" font-weight="700" font-size="14" fill="#fff">{name}</text></svg>'
        with open(os.path.join(OUT, slug + '.svg'), 'w', encoding='utf-8') as f:
            f.write(svg)
        print('wrote', slug)


if __name__ == '__main__':
    main()
