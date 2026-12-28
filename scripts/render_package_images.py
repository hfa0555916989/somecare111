"""صور الباقات 1080x1350 (عربي، كحلي وذهبي مع الشعار).
التشغيل: python3 scripts/render_package_images.py  (يحتاج playwright وخط Cairo)
يكتب public/images/packages/<slug>.png و .webp"""
import json, subprocess, pathlib, html, sys
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public/images/packages"
OUT.mkdir(parents=True, exist_ok=True)
data = json.loads(subprocess.check_output(["node", "scripts/package-data.mjs"], cwd=ROOT, stderr=subprocess.DEVNULL))
import os
if os.environ.get("ONLY"):
    data = [p for p in data if p["slug"].startswith(os.environ["ONLY"])]
logo = (ROOT / "public/images/logo-horizontal-dark.svg").read_text()
logo_uri = "data:image/svg+xml;base64," + __import__("base64").b64encode(logo.encode()).decode()
extra = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None

CSS = """
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1350px}
body{font-family:'Cairo','Noto Sans Arabic',sans-serif;direction:rtl;background:#0B1628;color:#F3F1EC;position:relative;overflow:hidden}
.bg{position:absolute;inset:0;background:radial-gradient(900px 600px at 100% 0%,rgba(212,168,75,.20),transparent 60%),radial-gradient(800px 700px at 0% 100%,rgba(30,60,120,.55),transparent 60%)}
.frame{position:absolute;inset:28px;border:2px solid rgba(212,168,75,.55);border-radius:36px}
.wrap{position:relative;height:100%;padding:70px 78px 64px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:center}
.top img{height:78px}
.chip{border:2px solid #D4A84B;color:#D4A84B;border-radius:999px;padding:6px 22px;font-size:26px;font-weight:700}
.cat{margin-top:44px;color:#D4A84B;font-size:34px;font-weight:700}
h1{font-size:76px;line-height:1.15;font-weight:800;margin-top:4px}
.price{display:flex;align-items:baseline;gap:16px;margin-top:22px}
.price b{font-size:120px;line-height:1;font-weight:800;color:#E3B55A;font-family:'Cairo','Noto Sans Arabic',sans-serif;letter-spacing:-2px}
.price span{font-size:36px;color:#cfd5e2;font-weight:600}
.specs{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.specs div{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:16px;padding:8px 18px;font-size:26px}
.specs div em{font-style:normal;color:#D4A84B;font-weight:700;margin-left:6px}
.plus{margin-top:30px;color:#D4A84B;font-size:28px;font-weight:700}
ul{list-style:none;margin-top:14px;display:grid;gap:10px}
li{position:relative;padding-right:46px;font-size:FSpx;line-height:1.35;font-weight:600}
li:before{content:"";position:absolute;right:0;top:.32em;width:30px;height:30px;border-radius:50%;background:#D4A84B}
li:after{content:"";position:absolute;right:9px;top:calc(.32em + 8px);width:12px;height:7px;border-left:4px solid #0B1628;border-bottom:4px solid #0B1628;transform:rotate(-45deg)}
li.old{color:#d5d9e1;font-weight:500}
li.old:before{background:transparent;border:3px solid #D4A84B;box-sizing:border-box}
li.old:after{border-color:#D4A84B}
li.new{color:#fff}
.plus small{font-size:22px;color:#cfd5e2;font-weight:500}
li.more:after{display:none}
.foot{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;gap:20px}
.inc{font-size:24px;color:#cfd5e2;line-height:1.5;max-width:640px}
.dom{font-size:44px;font-weight:800;color:#E3B55A;direction:ltr;letter-spacing:.5px}
"""

def fix(t):
    # «و» قبل كلمة لاتينية تنفصل بمسافة حتى يظهر الترتيب صحيحاً في الاتجاه من اليمين لليسار
    return __import__("re").sub(r"و([A-Za-z])", r"و \1", t)

def page(p):
    lvl = p["level"]
    fresh = p["fresh"] if lvl > 0 else []
    feats = p["features"]
    if len(feats) <= 9:
        items = [(x, x in fresh) for x in feats]
        tail = ""
    else:
        new = fresh[:9]
        old = [x for x in feats if x not in fresh][: max(0, 9 - len(new))]
        items = [(x, True) for x in new] + [(x, False) for x in old]
        rest = len(feats) - len(items)
        tail = f"وكل مزايا الباقات السابقة ({len(feats) - len(fresh)} ميزة)" if not old else f"و{rest} مزايا أخرى"
    n = len(items) + (1 if tail else 0)
    fs = 36 if n <= 4 else 33 if n <= 6 else 30 if n <= 8 else 27
    css = CSS.replace("FSpx", f"{fs}px")
    if n > 6:
        css += ".cat{margin-top:26px}h1{font-size:62px}.price b{font-size:100px}.specs{margin-top:18px;gap:8px}.specs div{font-size:23px;padding:6px 14px}.plus{margin-top:16px}ul{gap:6px}li{font-size:28px}"
    specs = "".join(f"<div><em>{html.escape(k)}:</em>{html.escape(fix(v))}</div>" for k, v in p["specs"] if k not in ("الدعم", "مدة الباقة"))
    plus = '<p class="plus">المزايا <small>(الجديد في هذه الباقة بالذهبي)</small>:</p>' if lvl > 0 else '<p class="plus">تشمل:</p>'
    lis = "".join(f'<li class="{"new" if isnew or lvl == 0 else "old"}">{html.escape(fix(x))}</li>' for x, isnew in items)
    if tail:
        lis += f'<li class="old more">{html.escape(tail)}</li>'
    yearly = p.get("yearly")
    annual = p.get("annualPlan")
    chip = '<span class="chip">الخيار المقترح</span>' if p["featured"] else ('<span class="chip">دفع سنوي</span>' if annual else '<span class="chip">من السنة الثانية</span>' if yearly else '<span class="chip">سعر ثابت مرة واحدة</span>')
    unit = "ريال · سنوياً" if yearly or annual else "ريال · مرة واحدة"
    inc = "سعر ثابت يُدفع مرة واحدة، بدون اشتراكات شهرية" if p["slug"].startswith("website-") else ("يشمل: " + "، ".join(p["included"])) if p.get("custom_included") else "دفع سنوي مقدّم فقط، بلا خيار شهري" if annual else "السنة الأولى من الدعم مجانية مع كل متجر. الدفع مقدّم سنوياً" if yearly else "يشمل: دومين واستضافة ودعم فني لسنة، وضبط SEO، وتحديثات أمنية مستمرة"
    return f"""<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>{css}</style></head><body>
<div class="bg"></div><div class="frame"></div>
<div class="wrap">
 <div class="top"><img src="{logo_uri}">{chip}</div>
 <p class="cat">{html.escape(p['cat'])}</p>
 <h1>{html.escape(fix(p['name']))}</h1>
 <div class="price"><b>{p['price']}</b><span>{unit}</span></div>
 <div class="specs">{specs}</div>
 {plus}
 <ul>{lis}</ul>
 <div class="foot"><p class="inc">{inc}</p><p class="dom">[hassandev.sa]</p></div>
</div></body></html>"""

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="/usr/bin/google-chrome")
    pg = b.new_page(viewport={"width": 1080, "height": 1350}, device_scale_factor=1)
    for p in data:
        pg.set_content(page(p), wait_until="load")
        pg.evaluate("document.fonts.ready")
        over = pg.evaluate("document.querySelector('.foot').getBoundingClientRect().bottom > 1290 || document.querySelector('ul').getBoundingClientRect().bottom > document.querySelector('.foot').getBoundingClientRect().top")
        png = OUT / f"{p['slug']}.png"
        pg.screenshot(path=str(png))
        from PIL import Image
        Image.open(png).save(OUT / f"{p['slug']}.webp", "WEBP", quality=90, method=6)
        print(p["slug"], "OVERFLOW" if over else "ok")
        if extra:
            extra.mkdir(parents=True, exist_ok=True)
            (extra / png.name).write_bytes(png.read_bytes())
    b.close()
