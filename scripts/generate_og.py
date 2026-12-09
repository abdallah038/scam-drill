from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
SHARE = ROOT / "share"
BASE_URL = "https://abdallah038.github.io/scam-drill"
WIDTH, HEIGHT = 1200, 630
COLORS = {
    "primary": "#4F46E5", "dark": "#1E1B4B", "muted": "#475569",
    "background": "#EEF2FF", "border": "#C7D2FE", "white": "#FFFFFF",
    "green": "#DCFCE7", "green_text": "#14532D", "red": "#FEE2E2", "red_text": "#991B1B",
}
FONT_REGULAR = "C:/Windows/Fonts/arial.ttf"
FONT_BOLD = "C:/Windows/Fonts/arialbd.ttf"


def font(size, bold=False):
    return ImageFont.truetype(FONT_BOLD if bold else FONT_REGULAR, size)


def gradient():
    image = Image.new("RGB", (WIDTH, HEIGHT), COLORS["background"])
    draw = ImageDraw.Draw(image)
    start = (238, 242, 255)
    end = (199, 210, 254)
    for y in range(HEIGHT):
        ratio = y / HEIGHT
        color = tuple(round(start[i] + (end[i] - start[i]) * ratio) for i in range(3))
        draw.line((0, y, WIDTH, y), fill=color)
    draw.rectangle((0, 0, WIDTH, 26), fill=COLORS["primary"])
    return image


def centered(draw, text, y, size, color, bold=False):
    draw.text((WIDTH / 2, y), text, font=font(size, bold), fill=color, anchor="mm")


def shield(draw, center, radius=58):
    x, y = center
    draw.rounded_rectangle((x - radius, y - radius, x + radius, y + radius), radius=24, fill=COLORS["primary"], outline=COLORS["dark"], width=4)
    points = [(x, y - 37), (x - 27, y - 25), (x - 27, y + 2), (x - 20, y + 24), (x, y + 39), (x + 20, y + 24), (x + 27, y + 2), (x + 27, y - 25)]
    draw.polygon(points, fill=COLORS["white"])
    draw.line((x - 15, y + 1, x - 4, y + 13, x + 17, y - 12), fill=COLORS["primary"], width=7, joint="curve")


def main_card():
    image = gradient()
    draw = ImageDraw.Draw(image)
    shield(draw, (105, 100), 48)
    draw.text((170, 78), "SCAM DRILL", font=font(32, True), fill=COLORS["dark"])
    draw.text((70, 185), "The voice sounds real.", font=font(55, True), fill=COLORS["dark"])
    draw.text((70, 255), "Your next move matters.", font=font(55, True), fill=COLORS["primary"])
    draw.text((70, 345), "8 realistic cases. Spot the evidence.", font=font(29), fill=COLORS["muted"])
    draw.text((70, 388), "Learn the safe response — in English + Arabic.", font=font(29), fill=COLORS["muted"])
    draw.rounded_rectangle((70, 465, 530, 530), radius=18, fill=COLORS["primary"], outline=COLORS["dark"], width=3)
    draw.text((95, 484), "FREE MOBILE BROWSER GAME", font=font(23, True), fill=COLORS["white"])
    draw.rounded_rectangle((770, 105, 1115, 525), radius=40, fill="#17152F", outline=COLORS["dark"], width=5)
    draw.text((942, 165), "INCOMING CALL · UNKNOWN", font=font(17, True), fill="#A5B4FC", anchor="mm")
    draw.text((942, 235), "Mom, it's me…", font=font(39, True), fill=COLORS["white"], anchor="mm")
    draw.text((942, 285), "The voice is identical.", font=font(23), fill="#C7D2FE", anchor="mm")
    draw.rounded_rectangle((805, 340, 1080, 403), radius=15, fill=COLORS["green"])
    draw.text((942, 371), "CALL THE SAVED NUMBER", font=font(18, True), fill=COLORS["green_text"], anchor="mm")
    draw.rounded_rectangle((805, 423, 1080, 486), radius=15, fill="#3B2742")
    draw.text((942, 454), "SEND ON VOICE ALONE", font=font(18, True), fill="#FECACA", anchor="mm")
    draw.text((70, 590), "Built for poidh bounty #1586", font=font(20, True), fill=COLORS["dark"])
    draw.text((1130, 590), "Pause. Verify. Then act.", font=font(20), fill=COLORS["muted"], anchor="ra")
    image.save(ASSETS / "og.png", optimize=True)


def share_card(band, low, high, rank, habit):
    image = gradient()
    draw = ImageDraw.Draw(image)
    shield(draw, (600, 105), 52)
    centered(draw, "SCAM DRILL · VERIFICATION REPORT", 188, 26, COLORS["dark"], True)
    centered(draw, f"SCORE BAND {low}–{high} / 100", 268, 58, COLORS["primary"], True)
    centered(draw, rank, 350, 48, COLORS["dark"], True)
    centered(draw, habit, 418, 27, COLORS["muted"])
    draw.rounded_rectangle((280, 475, 920, 535), radius=16, fill=COLORS["primary"])
    centered(draw, "PLAY THE 5-MINUTE SAFETY GAME", 505, 22, COLORS["white"], True)
    centered(draw, "POIDH BOUNTY #1586  ·  abdallah038.github.io/scam-drill", 585, 18, COLORS["dark"])
    directory = SHARE / str(band)
    directory.mkdir(parents=True, exist_ok=True)
    image.save(directory / "og.png", optimize=True)
    title = f"Scam Drill result: {rank} ({low}–{high}/100)"
    html = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><meta name="description" content="{habit} Play Scam Drill free.">
<meta property="og:type" content="website"><meta property="og:title" content="{title}">
<meta property="og:description" content="{habit} Built for poidh bounty #1586.">
<meta property="og:image" content="{BASE_URL}/share/{band}/og.png"><meta property="og:url" content="{BASE_URL}/share/{band}/">
<meta name="twitter:card" content="summary_large_image"><link rel="icon" href="../../assets/favicon.svg">
<style>body{{margin:0;min-height:100vh;display:grid;place-items:center;background:#eef2ff;color:#1e1b4b;font:18px system-ui,sans-serif}}main{{width:min(680px,90%);padding:48px 24px;text-align:center;background:white;border:3px solid #1e1b4b;border-radius:28px;box-shadow:8px 10px 0 #c7d2fe}}img{{max-width:100%;border-radius:18px}}a{{display:inline-block;margin-top:20px;padding:15px 24px;background:#4f46e5;color:white;border:3px solid #1e1b4b;border-radius:15px;box-shadow:0 5px 0 #1e1b4b;font-weight:800;text-decoration:none}}small{{display:block;margin-top:18px;color:#475569}}</style></head>
<body><main><img src="og.png" width="1200" height="630" alt="{title}"><h1>{rank}</h1><p>{habit}</p><a href="../../">Play Scam Drill free</a><small>Eight realistic cases · English + Arabic · poidh bounty #1586</small></main></body></html>"""
    (directory / "index.html").write_text(html, encoding="utf-8")


if __name__ == "__main__":
    ASSETS.mkdir(exist_ok=True)
    SHARE.mkdir(exist_ok=True)
    main_card()
    bands = [
        (0, 0, 20, "Careful Observer", "Every pause is progress. Verify before you act."),
        (1, 21, 40, "Link Checker", "Check the details independently, not the pressure."),
        (2, 41, 60, "Verification Pro", "Good instincts. Make verification automatic."),
        (3, 61, 80, "Family Shield", "Strong work. Pause and verify with your family."),
        (4, 81, 100, "Scam Guardian", "Excellent instincts. Help others pause and verify."),
    ]
    for args in bands:
        share_card(*args)
    print("Generated main OG image and 5 score-band share pages.")
