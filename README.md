# dengX 3D

Animasi 3D **Three.js + GSAP** yang dirender jadi MP4 di **GitHub Actions** (CPU, tanpa GPU).

- `scene.html` — scene 3D + timeline GSAP (paused, di-seek per frame agar deterministik)
- `render.mjs` — Chromium headless (WebGL SwiftShader) menangkap 180 frame 1080x1920 (9:16, 6 detik, 30 fps)
- Workflow **Render 3D** menggabungkan frame dengan ffmpeg dan mengunggah `hasil-3d.mp4` sebagai artifact

Jalankan: tab **Actions** -> **Render 3D** -> **Run workflow**, atau push ke `main`.
