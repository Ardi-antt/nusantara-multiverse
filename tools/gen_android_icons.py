"""Generate native Android launcher icons and dark splash screens from assets/icons."""
import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
RES = ROOT / "android" / "app" / "src" / "main" / "res"
ICON_SRC = ROOT / "assets" / "icons" / "icon-512.png"
MASKABLE_SRC = ROOT / "assets" / "icons" / "icon-maskable-512.png"

BG_RGB = (7, 10, 18)  # #070a12 dark arcade theme


def make_round(img: Image.Image) -> Image.Image:
    size = img.size[0]
    mask = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((0, 0, size - 1, size - 1), fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(img.convert("RGBA"), (0, 0), mask)
    return out


def make_splash(icon: Image.Image, width: int, height: int) -> Image.Image:
    canvas = Image.new("RGBA", (width, height), BG_RGB + (255,))
    side = min(width, height)
    logo_size = max(96, int(side * 0.44))
    logo = icon.convert("RGBA").resize((logo_size, logo_size), Image.Resampling.LANCZOS)
    x = (width - logo_size) // 2
    y = int((height - logo_size) * 0.44)
    canvas.alpha_composite(logo, (x, y))

    # Subtle developer signature underneath emblem
    draw = ImageDraw.Draw(canvas)
    fsz = max(12, int(side * 0.048))
    try:
        font = ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", fsz)
    except Exception:
        font = ImageFont.load_default()
    draw.text((width // 2, y + logo_size + max(18, int(side * 0.07))), "arstudiodev", font=font, fill=(255, 214, 96, 220), anchor="mm")
    return canvas.convert("RGB")


def main() -> None:
    if not ICON_SRC.exists():
        raise FileNotFoundError(f"Missing {ICON_SRC}")
    icon = Image.open(ICON_SRC).convert("RGBA")
    maskable = Image.open(MASKABLE_SRC).convert("RGBA") if MASKABLE_SRC.exists() else icon

    # Standard Android mipmap sizes
    mipmap_legacy = {
        "mipmap-mdpi": 48,
        "mipmap-hdpi": 72,
        "mipmap-xhdpi": 96,
        "mipmap-xxhdpi": 144,
        "mipmap-xxxhdpi": 192,
    }
    mipmap_adaptive_fg = {
        "mipmap-mdpi": 108,
        "mipmap-hdpi": 162,
        "mipmap-xhdpi": 216,
        "mipmap-xxhdpi": 324,
        "mipmap-xxxhdpi": 432,
    }

    for folder, px in mipmap_legacy.items():
        d = RES / folder
        d.mkdir(parents=True, exist_ok=True)
        resized = icon.resize((px, px), Image.Resampling.LANCZOS)
        resized.save(d / "ic_launcher.png", "PNG")
        make_round(resized).save(d / "ic_launcher_round.png", "PNG")

        fg_px = mipmap_adaptive_fg[folder]
        fg = maskable.resize((fg_px, fg_px), Image.Resampling.LANCZOS)
        fg.save(d / "ic_launcher_foreground.png", "PNG")

    # Adaptive icon background color XML
    values_dir = RES / "values"
    values_dir.mkdir(parents=True, exist_ok=True)
    bg_xml = values_dir / "ic_launcher_background.xml"
    bg_xml.write_text(
        '<?xml version="1.0" encoding="utf-8"?>\n'
        "<resources>\n"
        '    <color name="ic_launcher_background">#070A12</color>\n'
        "</resources>\n",
        encoding="utf-8",
    )

    # Replace every existing splash.png across drawable* folders keeping exact target dimensions
    splash_count = 0
    for root_dir, _, files in os.walk(RES):
        for fname in files:
            if fname == "splash.png":
                p = Path(root_dir) / fname
                with Image.open(p) as existing:
                    w, h = existing.size
                splash = make_splash(icon, w, h)
                splash.save(p, "PNG")
                splash_count += 1

    print(f"Generated Android mipmap icons (5 densities) + {splash_count} splash screens + ic_launcher_background.xml")


if __name__ == "__main__":
    main()
