# 🔥 Streaky — Habit Tracker

> **Build better days, one streak at a time.**

Aplikasi habit tracker yang _fun_ dan memotivasi, dengan fokus pada **streak**
(rangkaian hari berturut-turut) sebagai inti gamifikasi. **Tanpa login** —
semua data tersimpan lokal di perangkat (IndexedDB) dan berjalan **100% offline**
sebagai PWA.

## ✨ Fitur

- **Dashboard** — daftar habit, tombol centang besar, progress ring mingguan,
  ikon api streak yang "menyala" makin panjang streak, sapaan dinamis.
- **Tambah / Edit / Hapus** habit lewat bottom-sheet teranimasi (nama, emoji,
  warna aksen, frekuensi harian / X-per-minggu).
- **Streak system** — streak berjalan & terpanjang, reset otomatis bila terlewat.
- **Statistik** — heatmap kalender ala GitHub, grafik 8 minggu terakhir,
  completion rate, total selesai, rekor streak all-time.
- **Pengaturan** — dark mode, reset data, export/import JSON, pengingat harian
  (Notification API, best-effort).
- **PWA** — installable, offline-first, "Add to Home Screen" prompt.
- Animasi Framer Motion + confetti, responsif mobile → desktop, hormati
  `prefers-reduced-motion`.

## 🧱 Tech Stack

React + Vite · Tailwind CSS · Framer Motion · canvas-confetti · lucide-react ·
localforage (IndexedDB) · vite-plugin-pwa (Workbox) · date-fns.

## 🚀 Menjalankan

```bash
npm install
npm run dev      # development
npm run build    # build produksi → dist/
npm run preview  # preview hasil build
```

> Service worker hanya aktif pada build produksi (`build` / `preview`), bukan saat `dev`.

## 📁 Struktur

```
src/
  components/   # Button, Card, ProgressRing, BottomSheet, Heatmap, CheckButton,
                # StreakFlame, Navigation, InstallPrompt, EmptyState, confetti
  features/
    habits/     # HabitList, HabitItem, HabitForm
    stats/      # CompletionChart
  hooks/        # useStore (StoreProvider), useStreak, useReducedMotion
  lib/          # storage (localforage), dateUtils, streakLogic, constants
  pages/        # Dashboard, Stats, Settings
  App.jsx · main.jsx
```

## ☁️ Deploy ke Vercel

1. Push repo ini ke GitHub.
2. Import di [Vercel](https://vercel.com/new) — framework **Vite** terdeteksi otomatis.
3. Build command `npm run build`, output dir `dist`.
4. Deploy. Vercel sudah HTTPS, jadi PWA langsung installable dari URL produksi.

---

Dibuat dengan ❤️ — 100% offline, data milikmu sendiri.
