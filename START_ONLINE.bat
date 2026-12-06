@echo off
title LAGA NUSANTARA - SERVER & LINK ONLINE PUBLIK
cd /d "%~dp0"
echo ========================================================
echo   LAGA NUSANTARA - MENYALAKAN SERVER + LINK BEDA DAERAH
echo ========================================================
echo.
start "LAGA NUSANTARA SERVER" cmd /k "node server.js"
timeout /t 2 /nobreak >nul
echo Menyiapkan link publik Cloudflare (tunggu 5 detik)...
echo Salin alamat https://....trycloudflare.com yang muncul di bawah ini!
echo.
if exist "C:\Program Files (x86)\cloudflared\cloudflared.exe" (
  "C:\Program Files (x86)\cloudflared\cloudflared.exe" tunnel --url http://localhost:3000 --no-autoupdate
) else if exist "C:\Program Files\cloudflared\cloudflared.exe" (
  "C:\Program Files\cloudflared\cloudflared.exe" tunnel --url http://localhost:3000 --no-autoupdate
) else (
  cloudflared tunnel --url http://localhost:3000 --no-autoupdate
)
pause
