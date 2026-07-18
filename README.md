# Capacitor Academy - Modern Native Mobile Runtime ⚡

Aplikasi web interaktif pembelajaran untuk mengonversi situs web/aplikasi web (HTML, CSS, JS) menjadi aplikasi Android dan iOS native menggunakan **Capacitor** (runtime modern buatan tim Ionic, alternatif modern pengganti Apache Cordova).

Aplikasi ini mendidik developer tentang cara kerja Capacitor, inisialisasi berkas konfigurasi, CLI sinkronisasi aset web, integrasi modern plugin berbasis Promise/Async-Await, kuis pemahaman, dan evaluasi kesiapan build.

## Fitur Utama

1. **Dasar Capacitor**: Edukasi mendalam seputar perbandingan langsung Cordova vs Capacitor, konsep First-Class Citizen untuk platform Android (folder `android/`), dan pemahaman alur sinkronisasi aset.
2. **Simulator Alur Kerja CLI**: Simulator Command Line Interface interaktif yang memandu pengguna langkah-demi-langkah memasang dependensi Capacitor, inisialisasi wizard config (`npx cap init`), penambahan platform target (`npx cap add android`), sinkronisasi aset web (`npx cap copy/sync`), hingga proses membuka proyek murni ke Android Studio (`npx cap open android`).
3. **Config Maker**: Generator visual konfigurasi file `capacitor.config.json` (mendukung pengisian App ID, App Name, direktori build webDir, dan URL server Live Reload untuk pengujian real-time) lengkap dengan tombol salin otomatis.
4. **Modern API Plugins**: Panduan interaktif berisi cara menginstal, deskripsi, dan implementasi plugin Capacitor modern berbasis Promise & Async/Await (Kamera, GPS Geolokasi, Share Dialog, Toast Notification, Info Hardware Device).
5. **Kuis Capacitor**: Modul kuis interaktif terdiri dari 6 pertanyaan pilihan ganda disertai batas waktu pengerjaan 30 detik. Capaian kelulusan dapat membuka lencana kehormatan (*Capacitor Pioneer, Config Maestro, Runtime Expert*) yang tersimpan persisten di `localStorage`.
6. **Capacitor Readiness Audit**: Simulator audit otomatis bergaya Google Lighthouse yang memindai kesiapan proyek web terhadap standar minimal build Capacitor.

## Struktur Berkas Utama

- **[index.html](file:///data/data/com.termux/files/home/belajarcapacitor/index.html)**: Kerangka utama tampilan visual SPA.
- **[style.css](file:///data/data/com.termux/files/home/belajarcapacitor/style.css)**: Gaya CSS premium bertema Biru Terang & Navy, responsif layout (desktop sidebar ke mobile bottom-nav).
- **[app.js](file:///data/data/com.termux/files/home/belajarcapacitor/app.js)**: Logika simulator, live config generator, scoring kuis, dan data pencapaian lencana.
- **[icon.svg](file:///data/data/com.termux/files/home/belajarcapacitor/icon.svg)**: Desain ikon vektor Capacitor Academy.

## Cara Menjalankan Aplikasi

1. Clone repositori ini ke penyimpanan lokal Anda:
   ```bash
   git clone https://github.com/atzartech-prog/belajarcapacitor.git
   cd belajarcapacitor
   ```
2. Jalankan server lokal statis:
   - Python 3:
     ```bash
     python -m http.server 8080
     ```
   - Node.js (dengan live-server):
     ```bash
     npx live-server
     ```
3. Buka browser dan akses alamat `http://localhost:8080` untuk memulai pembelajaran.

---
Dirancang untuk memberikan pemahaman mendalam tentang pengembangan aplikasi hybrid moderen. 🚀
