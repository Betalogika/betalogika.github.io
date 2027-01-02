# betalogika.github.io
Etalase dan dokumentasi untuk proyek betalogika.

| Status | Deskripsi |
| ------ | ------ |
| Cancelled | Dihentikan sebelum dikembangkan |
| Stopped | Pengembangan dihentikan dan belum rilis |
| On Going | Sedang dikembangkan |
| Continue | Rilis dan pengembangan masih berjalan |
| Completed | Rilis dan pengembangan dihentikan |

Halaman web: https://betalogika.github.io

## Mengubah halaman web

Semua halaman adalah HTML biasa, tanpa proses build. Perubahan di branch `main` langsung tayang.

| Isi | File |
| ------ | ------ |
| Game, aplikasi, dan ringkasan founder | `index.html` |
| Portofolio founder | `portofolio/index.html` |
| CV founder | `cv/index.html` |
| Daftar kebijakan privasi | `privacy-policy/index.html` |
| Halaman support dan tautan sawer | `support/index.html` |
| Disclaimer | `disclaimer/index.html` |
| Tampilan | `assets/site.css` |
| Teks label AI dan pilihan bahasa | `assets/site.js` |

Mengubah label AI sebuah project: cari kartunya di `index.html` dan `portofolio/index.html`, lalu ganti nilai `data-ai`.

| Nilai | Label |
| ------ | ------ |
| `none` | 🧠 Tanpa AI |
| `assisted` | 🤝 Dibantu AI |
| `made` | 🤖 Dibuat dengan AI |

Mengubah teks: setiap kalimat ditulis dua kali, di `<span lang="en">` dan `<span lang="id">`. Ubah keduanya. Bahasa Inggris adalah default, dan tautan dengan `?lang=id` langsung membuka versi Indonesia.

Menambah kebijakan privasi:

1. Salin folder `privacy-policy/aina-dream-runner`, beri nama sesuai produknya, lalu ubah isi `index.html` di dalamnya.
2. Tambahkan tautannya di `privacy-policy/index.html` dan di bagian produk itu di `index.html`.

Jangan ganti nama folder kebijakan yang sudah ada, karena alamatnya bisa dipakai di Google Play.

Setelah mengubah CV, buka halamannya di Chrome, cetak ke PDF, lalu ganti `cv/Suryo_Satrio_CV.pdf`.

---

## Aina: Dream Runner

Game lari di dunia mimpi sambil belajar berhitung, suku kata, dan huruf hijaiyah. [Kebijakan privasi](https://betalogika.github.io/privacy-policy/aina-dream-runner/)

---

## Aina: Dream Matching

Game puzzle berisi empat permainan: susun tiga, cari perbedaan, jigsaw, dan cari pasangan. [Kebijakan privasi](https://betalogika.github.io/privacy-policy/aina-dream-matching/)

---

## The Circuit: Distrik X

Game puzzle sirkuit dan cerita tentang listrik satu distrik. [Kebijakan privasi](https://betalogika.github.io/privacy-policy/the-circuit-distrik-x/)

---

## Capshion

[![Capshion](https://trakteer.id/storage/images/post/vgxe3x9q9z93ladb/ci-zrBO5dcikmogAwWfeGmkgkXi9w1K2F5L1606794548.png)](https://play.google.com/store/apps/details?id=com.betalogika.capshion&hl=en&gl=US)

**Aplikasi Mode Kesayanganmu**

Aplikasi mode atau gaya yang disediakan buat kamu untuk mengelola penampilan dengan cara mengabadikannya menggunakan media foto dan penanda pada setiap fotonya.

```
Waktu: Agustus 2020
Status: Completed
```

| Link |
| ------ |
| [Play Store](https://play.google.com/store/apps/details?id=com.betalogika.capshion&hl=en&gl=US) |
| [Official Page](https://trakteer.id/capshion) |

---

## Situsta

[![Situsta](https://trakteer.id/storage/images/post/vgxe3x9q9z93ladb/ci-7wGGACDNrQEglQZIeDyfZ1VQU3jtHVzM1609120764.png)](https://play.google.com/store/apps/details?id=com.betalogika.situsta&hl=en&gl=US)

**Aplikasi Pemantau Situs Kesayanganmu**

Aplikasi pemantauan situs yang disediakan buat kamu untuk dapat memantau situs yang kamu miliki dengan lebih mudah.

```
Waktu: Desember 2020
Status: Completed
```

| Link |
| ------ |
| [Play Store](https://play.google.com/store/apps/details?id=com.betalogika.situsta&hl=en&gl=US) |
| [Official Release Page](https://trakteer.id/betalogika/post/situsta-2ZtON#page-menu) |

---

## Rental Club

**Aplikasi Rental Jasa dan Barang**

Platform rental jasa dan barang yang disediakan buat kamu untuk dapat menyewa jasa maupun barang yang kamu inginkan dengan lebih mudah.

```
Waktu: Februari 2021
Status: Stopped
```

---

## Halo Kak

**Platform Mentoring Kesayanganmu**

Platform mentoring yang disediakan buat kamu untuk dapat bertemu dengan mentor maupun konsultan bidang yang kamu inginkan dengan lebih mudah.

```
Waktu: Agustus 2022
Status: Stopped
```

| Link |
| ------ |
| [Prototype](https://betalogika.github.io/halokak) |

---

## IdeBizniz

**Platform Validasi Ide Bisnismu**

Platform validasi ide bisnis yang disediakan buat kamu untuk dapat memvalidasi ide bisnis yang kamu inginkan dengan lebih mudah.

```
Waktu: Januari 2025 - Desember 2026
Status: Completed
```

| Link |
| ------ |
| [To the App](https://idebizniz.vercel.app/) |

---

## KampusNexa

**Platform Sistem Akademik untuk Pendidikan Tingkat Tinggi**

Platform sistem informasi akademik kampus.

```
Waktu: Oktober 2025
Status: Stopped
```

| Link |
| ------ |
| [Prototype](https://kampusnexa.netlify.app) |

---

## Dokutah

**The Only AI Services Doctor Need**

AI Services yang disediakan buat tenaga kesehatan khususnya dokter.

```
Waktu: Januari 2026 - April 2026
Status: Stopped
```

## Setelah mengubah `site.css` atau `site.js`

Ganti angka `?v=` pada `/assets/site.css?v=…` dan `/assets/site.js?v=…` di semua halaman. Tanpa itu, browser pengunjung lama bisa memakai file lama dari cache dan tampilan jadi berantakan.
