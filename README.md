# Animasi Karakter Clay dengan Remotion & GitHub Actions

Proyek *starter kit* untuk membuat dan merender animasi karakter bergaya **Clay** (*2D Claymorphism* dengan efek *stop-motion*) menjadi file video **MP4** secara otomatis di server *cloud* menggunakan **Remotion** dan **GitHub Actions**—tanpa perlu menginstal Node.js, Chromium, maupun *software* rendering berat di komputer lokal.

---

## 📁 Detail Struktur & Fungsi Setiap File

```text
├── .github/
│   └── workflows/
│       └── render-video.yml   # Konfigurasi otomatisasi render di server GitHub
├── src/
│   ├── index.ts               # Titik masuk (entry point) utama untuk Remotion
│   ├── Root.tsx               # Konfigurasi spesifikasi video (resolusi, FPS, durasi)
│   └── ClayStory.tsx          # Desain karakter clay, gerakan, dan alur cerita
├── package.json               # Daftar dependensi library dan skrip perintah
└── README.md                  # Dokumentasi lengkap proyek
```

### 1. `package.json`
* **Fungsi:** Mendefinisikan metadata proyek, daftar pustaka (*dependencies*) yang wajib diinstal oleh server GitHub (`remotion`, `@remotion/cli`, `react`, `react-dom`), serta perintah *build* dan *render*.
* **Skrip Utama:** `remotion render src/index.ts ClayStory out/video.mp4` untuk merender komposisi bernama `ClayStory` menjadi file video MP4.

### 2. `src/index.ts`
* **Fungsi:** Titik masuk (*entry point*) yang pertama kali dibaca oleh Remotion CLI saat proses rendering dimulai. File ini memanggil `registerRoot(RemotionRoot)` untuk mendaftarkan seluruh daftar video yang ada di `src/Root.tsx`.

### 3. `src/Root.tsx`
* **Fungsi:** Mengatur parameter teknis video akhir di dalam komponen `<Composition />`.
* **Pengaturan Default:**
  * `id="ClayStory"` — Nama pengenal video yang dipanggil saat rendering.
  * `width={1080}` & `height={1920}` — Format vertikal (9:16) yang siap diunggah ke YouTube Shorts, Instagram Reels, atau TikTok.
  * `fps={30}` — Kecepatan *frame* standar (30 *frame* per detik).
  * `durationInFrames={150}` — Total durasi video (150 *frame* ÷ 30 FPS = **5 detik**). *Ubah angka ini jika ingin memperpanjang durasi cerita (misalnya `450` untuk 15 detik).*

### 4. `src/ClayStory.tsx`
* **Fungsi:** File utama tempat visual karakter, latar belakang, gerakan animasi, dan teks subtitel cerita dibuat.
* **Fitur Visual di Dalamnya:**
  * **Efek Stop-Motion (`steppedFrame`):** Membulatkan hitungan *frame* setiap kelipatan 3 (`Math.floor(frame / 3) * 3`) sehingga gerakan animasi terasa patah-patah khas animasi tanah liat (*claymation*) sungguhan.
  * **Gaya Claymorphism:** Menggunakan kombinasi `borderRadius` organik dan berlapis-lapis `boxShadow` (*inner shadow* terang dan gelap) untuk menciptakan ilusi permukaan tanah liat yang empuk dan berdimensi.
  * **Animasi Karakter:** Gerakan masuk memantul (*spring physics*), efek bernapas (*squash & stretch* pada `scaleX` dan `scaleY`), kedipan mata otomatis setiap 2 detik, serta kemunculan kotak dialog cerita.

### 5. `.github/workflows/render-video.yml`
* **Fungsi:** Skrip otomatisasi **GitHub Actions** yang berjalan di server Ubuntu Linux milik GitHub.
* **Pemicu (*Trigger*):**
  * Otomatis berjalan setiap kali ada perubahan (*push* / *commit*) pada *branch* `main`.
  * Dapat dijalankan secara manual kapan saja melalui tombol **Run workflow** di tab **Actions**.
* **Tahapan Eksekusi Server:**
  1. Mengunduh kode repositori (`actions/checkout@v4`).
  2. Menyiapkan lingkungan Node.js versi 20 (`actions/setup-node@v4`).
  3. Menginstal paket Remotion dan Chromium (`npm install`).
  4. Merender kode React menjadi video MP4 (`npx remotion render src/index.ts ClayStory out/video.mp4`).
  5. Mengunggah hasil video ke bagian **Artifacts** dengan nama `clay-video-mp4`.

---

## 🚀 Cara Menggunakan Proyek

### Tahap 1: Mengunggah ke GitHub
1. Buat repositori baru di [GitHub](https://github.com) (pilih **Public** atau **Private**, jangan centang *Add a README file* jika mengunggah seluruh isi ZIP sekaligus).
2. Klik **uploading an existing file** (atau **Add file** → **Upload files**).
3. Seret (*drag & drop*) seluruh file dan folder proyek ini (pastikan folder tersembunyi `.github` ikut terunggah).
4. Klik tombol hijau **Commit changes**.

### Tahap 2: Mengunduh Video MP4
1. Buka tab **Actions** di bagian atas halaman repositori GitHub.
2. Klik proses *workflow* **Render Clay Video MP4** yang sedang berjalan.
3. Tunggu sekitar 1–2 menit hingga status berubah menjadi **centang hijau**.
4. Gulir halaman ke paling bawah ke bagian **Artifacts**, lalu klik **`clay-video-mp4`** untuk mengunduh file `.zip` berisi `video.mp4`.

---

## 🤖 Alur Kerja Membuat Cerita Baru dengan Claude AI

Kamu tidak perlu menulis kode secara manual untuk membuat episode atau adegan cerita baru:

1. Salin seluruh isi file `src/ClayStory.tsx` (dan `src/Root.tsx` jika ingin mengubah durasi video).
2. Tempel ke chat **Claude AI** beserta instruksi cerita yang diinginkan, misalnya:
   > *"Modifikasi kode Remotion ini menjadi cerita 3 adegan (durasi 15 detik / 450 frame) tentang karakter tanah liat yang kaget melihat bintang jatuh. Pertahankan gaya claymorphism dan efek stop-motion 3 frame-nya."*
3. Buka file `src/ClayStory.tsx` di repositori GitHub, klik ikon pensil (**Edit this file**), ganti isinya dengan kode dari Claude, lalu klik **Commit changes**.
4. Tunggu proses di tab **Actions** selesai dan unduh video MP4 terbarumu.
