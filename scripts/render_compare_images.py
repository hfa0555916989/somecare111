"""صور مقارنة الباقات (عرض 1080، عربي وإنجليزي، كحلي وذهبي مع الشعار).
التشغيل: python3 scripts/render_compare_images.py  (يحتاج playwright وخط Cairo)
يكتب public/images/packages/compare-<الخدمة>-<اللغة>.png و .webp، وارتفاعاتها في lib/compare-images.json"""
import json, subprocess, pathlib, html, base64, re, sys
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public/images/packages"
OUT.mkdir(parents=True, exist_ok=True)
data = json.loads(subprocess.check_output(["node", "scripts/compare-data.mjs"], cwd=ROOT, stderr=subprocess.DEVNULL))
logo_uri = "data:image/svg+xml;base64," + base64.b64encode((ROOT / "public/images/logo-horizontal-dark.svg").read_bytes()).decode()
extra = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None

CSS = """
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px}
body{font-family:'Cairo',sans-serif;background:#0B1628;color:#F3F1EC;position:relative}
.bg{position:absolute;inset:0;background:radial-gradient(900px 600px at 100% 0%,rgba(212,168,75,.18),transparent 60%),radial-gradient(800px 700px at 0% 100%,rgba(30,60,120,.5),transparent 60%)}
.frame{position:absolute;inset:24px;border:2px solid rgba(212,168,75,.5);border-radius:34px}
.wrap{position:relative;padding:62px 64px 56px}
.top{display:flex;justify-content:space-between;align-items:center}
.top img{height:64px}
.chip{border:2px solid #D4A84B;color:#D4A84B;border-radius:999px;padding:4px 20px;font-size:24px;font-weight:700}
h1{font-size:54px;line-height:1.2;font-weight:800;margin-top:30px}
.from{font-size:30px;color:#cfd5e2;font-weight:600;margin-top:4px}
.from b{color:#E3B55A;font-size:40px;font-weight:800}
table{width:100%;border-collapse:separate;border-spacing:0;margin-top:30px;table-layout:fixed}
th,td{padding:12px 8px;text-align:center;vertical-align:middle;border-bottom:1px solid rgba(255,255,255,.10)}
th.lab,td.lab{text-align:start;padding-inline-start:4px;width:LABWpx}
td.lab{font-size:21px;line-height:1.4;font-weight:600;color:#e9ecf2}
tr.spec td.lab{color:#D4A84B}
td.v{font-size:19px;line-height:1.35;color:#fff;font-weight:600}
th{vertical-align:bottom;padding-bottom:16px;border-bottom:2px solid rgba(212,168,75,.6)}
th .n{display:block;font-size:22px;font-weight:800;line-height:1.25}
th .p{display:block;font-size:32px;font-weight:800;color:#E3B55A;line-height:1.2;margin-top:6px}
th .p small{display:block;font-size:16px;color:#cfd5e2;font-weight:600;line-height:1.2}
th .tag{display:inline-block;font-size:15px;font-weight:700;border-radius:999px;padding:1px 12px;margin-bottom:8px}
th .tag.b{background:#D4A84B;color:#0B1628}
th .tag.f{border:1.5px solid #D4A84B;color:#D4A84B}
.col-basic{background:rgba(212,168,75,.10)}
th.col-basic{border-radius:18px 18px 0 0}
.ok{display:inline-block;width:30px;height:30px;border-radius:50%;background:#D4A84B;position:relative}
.ok:after{content:"";position:absolute;left:8px;top:8px;width:12px;height:7px;border-left:4px solid #0B1628;border-bottom:4px solid #0B1628;transform:rotate(-45deg)}
.no{display:inline-block;width:18px;height:3px;background:rgba(255,255,255,.28);border-radius:2px}
.foot{display:flex;justify-content:space-between;align-items:center;margin-top:30px;gap:20px}
.foot p{font-size:22px;color:#cfd5e2;line-height:1.5;max-width:700px}
.dom{font-size:38px;font-weight:800;color:#E3B55A;direction:ltr}
"""

def fix(t):
    return re.sub(r"و([A-Za-z])", r"و \1", t)

def page(d):
    ar = d["lang"] == "ar"
    e = lambda s: html.escape(fix(s) if ar else s)
    n = len(d["tiers"])
    labw = 330 if n >= 5 else 380
    head = "".join(
        f'<th class="{"col-basic" if t["basic"] else ""}">'
        + (f'<span class="tag b">{"الأساسية" if ar else "Basic"}</span>' if t["basic"] else (f'<span class="tag f">{"الأكثر طلباً" if ar else "Popular"}</span>' if t["featured"] else ""))
        + f'<span class="n">{e(t["name"])}</span><span class="p">{t["price"]} <small>{"ريال" if ar else "SAR"}</small></span></th>'
        for t in d["tiers"])
    body = ""
    for r in d["rows"]:
        cells = ""
        for t, c in zip(d["tiers"], r["cells"]):
            cls = "v col-basic" if t["basic"] else "v"
            inner = '<span class="ok"></span>' if c is True else ('<span class="no"></span>' if c is False or c == "—" else e(c))
            cells += f'<td class="{cls}">{inner}</td>'
        body += f'<tr class="{"spec" if r.get("spec") else ""}"><td class="lab">{e(r["label"])}</td>{cells}</tr>'
    chip = "مقارنة الباقات" if ar else "Package comparison"
    title = d["title"]
    frm = (f'تبدأ من <b>{d["from"]}</b> ريال، تُدفع مرة واحدة' if ar else f'Starting from <b>{d["from"]}</b> SAR, paid once')
    foot = ("كل باقة أعلى تشمل كل ما في الباقة التي قبلها. الأسعار بالريال السعودي وتُدفع مرة واحدة." if ar
            else "Each higher package includes everything in the one before it. Prices in SAR, paid once.")
    return f"""<!doctype html><html lang="{d['lang']}" dir="{'rtl' if ar else 'ltr'}"><head><meta charset="utf-8"><style>{CSS.replace('LABW', str(labw))}</style></head>
<body><div class="bg"></div><div class="frame"></div><div class="wrap">
<div class="top"><img src="{logo_uri}"><span class="chip">{chip}</span></div>
<h1>{e(title)}</h1><div class="from">{frm}</div>
<table><thead><tr><th class="lab"></th>{head}</tr></thead><tbody>{body}</tbody></table>
<div class="foot"><p>{e(foot)}</p><span class="dom">hassandev.sa</span></div>
</div></body></html>"""

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    pg = b.new_page(viewport={"width": 1080, "height": 1000})
    sizes = {}
    for d in data:
        name = f"compare-{d['cat']}-{d['lang']}"
        pg.set_content(page(d)); pg.wait_for_timeout(300)
        h = pg.evaluate("Math.ceil(document.querySelector('.wrap').getBoundingClientRect().height)")
        pg.set_viewport_size({"width": 1080, "height": h})
        png = OUT / f"{name}.png"
        pg.screenshot(path=str(png), full_page=False)
        Image.open(png).convert("RGB").save(OUT / f"{name}.webp", "WEBP", quality=86, method=6)
        if extra:
            extra.mkdir(parents=True, exist_ok=True)
            (extra / f"{name}.png").write_bytes(png.read_bytes())
        sizes[name] = Image.open(png).size[1]
        print(name, h)
    b.close()
    (ROOT / "lib/compare-images.json").write_text(json.dumps(sizes, indent=2) + "\n")
