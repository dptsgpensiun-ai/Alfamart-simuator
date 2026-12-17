# ALFAMART SIMULATOR - Landing Page

React 19 + Vite 6 + Tailwind CSS 4. Navbar: Beranda, About, Kuis, FAQ. Kuis numerasi memiliki empat level berurutan; level berikutnya terbuka setelah lulus dengan nilai minimal 75%, dan permainan tiap level berlangsung di halaman khusus.

```bash
npm install
npm run dev
npm run build
```

## Yang wajib diisi sebelum dipublikasikan (`src/data/siteConfig.js`)

- `game.downloadUrl`: URL file ZIP/halaman unduhan publik (tombol Download di hero).
- `game.version`, `fileSize`, `platform`, `price`: isi setelah dikonfirmasi; kosong = FAQ menampilkan "akan ditambahkan".
- `features`: fitur yang benar-benar ada di game.
- `screenshots`: 2-4 screenshot asli (taruh di `public/`).
- Ganti `about.summary` / `about.goal` jika perlu.

Hero: `public/hero.jpg` (dari gambar konsep di PRD). Ganti file ini untuk memakai ilustrasi final.
Hapus kuis: hapus `<QuizSection />` di `src/App.jsx`.
