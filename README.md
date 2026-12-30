# Hadvhy Family

Game keluarga yang bisa dipasang di Android dan iPhone seperti aplikasi biasa, dan tetap bisa dibuka tanpa internet.

Isi game terkunci di folder `isi` dan hanya terbuka dengan sandi keluarga. **Jangan tulis sandinya di GitHub.**

## 1. Pasang di GitHub (sekali saja)

1. Ekstrak file ZIP.
2. Masuk ke github.com, tekan **+**, lalu **New repository**.
3. Isi nama, misalnya `hadvhy-family`. Pilih **Public**, lalu tekan **Create repository**.
4. Tekan **uploading an existing file**. Pilih semua file hasil ekstrak, bukan file ZIP-nya. Tunggu selesai, lalu tekan **Commit changes**.
5. Buka **Settings**, lalu **Pages**.
6. Di bagian *Build and deployment*, *Source* pilih **Deploy from a branch**.
7. Di *Branch* pilih **main** dan **/(root)**, lalu tekan **Save**.
8. Tunggu 1 sampai 3 menit, lalu muat ulang halaman itu. Alamat gamenya muncul di atas:
   `https://NAMA-AKUN.github.io/hadvhy-family/`

Di HP, langkah 4 sampai 7 lebih mudah kalau browser diatur ke **Situs desktop**.

## 2. Pasang di Android

1. Buka alamat game di **Chrome**.
2. Masukkan sandi keluarga.
3. Tekan **Pasang di HP ini**. Kalau tombolnya tidak ada, buka menu titik tiga, lalu pilih **Tambahkan ke layar utama** atau **Instal aplikasi**.
4. Buka game dari ikon rumah senja di layar utama.

## 3. Pasang di iPhone

1. Buka alamat game di **Safari**.
2. Tekan tombol **Bagikan** (kotak dengan panah ke atas).
3. Pilih **Tambahkan ke Layar Utama**, lalu tekan **Tambah**.
4. Buka dari ikonnya dan masukkan sandi keluarga satu kali.

Perlu iOS 16.4 atau lebih baru.

## 4. Memperbarui game

Pembaruan dikirim langsung ke repository ini. Tunggu 1 sampai 3 menit, tutup game di HP, lalu buka lagi saat ada internet. Tidak perlu memasang ulang, dan sandinya tetap sama.

## Kalau ada masalah

| Yang terjadi | Yang dilakukan |
| --- | --- |
| Halaman 404 | Tunggu beberapa menit. Pastikan `index.html` ada di halaman depan repository, bukan di dalam folder. |
| Sandi belum cocok | Tulis dengan huruf kecil. Spasi dan tanda hubung dianggap sama. |
| Game belum berubah setelah diperbarui | Tutup game sepenuhnya, sambungkan internet, lalu buka lagi. |
| Terasa berat | Tutup aplikasi lain dan matikan mode hemat baterai. |

## Isi berkas

| Berkas | Kegunaan |
| --- | --- |
| `index.html` | Halaman pembuka dan sandi |
| `versi.json` dan folder `isi` | Isi game, terkunci |
| `huruf-1.css`, `huruf-2.css` | Huruf Barlow, lisensi SIL OFL 1.1 |
| `three.min.js` | Pustaka 3D three.js, lisensi MIT |
| `sw.js` | Menyimpan game untuk dibuka tanpa internet |
| `manifest.webmanifest` | Nama dan ikon aplikasi |
| `ikon-*.png` | Ikon rumah senja |

Kemajuan main tersimpan di HP masing-masing dan tidak dikirim ke mana pun. Obrolan di versi ini dijawab dengan kalimat bawaan game.
