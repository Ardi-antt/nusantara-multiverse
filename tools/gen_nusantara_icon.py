"""Generate official NUSANTARA MULTIVERSE app icons (512, 192, maskable-512) using authentic game sprites."""
import math
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "assets" / "icons"
SPRITES = ROOT / "assets" / "sprites"
FONT_PIXEL = str(ROOT / "assets" / "PressStart2P.ttf")


def load_font(size: int, prefer_pixel: bool = False):
    candidates = (
        [FONT_PIXEL, "C:/Windows/Fonts/impact.ttf", "C:/Windows/Fonts/arialbd.ttf"]
        if prefer_pixel
        else ["C:/Windows/Fonts/impact.ttf", "C:/Windows/Fonts/segoeuib.ttf", "C:/Windows/Fonts/arialbd.ttf", FONT_PIXEL]
    )
    for c in candidates:
        try:
            return ImageFont.truetype(c, size)
        except Exception:
            pass
    return ImageFont.load_default()


def crop_bust(path: Path, top_ratio: float = 0.0, height_ratio: float = 0.66, flip: bool = False) -> Image.Image:
    im = Image.open(path).convert("RGBA")
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    w, h = im.size
    y0 = int(h * top_ratio)
    y1 = min(h, int(h * (top_ratio + height_ratio)))
    bust = im.crop((0, y0, w, y1))
    if flip:
        bust = bust.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    return bust


def draw_text_outlined(draw: ImageDraw.ImageDraw, pos, text: str, font, fill, outline, width: int = 4, shadow=None):
    x, y = pos
    if shadow:
        sx, sy, sc = shadow
        draw.text((x + sx, y + sy), text, font=font, fill=sc, anchor="mm")
    for ox in range(-width, width + 1):
        for oy in range(-width, width + 1):
            if ox * ox + oy * oy <= width * width + 1:
                draw.text((x + ox, y + oy), text, font=font, fill=outline, anchor="mm")
    draw.text((x, y), text, font=font, fill=fill, anchor="mm")


def build_background(size: int) -> Image.Image:
    yy, xx = np.mgrid[0:size, 0:size].astype(np.float32)
    cx, cy = size * 0.5, size * 0.48
    dx = (xx - cx) / (size * 0.5)
    dy = (yy - cy) / (size * 0.5)
    dist = np.sqrt(dx * dx + dy * dy)
    ang = np.arctan2(dy, dx)

    # Split crimson-red (left) vs electric sapphire-blue (right) cosmic multiverse rift
    split = np.clip((dx + 0.14 * dy) * 2.4, -1.0, 1.0)
    t_right = 0.5 + 0.5 * split

    r_l, g_l, b_l = 178.0, 22.0, 32.0
    r_r, g_r, b_r = 16.0, 74.0, 212.0

    r = r_l * (1.0 - t_right) + r_r * t_right
    g = g_l * (1.0 - t_right) + g_r * t_right
    b = b_l * (1.0 - t_right) + b_r * t_right

    # Radial sunburst rays
    rays = 0.5 + 0.5 * np.sin(ang * 14.0)
    ray_boost = (rays ** 3) * np.clip(1.25 - dist * 0.85, 0.0, 1.0) * 52.0

    # Deep navy vignette at corners + warm golden core behind emblem
    vign = np.clip(1.0 - (dist ** 1.7) * 0.55, 0.22, 1.0)
    core = np.exp(-dist * dist * 4.5)

    # Diagonal golden dimensional rift line down center
    rift_d = np.abs(dx + 0.14 * dy)
    rift_glow = np.exp(-(rift_d * 18.0) ** 2)

    R = np.clip(r * vign + ray_boost + core * 95.0 + rift_glow * 255.0, 0, 255)
    G = np.clip(g * vign + ray_boost * 0.78 + core * 64.0 + rift_glow * 215.0, 0, 255)
    B = np.clip(b * vign + ray_boost * 0.45 + core * 18.0 + rift_glow * 90.0, 0, 255)

    arr = np.stack([R, G, B, np.full_like(R, 255.0)], axis=-1).astype(np.uint8)
    return Image.fromarray(arr, "RGBA")


def draw_garuda_wings(img: Image.Image, cx: int, cy: int, scale: float = 1.0):
    overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    for side in (-1, 1):
        # 3 layered golden feathers per side
        for idx, (ox, oy, w, h) in enumerate([
            (95, -52, 108, 34),
            (108, -12, 118, 32),
            (94, 28, 96, 28),
        ]):
            pts = [
                (cx + side * int(ox * scale), cy + int(oy * scale)),
                (cx + side * int((ox + w) * scale), cy + int((oy - 22 + idx * 8) * scale)),
                (cx + side * int((ox + w * 0.82) * scale), cy + int((oy + h) * scale)),
                (cx + side * int((ox - 12) * scale), cy + int((oy + h * 0.7) * scale)),
            ]
            d.polygon(pts, fill=(255, 198, 48, 175), outline=(255, 244, 170, 220))
    glow = overlay.filter(ImageFilter.GaussianBlur(6))
    img.alpha_composite(glow)
    img.alpha_composite(overlay)


def paste_fighter(canvas: Image.Image, sprite_name: str, cx: int, bottom_y: int, target_h: int,
                  flip: bool = False, glow_rgb=(255, 210, 80), top_ratio=0.0, height_ratio=0.68):
    p = SPRITES / sprite_name
    if not p.exists():
        return
    bust = crop_bust(p, top_ratio=top_ratio, height_ratio=height_ratio, flip=flip)
    bw, bh = bust.size
    scale = target_h / max(1, bh)
    nw, nh = max(1, int(bw * scale)), max(1, int(bh * scale))
    bust = bust.resize((nw, nh), Image.Resampling.LANCZOS)

    # Outer rim glow behind fighter
    alpha = bust.split()[-1]
    glow_layer = Image.new("RGBA", (nw + 24, nh + 24), (0, 0, 0, 0))
    tint = Image.new("RGBA", (nw, nh), glow_rgb + (210,))
    glow_layer.paste(tint, (12, 12), alpha)
    glow_layer = glow_layer.filter(ImageFilter.GaussianBlur(8))

    px = cx - nw // 2
    py = bottom_y - nh
    canvas.alpha_composite(glow_layer, (px - 12, py - 12))
    canvas.alpha_composite(bust, (px, py))


def render_icon(size: int = 512, maskable: bool = False) -> Image.Image:
    canvas = build_background(size)
    s = 0.78 if maskable else 1.0  # Adaptive icon safe zone keeps all content inside center ~72-78%
    cx, cy = size // 2, size // 2

    # Golden Garuda wings behind the heroes (shifted higher for heroic silhouette fill)
    draw_garuda_wings(canvas, cx, int(cy - 68 * s), scale=s * 1.12)

    # Multiverse flankers (back layer): Bima-X (left) & Ultraman Zero (right)
    paste_fighter(canvas, "bimax.png", cx - int(134 * s), int(cy + 108 * s), int(265 * s),
                  flip=False, glow_rgb=(255, 90, 40), top_ratio=0.0, height_ratio=0.66)
    paste_fighter(canvas, "uzero.png", cx + int(134 * s), int(cy + 108 * s), int(265 * s),
                  flip=True, glow_rgb=(56, 224, 255), top_ratio=0.0, height_ratio=0.66)

    # Nusantara lead duo (front hero layer): Raka (left-center) & Ayu (right-center)
    paste_fighter(canvas, "raka.png", cx - int(72 * s), int(cy + 148 * s), int(298 * s),
                  flip=False, glow_rgb=(255, 178, 52), top_ratio=0.0, height_ratio=0.62)
    paste_fighter(canvas, "ayu.png", cx + int(74 * s), int(cy + 148 * s), int(298 * s),
                  flip=True, glow_rgb=(110, 232, 255), top_ratio=0.0, height_ratio=0.62)

    # Bottom gradient plate for crisp readable arcade title banner
    plate = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    pd = ImageDraw.Draw(plate)
    banner_top = int(cy + 46 * s)
    banner_bot = int(cy + 196 * s)
    pd.rounded_rectangle(
        (cx - int(226 * s), banner_top, cx + int(226 * s), banner_bot),
        radius=int(24 * s),
        fill=(8, 14, 34, 225),
        outline=(255, 212, 82, 255),
        width=max(3, int(5 * s)),
    )
    # Merah-Putih ribbon stripe inside banner
    ry = int(banner_top + 78 * s)
    rh = max(4, int(7 * s))
    rw = int(172 * s)
    pd.rectangle((cx - rw, ry, cx, ry + rh), fill=(235, 36, 44, 255))
    pd.rectangle((cx, ry, cx + rw, ry + rh), fill=(255, 255, 255, 255))
    canvas.alpha_composite(plate)

    # Crisp Arcade Title Typography
    d = ImageDraw.Draw(canvas)
    f_nus = load_font(int(64 * s), prefer_pixel=False)
    f_mul = load_font(int(48 * s), prefer_pixel=False)
    draw_text_outlined(
        d, (cx, int(banner_top + 40 * s)), "NUSANTARA", f_nus,
        fill=(255, 76, 52, 255), outline=(255, 255, 255, 255),
        width=max(2, int(4 * s)), shadow=(0, int(4 * s), (36, 6, 8, 255))
    )
    draw_text_outlined(
        d, (cx, int(banner_top + 116 * s)), "MULTIVERSE", f_mul,
        fill=(255, 218, 74, 255), outline=(38, 16, 4, 255),
        width=max(2, int(4 * s)), shadow=(0, int(3 * s), (0, 0, 0, 230))
    )

    # Outer golden arcade bevel border (non-maskable only)
    if not maskable:
        d.rounded_rectangle((6, 6, size - 7, size - 7), radius=42, outline=(255, 214, 88, 255), width=10)
        d.rounded_rectangle((15, 15, size - 16, size - 16), radius=34, outline=(255, 248, 196, 150), width=3)

    return canvas


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    icon512 = render_icon(512, maskable=False)
    icon512.save(OUT_DIR / "icon-512.png", "PNG")
    icon512.resize((192, 192), Image.Resampling.LANCZOS).save(OUT_DIR / "icon-192.png", "PNG")
    mask512 = render_icon(512, maskable=True)
    mask512.save(OUT_DIR / "icon-maskable-512.png", "PNG")
    print("Generated official NUSANTARA MULTIVERSE icons (512, 192, maskable-512).")


if __name__ == "__main__":
    main()
