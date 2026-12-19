"""Side-by-side before/after images + a contact sheet. usage: python3 compare.py"""
from PIL import Image, ImageDraw, ImageFont
import os, glob
B, A, O = "session-01/screenshots/before", "session-01/screenshots/pass-3", "session-01/comparisons"
os.makedirs(O, exist_ok=True)
try: F = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 28)
except Exception: F = ImageFont.load_default()
def pair(name, b, a, target_w=None, maxh=None):
    ib, ia = Image.open(f"{B}/{b}").convert("RGB"), Image.open(f"{A}/{a}").convert("RGB")
    if target_w:
        ib = ib.resize((target_w, round(ib.height * target_w / ib.width)), Image.LANCZOS); ia = ia.resize((target_w, round(ia.height * target_w / ia.width)), Image.LANCZOS)
    h = max(ib.height, ia.height); pad, head = 24, 56
    c = Image.new("RGB", (ib.width + ia.width + pad * 3, h + head + pad), (255, 255, 255)); d = ImageDraw.Draw(c)
    d.text((pad, 12), f"BEFORE  ({ib.height}px)", fill=(150, 30, 30), font=F); d.text((ib.width + pad * 2, 12), f"AFTER  ({ia.height}px)", fill=(20, 90, 50), font=F)
    c.paste(ib, (pad, head)); c.paste(ia, (ib.width + pad * 2, head)); c.save(f"{O}/{name}.png", optimize=True); print(name, ib.size, ia.size)
pair("hero-desktop", "home-desktop-fold.png", "home-desktop-fold.png")
pair("hero-mobile", "home-mobile-fold.png", "home-mobile-fold.png")
pair("home-full-desktop", "home-desktop-full.png", "home-desktop-full.png", 720)
pair("home-full-mobile", "home-mobile-full.png", "home-mobile-full.png")
for n in ["research", "research-detail", "publications", "education", "experience", "contact"]:
    pair(f"{n}-desktop", f"{n}-desktop-full.png", f"{n}-desktop-full.png", 720)
pair("gallery-desktop", "gallery-desktop-full.png", "gallery-desktop-full.png", 720)
pair("navigation-mobile-open", "navigation-mobile-open.png", "navigation-mobile-open.png")
pair("navigation-desktop-scrolled", "navigation-desktop-scrolled.png", "navigation-desktop-scrolled.png")
pair("footer-desktop", "footer-desktop.png", "footer-desktop.png", 720)
# contact sheet: desktop folds of every route, before above after
routes = ["home", "research", "research-detail", "publications", "education", "experience", "gallery", "contact", "about", "recognition", "cv", "404"]
tw, th, pad, cols = 360, 225, 16, 4; rows = (len(routes) + cols - 1) // cols
sheet = Image.new("RGB", (cols * (tw + pad) + pad, rows * (2 * th + 70 + pad) + pad + 50), (245, 247, 243)); d = ImageDraw.Draw(sheet)
d.text((pad, 10), "Contact sheet: desktop 1440 folds. Top = before, bottom = after (Session 01)", fill=(11, 36, 22), font=F)
for i, r in enumerate(routes):
    x = pad + (i % cols) * (tw + pad); y = 56 + (i // cols) * (2 * th + 70 + pad)
    d.text((x, y), r, fill=(11, 36, 22), font=F)
    for k, base in enumerate([B, A]):
        im = Image.open(f"{base}/{r}-desktop-fold.png").convert("RGB").resize((tw, th), Image.LANCZOS); sheet.paste(im, (x, y + 36 + k * (th + 6)))
sheet.save(f"{O}/contact-sheet.png", optimize=True); print("sheet", sheet.size)
