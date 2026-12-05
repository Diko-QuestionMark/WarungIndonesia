# Warung Pojok — Kelontong Komplek (Panduan Projek)

Dokumen ini menjaga agar setiap perubahan dan fitur baru tetap konsisten dengan ciri khas game **Warung Pojok**.

## 1. Identitas Visual & Tema
- **Nuansa:** Hangat, *cozy*, dan akrab khas warung kelontong komplek Indonesia.
- **Palet Warna (`style.css`):**
  - Kayu: `--wood-dark` (`#4a2c18`), `--wood-mid` (`#7b4b2a`), `--wood-light` (`#d9a773`)
  - Latar/Krem: `--cream` (`#fff8ec`), `--cream-warm` (`#f6e7cb`)
  - Aksen: `--accent-red` (`#c94c38`), `--accent-green` (`#3c8c5c`), `--accent-gold` (`#e59f24`)
- **Tipografi:** `Nunito` dan `Inter` (sudah dimuat di `style.css`).
- **Animasi:** Gunakan gaya animasi lembut yang sudah ada di `style.css` (`floatIdle`, `enterCustomer`, `happyBounce`, `gentleShake`, `popIn`, `floatUpFade`, `lanternSway`).
- **Aset Visual Asli:** Utamakan aset gambar asli/ilustrasi yang konsisten (termasuk variasi siang dan malam yang terpisah secara visual, bukan sekadar filter warna CSS).
- **Layout Frame 16:9 (`1280×720`):** Seluruh elemen (HUD atas, pemandangan warung, karakter di belakang meja, dan 6 kotak rak barang di bawah) dikunci dalam satu frame 16:9 yang diskalakan proporsional.

## 2. Bahasa & Tone
- Gunakan **Bahasa Indonesia santai dan akrab** untuk seluruh teks UI, nama produk, dialog pelanggan, dan notifikasi/toast.
- Pertahankan format mata uang Rupiah melalui helper `formatRp()`.

## 3. Arsitektur & Aturan Teknis
- **Zero-Build:** Projek harus tetap bisa dijalankan langsung dengan membuka `index.html` di browser (`file://`) tanpa bundler atau server.
- **Struktur File:**
  - `index.html` — Struktur HTML utama (memuat `style.css` dan script dengan `defer`).
  - `style.css` — Seluruh styling kustom dan keyframe animasi.
  - `js/data.js` — Data statis (`ASSETS`, `PRODUCTS`, `UPGRADES`, `CUSTOMERS`).
  - `js/audio.js` — `AudioEngine` berbasis Web Audio API.
  - `js/game.js` — State game, *save/load* (`localStorage`), rendering UI, dan logika gameplay (dibungkus IIFE `(() => { ... })();`).
- **Audio:** Setiap interaksi penting (klik, tambah stok, layani pelanggan, upgrade) sebaiknya memanggil `AudioEngine` agar feedback terasa hidup.
- **Save Data:** Perubahan pada `state` yang perlu disimpan harus ikut ditangani di `saveProgress()` dan `loadSavedProgress()` dengan tetap menjaga kompatibilitas `SAVE_KEY`.
- **Menu Debug:** Pertahankan dan manfaatkan menu *debug* untuk mempermudah pengujian fitur baru (seperti *toggle* mode siang/malam).
