 [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
 [![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-brightgreen.svg)]()
 [![Made With JavaScript](https://img.shields.io/badge/Made%20With-JavaScript-yellow.svg)]()


# WhatsApp Web — Right Click Fixer

Kumpulan cara untuk mengembalikan menu klik kanan (context menu) di WhatsApp Web yang dinonaktifkan oleh browser atau script tertentu.

---

## Metode 1 — Paste lewat Console

Cara paling cepat, langsung dijalankan di browser tanpa instalasi apapun.

### Langkah-langkah

1. Buka [WhatsApp Web](https://web.whatsapp.com)
2. Tekan `F12` atau `Ctrl+Shift+I` untuk membuka DevTools
3. Klik tab **Console**
4. Jika muncul peringatan *"Don't paste code..."*, ketik `allow pasting` lalu tekan Enter
5. Copy script di bawah ini, paste ke console, lalu tekan Enter

```js
window.addEventListener('contextmenu', e => e.stopPropagation(), true);
```

> **Catatan:** Efek ini hanya bertahan selama tab WhatsApp Web masih terbuka. Jika halaman di-refresh, perlu dijalankan ulang.

---

## Metode 2 — Bookmarklet (Klik di Bookmark bar)

Bookmarklet adalah bookmark biasa yang isinya script JavaScript. Cocok kalau kamu sering butuh toggle on/off tanpa buka DevTools.

### Langkah-langkah

1. Tampilkan **Bookmarks Bar** di browser kamu
   - Chrome: `Ctrl+Shift+B`
2. Klik kanan di area bookmarks bar → pilih **Add page...** atau **Tambahkan halaman**
3. Isi kolom:
   - **Name / Nama:** `WA Fix Right Click`
   - **URL:** Copy script di bawah ini dan paste sebagai URL

```
javascript:(function(){var h=function(e){e.stopPropagation();};window._cmHandler=h;window.addEventListener('contextmenu',h,true);alert('Right-click disabled');})();
```

4. Simpan bookmark
5. Buka WhatsApp Web, lalu klik bookmark tersebut — akan muncul alert konfirmasi

> **Catatan:** Sama seperti metode console, efek ini hilang saat halaman di-refresh.

---

## Metode 3 — Chrome Extension (Permanen)

Cara paling praktis untuk penggunaan jangka panjang. Aktif otomatis setiap kali membuka WhatsApp Web, dan bisa di-toggle on/off lewat popup extension.

### Langkah instalasi

1. Download atau clone repo ini
2. Buka Chrome dan pergi ke `chrome://extensions`
3. Aktifkan **Developer mode** (pojok kanan atas)
4. Klik **Load unpacked**
5. Pilih folder `whatsapp-rightclick-extension-v2`
6. Extension akan muncul di toolbar browser

### Cara pakai

- Klik ikon extension di toolbar saat berada di WhatsApp Web
- Toggle switch untuk mengaktifkan atau menonaktifkan menu klik kanan
- Status tersimpan otomatis — tidak perlu setting ulang setelah refresh

### Struktur folder extension

```
whatsapp-rightclick-extension-v2/
├── manifest.json
├── content.js
├── popup.html
├── popup.js
├── icon16.png
├── icon48.png
└── icon128.png
```

---

## Perbandingan Metode

| | Console | Bookmarklet | Extension |
|---|---|---|---|
| Instalasi | Tidak perlu | Tidak perlu | Perlu |
| Bertahan setelah refresh | ❌ | ❌ | ✅ |
| Bisa di-toggle | ❌ | ❌ | ✅ |
| Cocok untuk | Sekali pakai | Penggunaan sesekali | Penggunaan rutin |

---

## Cara kerja

WhatsApp Web mendaftarkan event listener `contextmenu` untuk menonaktifkan klik kanan bawaan browser. script ini mendaftarkan listener baru dengan prioritas lebih tinggi menggunakan `stopImmediatePropagation`, sehingga listener milik WhatsApp tidak sempat dieksekusi dan menu klik kanan native browser tetap muncul.

---

## File dalam repo ini

| File | Keterangan |
|---|---|
| `bookmarklet.js` | script untuk metode bookmarklet |
| `console.js` | script untuk metode console |
| `whatsapp-rightclick-extension-v2/` | Folder Chrome extension |

---

## Lisensi

MIT — bebas digunakan dan dimodifikasi.
