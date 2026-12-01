#!/usr/bin/env python3
"""Generates the static markup of video-whatsapp/compositions/foret.html (trees placed by a seeded RNG)."""
import math, random, sys, pathlib

OUT = pathlib.Path(sys.argv[1])
rng = random.Random(42)

# ---------- trees ----------
def ok(x, y):
    if abs(x) < 1750 and abs(y) < 1050:  # clearing around the court
        return False
    if -350 < x < 550 and y < -650:  # path corridor (far side)
        return False
    if -1700 < x < 0 and 600 < y < 1700:  # phone + member card spot
        return False
    if 1300 < x < 2500 and -1100 < y < 1200:  # app icon + booking form spot
        return False
    if y > 900 and abs(x) < 1700:  # keep the near side open toward the camera
        return False
    if y > 1500 and x < 1700:
        return False
    return True

trees = []
tries = 0
while len(trees) < 46 and tries < 20000:
    tries += 1
    x = rng.uniform(-3600, 3600)
    y = rng.uniform(-3200, 2600)
    if not ok(x, y):
        continue
    if any((x - t[0]) ** 2 + (y - t[1]) ** 2 < 330 ** 2 for t in trees):
        continue
    kind = "pine" if rng.random() < 0.55 else "round"
    h = rng.uniform(430, 640) if kind == "pine" else rng.uniform(360, 520)
    trees.append((round(x), round(y), kind, round(h)))
# draw far ones first (smaller y1 = farther) -> DOM order only, 3D sorts anyway
trees.sort(key=lambda t: t[1])

bushes = []
while len(bushes) < 14:
    x = rng.uniform(-2600, 2600)
    y = rng.uniform(-2000, 2000)
    if abs(x) < 1500 and abs(y) < 820:
        continue
    if -350 < x < 550 and y < -650:
        continue
    if -1700 < x < 0 and 600 < y < 1700:
        continue
    if 1300 < x < 2500 and -1100 < y < 1200:
        continue
    bushes.append((round(x), round(y), round(rng.uniform(90, 150))))

PINE = """<svg viewBox="0 0 200 400" preserveAspectRatio="none"><rect x="90" y="320" width="20" height="80" rx="4" fill="#6B4A2F"/><polygon points="100,150 185,335 15,335" fill="#1E5B3A"/><polygon points="100,150 185,335 100,335" fill="#174A2F"/><polygon points="100,80 170,240 30,240" fill="#2A7347"/><polygon points="100,80 170,240 100,240" fill="#21603B"/><polygon points="100,10 150,150 50,150" fill="#3B8A55"/><polygon points="100,10 150,150 100,150" fill="#2F7748"/></svg>"""
ROUND = """<svg viewBox="0 0 200 360" preserveAspectRatio="none"><rect x="88" y="220" width="24" height="140" rx="6" fill="#6B4A2F"/><circle cx="100" cy="135" r="92" fill="#3E8B45"/><circle cx="62" cy="170" r="58" fill="#3E8B45"/><circle cx="140" cy="168" r="60" fill="#357A3C"/><circle cx="82" cy="98" r="58" fill="#57A350"/><circle cx="70" cy="86" r="26" fill="#73BC5E"/></svg>"""
BUSH = """<svg viewBox="0 0 200 120" preserveAspectRatio="none"><ellipse cx="100" cy="80" rx="96" ry="40" fill="#3E8B45"/><circle cx="70" cy="62" r="40" fill="#57A350"/><circle cx="128" cy="60" r="44" fill="#4C9A48"/><circle cx="62" cy="50" r="16" fill="#73BC5E"/></svg>"""

def tree_html(i, t):
    x, y, kind, h = t
    w = round(h * (0.5 if kind == "pine" else 0.56))
    svg = PINE if kind == "pine" else ROUND
    sw = round(w * 1.5)
    return (
        f'<div class="sh" style="--px:{x + round(w*0.32)};--py:{y - round(w*0.18)};width:{sw}px;height:{round(sw*0.42)}px"></div>'
        f'<div class="bb tree" style="--px:{x};--py:{y};width:{w}px;height:{h}px;left:{-w//2}px;top:{-h}px"><div class="grow" data-d="{round(math.hypot(x, y))}">{svg}</div></div>'
    )

def bush_html(b):
    x, y, w = b
    h = round(w * 0.6)
    return f'<div class="bb tree" style="--px:{x};--py:{y};width:{w}px;height:{h}px;left:{-w//2}px;top:{-h}px"><div class="grow" data-d="{round(math.hypot(x, y))}">{BUSH}</div></div>'

forest = "\n".join(tree_html(i, t) for i, t in enumerate(trees)) + "\n" + "\n".join(bush_html(b) for b in bushes)

# ---------- players ----------
SKIN = {"p1": "#E8B48A", "p2": "#C68B5E", "p3": "#F1C7A1", "p4": "#8D5A3B"}
SHIRT = {"p1": "#D9F24A", "p2": "#F4F7FB", "p3": "#FF7A59", "p4": "#6EC6FF"}
SHORTS = {"p1": "#071C3D", "p2": "#1656B8", "p3": "#071C3D", "p4": "#0E3A7A"}
HAIR = {
    "p1": '<path d="M38 74 Q40 46 62 46 Q84 46 84 72 Q76 60 62 60 Q48 60 38 74Z" fill="#3A2416"/>',
    "p2": '<path d="M37 76 Q36 48 60 47 Q86 47 84 76 Q80 58 60 57 Q42 58 37 76Z" fill="#1B120C"/>',
    "p3": '<path d="M36 80 Q36 46 61 46 Q86 46 86 80 Q80 60 61 59 Q42 60 36 80Z" fill="#8A4B22"/><path d="M84 62 Q100 70 96 96 Q90 84 82 78Z" fill="#8A4B22"/>',
    "p4": '<path d="M38 72 Q40 48 61 48 Q82 48 84 72 Q78 62 61 61 Q44 62 38 72Z" fill="#120B07"/>',
}

def meter(pid, filled):
    dots = []
    for k in range(5):
        f = "#D9F24A" if k < filled else "none"
        dots.append(f'<circle class="{pid}-dot" cx="{26 + k * 17}" cy="6" r="6.5" fill="{f}" stroke="#F4F7FB" stroke-width="2.4"/>')
    return f'<g id="{pid}-meter"><rect x="12" y="-8" width="96" height="28" rx="14" fill="rgba(3,10,24,.6)"/>' + "".join(dots) + "</g>"

def player(pid, filled):
    s, sh, so = SKIN[pid], SHIRT[pid], SHORTS[pid]
    return f"""<svg viewBox="0 0 120 270" overflow="visible">
  {meter(pid, filled)}
  <g id="{pid}-legL"><rect x="45" y="192" width="14" height="70" rx="7" fill="{s}"/><ellipse cx="50" cy="264" rx="12" ry="6" fill="#F4F7FB"/></g>
  <g id="{pid}-legR"><rect x="62" y="192" width="14" height="70" rx="7" fill="{s}"/><ellipse cx="71" cy="264" rx="12" ry="6" fill="#F4F7FB"/></g>
  <rect x="40" y="168" width="41" height="36" rx="9" fill="{so}"/>
  <g id="{pid}-armL"><rect x="26" y="112" width="12" height="56" rx="6" fill="{s}"/></g>
  <rect x="36" y="106" width="49" height="72" rx="18" fill="{sh}"/>
  <g id="{pid}-armR"><rect x="83" y="112" width="12" height="52" rx="6" fill="{s}"/><rect x="85" y="160" width="8" height="22" rx="3" fill="#030A18"/><ellipse cx="89" cy="200" rx="17" ry="21" fill="#030A18"/><ellipse cx="89" cy="200" rx="12" ry="16" fill="#1656B8"/><circle cx="85" cy="195" r="2" fill="#030A18"/><circle cx="93" cy="195" r="2" fill="#030A18"/><circle cx="89" cy="203" r="2" fill="#030A18"/><circle cx="85" cy="209" r="2" fill="#030A18"/><circle cx="93" cy="209" r="2" fill="#030A18"/></g>
  <circle cx="61" cy="80" r="24" fill="{s}"/>
  {HAIR[pid]}
  <circle cx="53" cy="82" r="2.6" fill="#030A18"/><circle cx="69" cy="82" r="2.6" fill="#030A18"/>
  <path id="{pid}-mouth" d="M53 92 Q61 99 69 92" stroke="#030A18" stroke-width="2.4" fill="none" stroke-linecap="round"/>
</svg>"""

def ghost(gid):
    return f"""<svg viewBox="0 0 120 270" overflow="visible">
  {meter(gid, 0)}
  <g fill="rgba(244,247,251,.14)" stroke="#F4F7FB" stroke-width="3" stroke-dasharray="7 6">
    <rect x="45" y="192" width="14" height="70" rx="7"/><rect x="62" y="192" width="14" height="70" rx="7"/>
    <rect x="36" y="106" width="49" height="98" rx="18"/>
    <circle cx="61" cy="80" r="24"/>
  </g>
  <text x="61" y="92" text-anchor="middle" font-family="Archivo Black" font-size="32" fill="#F4F7FB">?</text>
</svg>"""

def pole(i, x, y):
    return f"""<div class="bb pole" style="--px:{x};--py:{y}"><div class="grow pole-in"><svg viewBox="0 0 60 760" preserveAspectRatio="none"><rect x="26" y="40" width="8" height="720" fill="#2B3445"/><rect x="4" y="8" width="52" height="34" rx="6" fill="#1A2030"/><rect class="lamp" x="9" y="13" width="42" height="24" rx="4" fill="#3A4458"/><rect class="lamp-on" x="9" y="13" width="42" height="24" rx="4" fill="#FFF7D6"/></svg></div></div>"""

poles = "\n".join(pole(i, x, y) for i, (x, y) in enumerate([(-1330, -760), (1330, -760), (-1330, 760), (1330, 760)]))

tpl = pathlib.Path(sys.argv[2]).read_text()
html = (tpl.replace("{{FOREST}}", forest)
        .replace("{{POLES}}", poles)
        .replace("{{P1}}", player("p1", 3)).replace("{{P2}}", player("p2", 3))
        .replace("{{P3}}", player("p3", 0)).replace("{{P4}}", player("p4", 0))
        .replace("{{G3}}", ghost("g3")).replace("{{G4}}", ghost("g4")))
OUT.write_text(html)
print("trees", len(trees), "bushes", len(bushes))
