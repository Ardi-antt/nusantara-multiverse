#!/usr/bin/env python3
"""
AI Video-to-Sprite Converter (NUSANTARA MULTIVERSE)
---------------------------------------------------
Mengubah klip video pendek hasil AI Video (Veo / Kling / Runway / Hailuo) berlatar
hijau (#00FF00) atau magenta (#FF00FF) menjadi strip animasi 32-bit zero-halo
siap pakai di game: assets/sprites/<char_id>_<pose>_anim.png!

Contoh pemakaian:
  python tools/video_to_sprite.py input.mp4 thanos idle --frames 8 --bg green --height 218
  python tools/video_to_sprite.py input.mp4 drdoom punch --frames 6 --bg magenta --height 218

Setelah selesai, daftarkan di js/art.js:
  registerAnimStrip('thanos', 'idle', 8, 12);
"""
import argparse, os, shutil, subprocess, tempfile
from collections import deque
import numpy as np
from PIL import Image


def clean_chroma_zero_halo(pil_img, bg_mode='green'):
    rgba = np.array(pil_img.convert('RGBA'), dtype=np.int32)
    h, w, _ = rgba.shape
    r, g, b = rgba[:, :, 0], rgba[:, :, 1], rgba[:, :, 2]

    if bg_mode == 'green':
        is_bg = (g >= 115) & ((g - np.maximum(r, b)) >= 38)
        is_fringe = (g >= 80) & ((g - np.maximum(r, b)) >= 14)
        pure_bg = (g >= 185) & (r <= 95) & (b <= 95) & ((g - np.maximum(r, b)) >= 110)
    else:
        min_rb = np.minimum(r, b)
        is_bg = (min_rb >= 120) & ((min_rb - g) >= 42)
        is_fringe = (min_rb >= 85) & ((min_rb - g) >= 16)
        pure_bg = (r >= 185) & (b >= 185) & (g <= 95) & ((min_rb - g) >= 110)

    bg = np.zeros((h, w), dtype=bool)
    q = deque()
    for x in range(w):
        if is_bg[0, x]: bg[0, x] = True; q.append((0, x))
        if is_bg[h - 1, x]: bg[h - 1, x] = True; q.append((h - 1, x))
    for y in range(h):
        if is_bg[y, 0]: bg[y, 0] = True; q.append((y, 0))
        if is_bg[y, w - 1]: bg[y, w - 1] = True; q.append((y, w - 1))

    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < h and 0 <= nx < w and not bg[ny, nx] and is_bg[ny, nx]:
                bg[ny, nx] = True
                q.append((ny, nx))

    for sy, sx in np.argwhere(pure_bg & (~bg)):
        if bg[sy, sx]: continue
        bg[sy, sx] = True
        q.append((int(sy), int(sx)))
        while q:
            cy, cx = q.popleft()
            for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
                if 0 <= ny < h and 0 <= nx < w and not bg[ny, nx] and is_bg[ny, nx]:
                    bg[ny, nx] = True
                    q.append((ny, nx))

    for _ in range(3):
        adj = np.zeros((h, w), dtype=bool)
        adj[1:, :] |= bg[:-1, :]
        adj[:-1, :] |= bg[1:, :]
        adj[:, 1:] |= bg[:, :-1]
        adj[:, :-1] |= bg[:, 1:]
        erode = (~bg) & adj & is_fringe
        if not np.any(erode): break
        bg |= erode

    keep = ~bg
    out = rgba.copy()
    out[~keep, 3] = 0
    out[keep, 3] = 255

    # Despill 2px ring
    bg2 = ~keep
    perim = np.zeros((h, w), dtype=bool)
    perim[1:, :] |= bg2[:-1, :]; perim[:-1, :] |= bg2[1:, :]
    perim[:, 1:] |= bg2[:, :-1]; perim[:, :-1] |= bg2[:, 1:]
    perim &= keep
    if bg_mode == 'green':
        max_rb = np.maximum(out[:, :, 0], out[:, :, 2])
        spill = perim & (out[:, :, 1] > max_rb + 4)
        out[spill, 1] = max_rb[spill]
    else:
        gv = out[:, :, 1]
        spill = perim & (out[:, :, 0] > gv + 20) & (out[:, :, 2] > gv + 20)
        out[spill, 0] = np.minimum(out[spill, 0], gv[spill] + 15)
        out[spill, 2] = np.minimum(out[spill, 2], gv[spill] + 15)

    img = Image.fromarray(out.astype(np.uint8), 'RGBA')
    bbox = img.getbbox()
    return img.crop(bbox) if bbox else img


def extract_frames_ffmpeg(video_path, tmp_dir, n_frames):
    ff = shutil.which('ffmpeg')
    if not ff:
        raise RuntimeError('ffmpeg tidak ditemukan di PATH. Install ffmpeg atau ekstrak frame PNG ke folder lalu beri path folder tersebut.')
    out_pat = os.path.join(tmp_dir, 'f_%04d.png')
    subprocess.check_call([ff, '-y', '-i', video_path, '-vf', f'fps=12', out_pat], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    files = sorted(f for f in os.listdir(tmp_dir) if f.endswith('.png'))
    if not files:
        raise RuntimeError('Tidak ada frame terekstrak dari video.')
    idxs = np.linspace(0, len(files) - 1, min(n_frames, len(files))).round().astype(int)
    return [Image.open(os.path.join(tmp_dir, files[i])).convert('RGBA') for i in idxs]


def main():
    ap = argparse.ArgumentParser(description='Konversi klip AI Video ke strip sprite animasi zero-halo Nusantara Multiverse')
    ap.add_argument('input', help='File video (.mp4/.webm) atau folder berisi frame PNG')
    ap.add_argument('char_id', help='ID karakter (mis. thanos, drdoom, ayu)')
    ap.add_argument('pose', help='Nama pose (mis. idle, punch, kick, upper, win)')
    ap.add_argument('--frames', type=int, default=8, help='Jumlah frame dalam strip (default: 8)')
    ap.add_argument('--bg', choices=['green', 'magenta'], default='green', help='Warna latar chroma video')
    ap.add_argument('--height', type=int, default=218, help='Tinggi normalisasi sprite (default: 218)')
    ap.add_argument('--flip', action='store_true', help='Balik horizontal agar menghadap kanan')
    args = ap.parse_args()

    tmp_dir = tempfile.mkdtemp(prefix='nm_v2s_')
    try:
        if os.path.isdir(args.input):
            files = sorted(f for f in os.listdir(args.input) if f.lower().endswith(('.png', '.jpg', '.webp')))
            idxs = np.linspace(0, len(files) - 1, min(args.frames, len(files))).round().astype(int)
            raw_frames = [Image.open(os.path.join(args.input, files[i])).convert('RGBA') for i in idxs]
        else:
            raw_frames = extract_frames_ffmpeg(args.input, tmp_dir, args.frames)

        cleaned = []
        for fr in raw_frames:
            im = clean_chroma_zero_halo(fr, bg_mode=args.bg)
            if args.flip:
                im = im.transpose(Image.FLIP_LEFT_RIGHT)
            cleaned.append(im)

        ref_h = max(1, max(im.height for im in cleaned))
        scale = args.height / ref_h
        resized = [im.resize((max(1, int(round(im.width * scale))), max(1, int(round(im.height * scale)))), Image.Resampling.NEAREST) for im in cleaned]

        fw = max(im.width for im in resized) + 12
        fh = max(im.height for im in resized) + 6
        strip = Image.new('RGBA', (fw * len(resized), fh), (0, 0, 0, 0))
        for i, im in enumerate(resized):
            strip.alpha_composite(im, (i * fw + (fw - im.width) // 2, fh - im.height))

        out_path = os.path.join('assets', 'sprites', f'{args.char_id}_{args.pose}_anim.png')
        os.makedirs(os.path.dirname(out_path), exist_ok=True)
        strip.save(out_path)
        print(f'SAVED {out_path} ({strip.size}, {len(resized)} frames @ {fw}x{fh})')
        print(f"Pasang di js/art.js -> registerAnimStrip('{args.char_id}', '{args.pose}', {len(resized)}, 14);")
    finally:
        shutil.rmtree(tmp_dir, ignore_errors=True)


if __name__ == '__main__':
    main()
