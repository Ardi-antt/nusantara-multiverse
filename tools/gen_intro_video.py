"""Generate a 5.2-second 16:9 H.264 MP4 cinematic intro video for arstudiodev -> NUSANTARA MULTIVERSE."""
import math
import os
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SPRITES = ROOT / "assets" / "sprites"
OUT_VIDEO = ROOT / "assets" / "video" / "intro_arstudiodev.mp4"
QA_SHEET = Path(r"C:\Users\MyBook Hype AMD\.gemini\antigravity\brain\1b1bc955-b4d8-41e9-9f48-1535ce2aaa80\qa_intro_video_frames.png")

W, H = 960, 540
FPS = 30
TOTAL_FRAMES = 156  # 5.2 seconds


def ease_out_cubic(t: float) -> float:
    t = max(0.0, min(1.0, t))
    return 1.0 - (1.0 - t) ** 3


def ease_out_back(t: float) -> float:
    t = max(0.0, min(1.0, t))
    c1 = 1.70158
    c3 = c1 + 1.0
    return 1.0 + c3 * ((t - 1.0) ** 3) + c1 * ((t - 1.0) ** 2)


def ease_in_out(t: float) -> float:
    t = max(0.0, min(1.0, t))
    return t * t * (3.0 - 2.0 * t)


def load_font(size: int, style: str = "bold"):
    paths = {
        "impact": ["C:/Windows/Fonts/impact.ttf", "C:/Windows/Fonts/arialbd.ttf"],
        "bold": ["C:/Windows/Fonts/segoeuib.ttf", "C:/Windows/Fonts/arialbd.ttf"],
        "clean": ["C:/Windows/Fonts/segoeui.ttf", "C:/Windows/Fonts/arial.ttf"],
        "pixel": [str(ROOT / "assets" / "PressStart2P.ttf"), "C:/Windows/Fonts/arialbd.ttf"],
    }.get(style, ["C:/Windows/Fonts/segoeuib.ttf"])
    for p in paths:
        try:
            return ImageFont.truetype(p, size)
        except Exception:
            pass
    return ImageFont.load_default()


def draw_outlined(draw, pos, text, font, fill, outline, width=3, shadow=None):
    x, y = pos
    if shadow:
        draw.text((x + shadow[0], y + shadow[1]), text, font=font, fill=shadow[2], anchor="mm")
    for ox in range(-width, width + 1):
        for oy in range(-width, width + 1):
            if ox * ox + oy * oy <= width * width + 1:
                draw.text((x + ox, y + oy), text, font=font, fill=outline, anchor="mm")
    draw.text((x, y), text, font=font, fill=fill, anchor="mm")


def load_fighter_bust(fname: str, target_h: int, flip: bool = False, glow_rgb=(255, 200, 70), height_ratio=0.72):
    p = SPRITES / fname
    if not p.exists():
        return None
    im = Image.open(p).convert("RGBA")
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    bw, bh = im.size
    im = im.crop((0, 0, bw, min(bh, int(bh * height_ratio))))
    if flip:
        im = im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    sc = target_h / max(1, im.size[1])
    nw, nh = max(1, int(im.size[0] * sc)), max(1, int(im.size[1] * sc))
    im = im.resize((nw, nh), Image.Resampling.LANCZOS)

    pad = 14
    out = Image.new("RGBA", (nw + pad * 2, nh + pad * 2), (0, 0, 0, 0))
    alpha = im.split()[-1]
    tint = Image.new("RGBA", (nw, nh), glow_rgb + (210,))
    glow = Image.new("RGBA", out.size, (0, 0, 0, 0))
    glow.paste(tint, (pad, pad), alpha)
    glow = glow.filter(ImageFilter.GaussianBlur(7))
    out.alpha_composite(glow)
    out.alpha_composite(im, (pad, pad))
    return out


def build_base_grids():
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    nx = (xx - W * 0.5) / (W * 0.5)
    ny = (yy - H * 0.5) / (H * 0.5)
    dist = np.sqrt(nx * nx * 1.15 + ny * ny)
    ang = np.arctan2(ny, nx)
    return nx, ny, dist, ang


def main():
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)
    nx, ny, dist, ang = build_base_grids()

    # Pre-build deterministic floating embers / starfield
    rng = np.random.default_rng(2026)
    n_sparks = 85
    sp_x = rng.uniform(0, W, n_sparks)
    sp_y = rng.uniform(0, H, n_sparks)
    sp_vx = rng.uniform(-1.2, 1.2, n_sparks)
    sp_vy = rng.uniform(-2.6, -0.7, n_sparks)
    sp_sz = rng.uniform(1.5, 4.2, n_sparks)
    sp_col = rng.choice([0, 1, 2], size=n_sparks)  # 0=gold, 1=cyan, 2=crimson

    # Pre-load crisp fighter hero sprites for Act 2 (NUSANTARA MULTIVERSE reveal)
    fighters = {
        "baryon": load_fighter_bust("baryon.png", 250, flip=False, glow_rgb=(255, 110, 32), height_ratio=0.72),
        "bimax":  load_fighter_bust("bimax.png",  280, flip=False, glow_rgb=(255, 68, 42),  height_ratio=0.72),
        "raka":   load_fighter_bust("raka.png",   315, flip=False, glow_rgb=(255, 204, 68), height_ratio=0.72),
        "ayu":    load_fighter_bust("ayu.png",    315, flip=True,  glow_rgb=(76, 224, 255), height_ratio=0.72),
        "uzero":  load_fighter_bust("uzero.png",  280, flip=True,  glow_rgb=(56, 200, 255), height_ratio=0.72),
        "kratos": load_fighter_bust("kratos_old.png", 250, flip=True, glow_rgb=(110, 228, 255), height_ratio=0.72),
    }

    # Fonts
    f_studio_ar = load_font(94, "impact")
    f_studio_sub = load_font(26, "bold")
    f_tag = load_font(19, "bold")
    f_title_nus = load_font(86, "impact")
    f_title_mul = load_font(62, "impact")
    f_title_sub = load_font(20, "bold")

    # Pre-render static Act 2 background (crimson left vs sapphire right multiverse starburst)
    split = np.clip((nx + 0.12 * ny) * 2.5, -1.0, 1.0)
    tr = 0.5 + 0.5 * split
    bg2_r = 165.0 * (1.0 - tr) + 12.0 * tr
    bg2_g = 18.0 * (1.0 - tr) + 64.0 * tr
    bg2_b = 28.0 * (1.0 - tr) + 196.0 * tr
    vign2 = np.clip(1.0 - (dist ** 1.65) * 0.58, 0.16, 1.0)
    bg2_base = np.stack([bg2_r * vign2, bg2_g * vign2, bg2_b * vign2], axis=-1)

    writer = cv2.VideoWriter(str(OUT_VIDEO), cv2.VideoWriter_fourcc(*"avc1"), FPS, (W, H))
    if not writer.isOpened():
        raise RuntimeError("Could not open H.264 avc1 VideoWriter")

    qa_indices = [12, 42, 72, 96, 124, 144]
    qa_frames = []

    for fi in range(TOTAL_FRAMES):
        t = fi / FPS  # seconds 0.0 -> 5.2

        # ---------------- ACT 1 (0.0s - 3.25s): arstudiodev Studio Intro ----------------
        if fi < 98:
            # Deep obsidian cosmic nebula + animated rotating prism rays
            ray_val = 0.5 + 0.5 * np.sin(ang * 8.0 + t * 2.2)
            radial = np.exp(-dist * dist * (3.2 - 1.4 * ease_out_cubic(min(1.0, t / 1.4))))
            bg_r = 6.0 + radial * 34.0 + (ray_val ** 4) * radial * 48.0
            bg_g = 10.0 + radial * 24.0 + (ray_val ** 4) * radial * 32.0
            bg_b = 22.0 + radial * 62.0 + (ray_val ** 4) * radial * 72.0

            # Opening dimensional slash (0.0s -> 1.1s)
            if t < 1.35:
                p_slash = ease_out_cubic(t / 0.85)
                slash_fade = max(0.0, 1.0 - max(0.0, (t - 0.75) / 0.6))
                d_line = np.abs(ny + nx * 0.28)
                x_mask = np.clip((p_slash * 2.4 - (nx + 1.15)) * 5.0, 0.0, 1.0)
                beam = np.exp(-(d_line * (26.0 - 10.0 * slash_fade)) ** 2) * x_mask * slash_fade
                bg_r = np.clip(bg_r + beam * 255.0, 0, 255)
                bg_g = np.clip(bg_g + beam * 215.0, 0, 255)
                bg_b = np.clip(bg_b + beam * 120.0, 0, 255)

            # Flash impact at 0.95s when arstudiodev reveals
            if 0.85 <= t <= 1.45:
                flash = math.exp(-((t - 0.98) / 0.16) ** 2) * 145.0
                bg_r = np.clip(bg_r + flash * 1.0, 0, 255)
                bg_g = np.clip(bg_g + flash * 0.88, 0, 255)
                bg_b = np.clip(bg_b + flash * 0.55, 0, 255)

            frame_rgb = np.stack([bg_r, bg_g, bg_b], axis=-1).clip(0, 255).astype(np.uint8)
            img = Image.fromarray(frame_rgb, "RGB").convert("RGBA")
            draw = ImageDraw.Draw(img)

            # Floating studio embers
            for i in range(n_sparks):
                px = (sp_x[i] + sp_vx[i] * fi * 2.0) % W
                py = (sp_y[i] + sp_vy[i] * fi * 2.2) % H
                sz = sp_sz[i]
                al = int(120 + 100 * math.sin(fi * 0.2 + i))
                col = (255, 214, 92, al) if sp_col[i] == 0 else ((84, 234, 255, al) if sp_col[i] == 1 else (255, 92, 74, al))
                draw.ellipse((px - sz, py - sz, px + sz, py + sz), fill=col)

            # Rotating diamond/prism studio emblem behind "arstudiodev" (reveals at t >= 0.75s)
            if t >= 0.65:
                rev = ease_out_back((t - 0.65) / 0.55)
                alpha_f = min(1.0, (t - 0.65) / 0.35)
                if t > 2.85:
                    alpha_f *= max(0.0, 1.0 - (t - 2.85) / 0.38)
                cx, cy = W // 2, int(H * 0.44)

                # Geometric glowing twin diamond crest (NO circles!)
                crest = Image.new("RGBA", (W, H), (0, 0, 0, 0))
                cd = ImageDraw.Draw(crest)
                for rot_off, rad, col_rgb in [(0.0, 128 * rev, (255, 206, 68)), (math.pi / 4, 102 * rev, (64, 228, 255))]:
                    a0 = rot_off + t * 0.38
                    pts = []
                    for k in range(4):
                        ak = a0 + k * (math.pi / 2)
                        pts.append((cx + math.cos(ak) * rad * 1.45, cy + math.sin(ak) * rad * 0.78))
                    cd.polygon(pts, outline=col_rgb + (int(155 * alpha_f),), width=3)
                img.alpha_composite(crest.filter(ImageFilter.GaussianBlur(3)))
                img.alpha_composite(crest)

                # Main "arstudiodev" typography with animated metallic gleam
                txt_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
                td = ImageDraw.Draw(txt_layer)
                scale_y = int((1.0 - min(1.0, (t - 0.75) / 0.35)) * 22)
                ty = cy + scale_y

                # Measure "AR" + "studiodev" side by side centered
                w_ar = td.textlength("ar", font=f_studio_ar)
                w_st = td.textlength("studiodev", font=f_studio_ar)
                total_w = w_ar + w_st + 4
                x_start = W * 0.5 - total_w * 0.5

                a_int = int(255 * alpha_f)
                draw_outlined(
                    td, (x_start + w_ar * 0.5, ty), "ar", f_studio_ar,
                    fill=(255, 206, 56, a_int), outline=(92, 18, 8, a_int), width=4,
                    shadow=(0, 5, (0, 0, 0, int(190 * alpha_f)))
                )
                draw_outlined(
                    td, (x_start + w_ar + 4 + w_st * 0.5, ty), "studiodev", f_studio_ar,
                    fill=(242, 250, 255, a_int), outline=(14, 38, 86, a_int), width=4,
                    shadow=(0, 5, (0, 0, 0, int(190 * alpha_f)))
                )

                # Animated metallic sheen band sweeping across text (1.3s -> 2.4s)
                if 1.25 <= t <= 2.45:
                    sx = int(W * 0.12 + ((t - 1.25) / 1.2) * (W * 0.76))
                    sheen = Image.new("RGBA", (W, H), (0, 0, 0, 0))
                    sd = ImageDraw.Draw(sheen)
                    sd.polygon([(sx - 28, ty - 70), (sx + 22, ty - 70), (sx - 12, ty + 70), (sx - 62, ty + 70)],
                               fill=(255, 252, 225, int(115 * alpha_f)))
                    # Mask sheen to text alpha
                    sheen_a = np.minimum(np.array(sheen)[:, :, 3], np.array(txt_layer)[:, :, 3])
                    s_arr = np.array(sheen)
                    s_arr[:, :, 3] = sheen_a
                    txt_layer.alpha_composite(Image.fromarray(s_arr, "RGBA"))

                # Soft outer glow behind logo
                img.alpha_composite(txt_layer.filter(ImageFilter.GaussianBlur(7)))
                img.alpha_composite(txt_layer)

                # Expanding golden-cyan underline + "PRESENTS"
                if t >= 1.05:
                    bar_p = ease_out_cubic((t - 1.05) / 0.55)
                    half_bar = int(215 * bar_p)
                    by = cy + 68
                    draw.rectangle((cx - half_bar, by, cx, by + 4), fill=(255, 76, 56, a_int))
                    draw.rectangle((cx, by, cx + half_bar, by + 4), fill=(84, 232, 255, a_int))

                    p_alpha = int(255 * min(1.0, (t - 1.18) / 0.45) * (max(0.0, 1.0 - (t - 2.85) / 0.35) if t > 2.85 else 1.0))
                    if p_alpha > 4:
                        draw_outlined(
                            draw, (cx, by + 30), "P  R  E  S  E  N  T  S", f_studio_sub,
                            fill=(255, 228, 130, p_alpha), outline=(10, 18, 40, p_alpha), width=2
                        )
                        draw_outlined(
                            draw, (cx, by + 62), "ORIGINAL 32-BIT ARCADE FIGHTING ENGINE", f_tag,
                            fill=(158, 224, 255, int(p_alpha * 0.88)), outline=(8, 12, 26, int(p_alpha * 0.88)), width=2
                        )

            # Warp flash bridge into Act 2 (2.95s -> 3.26s)
            if t >= 2.95:
                wp = ease_in_out((t - 2.95) / 0.30)
                flash_ov = Image.new("RGBA", (W, H), (255, 240, 200, int(wp * 245)))
                img.alpha_composite(flash_ov)

        # ---------------- ACT 2 (3.26s - 5.2s): NUSANTARA MULTIVERSE Hero Slam ----------------
        else:
            t2 = t - 3.26  # 0.0 -> 1.94s
            rays2 = (0.5 + 0.5 * np.sin(ang * 16.0 - t2 * 3.8)) ** 3
            ray_amp = np.clip(1.2 - dist * 0.8, 0.0, 1.0) * 58.0
            rift_d = np.abs(nx + 0.12 * ny)
            rift = np.exp(-(rift_d * 20.0) ** 2)

            fr_r = np.clip(bg2_base[:, :, 0] + rays2 * ray_amp + rift * 255.0, 0, 255)
            fr_g = np.clip(bg2_base[:, :, 1] + rays2 * ray_amp * 0.78 + rift * 215.0, 0, 255)
            fr_b = np.clip(bg2_base[:, :, 2] + rays2 * ray_amp * 0.45 + rift * 105.0, 0, 255)
            img = Image.fromarray(np.stack([fr_r, fr_g, fr_b], axis=-1).astype(np.uint8), "RGB").convert("RGBA")
            draw = ImageDraw.Draw(img)

            # Speedlines along top & bottom edges
            for k in range(28):
                ly = int((k * 21 + fi * 13) % H)
                lw = 85 + (k * 37) % 160
                lx = int(((k * 173 + fi * 48) % (W + lw)) - lw)
                col_s = (255, 224, 120, 68) if k % 2 == 0 else (110, 232, 255, 68)
                draw.rectangle((lx, ly, lx + lw, ly + 2), fill=col_s)

            # Golden Garuda Wings fanning out behind the heroes (higher so full heads clear banner)
            wp = ease_out_back(min(1.0, t2 / 0.48))
            wings = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            wd = ImageDraw.Draw(wings)
            cx, cy = W // 2, int(H * 0.36)
            for side in (-1, 1):
                for idx, (ox, oy, ww, hh) in enumerate([(145, -90, 215, 42), (168, -32, 240, 40), (145, 24, 200, 36)]):
                    ox_s, ww_s = int(ox * wp), int(ww * wp)
                    pts = [
                        (cx + side * ox_s, cy + oy),
                        (cx + side * (ox_s + ww_s), cy + oy - 26 + idx * 10),
                        (cx + side * int(ox_s + ww_s * 0.82), cy + oy + hh),
                        (cx + side * max(10, ox_s - 20), cy + oy + int(hh * 0.72)),
                    ]
                    wd.polygon(pts, fill=(255, 198, 48, 175), outline=(255, 246, 175, 225))
            img.alpha_composite(wings.filter(ImageFilter.GaussianBlur(5)))
            img.alpha_composite(wings)

            # 6 Multiverse Heroes dashing in from left & right — full upper-body bust cleanly ABOVE title banner!
            hero_plan = [
                ("baryon", 96,  388, -1, 0.14),
                ("kratos", 864, 388,  1, 0.14),
                ("bimax",  226, 396, -1, 0.07),
                ("uzero",  734, 396,  1, 0.07),
                ("raka",   362, 412, -1, 0.00),
                ("ayu",    598, 412,  1, 0.00),
            ]
            for key, tx, by_pos, side_dir, delay in hero_plan:
                spr = fighters.get(key)
                if spr is None:
                    continue
                hp = ease_out_cubic(max(0.0, (t2 - delay) / 0.42))
                sx = int(tx + side_dir * (1.0 - hp) * 260)
                sw, sh = spr.size
                img.alpha_composite(spr, (sx - sw // 2, by_pos - sh))

            # Center NUSANTARA MULTIVERSE emblem slamming in cleanly below the heroes' faces!
            tp = ease_out_back(min(1.0, max(0.0, (t2 - 0.12) / 0.42)))
            plate = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            pd = ImageDraw.Draw(plate)
            pw = int(315 * min(1.08, tp))
            ph = int(88 * min(1.08, tp))
            cy_ban = int(H * 0.76)
            if pw > 20 and ph > 12:
                pd.rounded_rectangle(
                    (cx - pw, cy_ban - ph, cx + pw, cy_ban + ph),
                    radius=20,
                    fill=(8, 14, 34, 232),
                    outline=(255, 214, 82, 255),
                    width=5,
                )
                # Merah-Putih ribbon inside emblem
                rw = int(240 * min(1.0, tp))
                pd.rectangle((cx - rw, cy_ban - 4, cx, cy_ban + 3), fill=(238, 36, 44, 255))
                pd.rectangle((cx, cy_ban - 4, cx + rw, cy_ban + 3), fill=(255, 255, 255, 255))
                img.alpha_composite(plate)

                draw_outlined(
                    draw, (cx, cy_ban - 46), "NUSANTARA", f_title_nus,
                    fill=(255, 76, 52, 255), outline=(255, 255, 255, 255), width=4,
                    shadow=(0, 5, (48, 6, 8, 255))
                )
                draw_outlined(
                    draw, (cx, cy_ban + 34), "MULTIVERSE", f_title_mul,
                    fill=(255, 220, 74, 255), outline=(42, 16, 4, 255), width=4,
                    shadow=(0, 4, (0, 0, 0, 235))
                )
                draw_outlined(
                    draw, (cx, cy_ban + 72), "23 PETARUNG  •  12 ARENA  •  BY ARSTUDIODEV", f_title_sub,
                    fill=(210, 240, 255, 240), outline=(8, 12, 24, 240), width=2
                )

            # White flash fade-down at very start of Act 2
            if t2 < 0.28:
                fl = int((1.0 - t2 / 0.28) * 235)
                img.alpha_composite(Image.new("RGBA", (W, H), (255, 246, 220, fl)))

            # Smooth fade-out to game dark background #070a12 in last 0.35s
            if t2 > 1.56:
                fo = ease_in_out((t2 - 1.56) / 0.36)
                img.alpha_composite(Image.new("RGBA", (W, H), (7, 10, 18, int(fo * 255))))

        # Convert RGBA -> BGR for OpenCV H.264 encoder
        rgb = np.array(img.convert("RGB"))
        if fi in qa_indices:
            qa_frames.append((f"{t:.2f}s (f{fi})", rgb.copy()))
        writer.write(cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR))

    writer.release()

    # Build 3x2 visual QA storyboard collage
    tw, th = 320, 180
    collage = Image.new("RGB", (tw * 3 + 24, th * 2 + 64), (10, 14, 26))
    cd = ImageDraw.Draw(collage)
    f_lbl = load_font(16, "bold")
    for idx, (label, arr) in enumerate(qa_frames):
        col_i = idx % 3
        row_i = idx // 3
        ox = 6 + col_i * (tw + 6)
        oy = 26 + row_i * (th + 26)
        thumb = Image.fromarray(arr).resize((tw, th), Image.Resampling.LANCZOS)
        collage.paste(thumb, (ox, oy))
        cd.text((ox + 6, oy - 20), label, fill=(255, 224, 110), font=f_lbl)
    collage.save(QA_SHEET, "PNG")

    sz_mb = os.path.getsize(OUT_VIDEO) / (1024 * 1024)
    print(f"Generated intro video: {OUT_VIDEO} ({sz_mb:.2f} MB, {TOTAL_FRAMES} frames @ {FPS}fps)")
    print(f"Saved QA storyboard: {QA_SHEET}")


if __name__ == "__main__":
    main()
