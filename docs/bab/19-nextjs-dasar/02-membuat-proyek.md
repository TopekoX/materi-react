# Membuat Proyek Next.js

> **Sesuai video:** Section 26 · lecture 429 (*Creating a NextJS Project*).

## Pengantar

Proyek Next.js dibuat dengan cara berbeda dari proyek React biasa, karena butuh struktur folder dan konfigurasi khusus yang sudah disiapkan.

## Perintah pembuat proyek

Petunjuk ada di nextjs.org. Instruktur menjalankan:

```bash
npx create-next-app first-next-app
```

(`first-next-app` = nama proyek bebas.) Perintah ini membuat folder, memasang dependensi, dan menanyakan beberapa hal. Jawaban instruktur:

| Pertanyaan | Jawaban | Alasan |
|---|---|---|
| TypeScript? | Tidak | tidak semua siswa mengenalnya |
| ESLint? | Ya | |
| Tailwind CSS? | Tidak | kursus ini bukan tentang styling; kode styling dijaga minimum |
| Struktur alternatif (`src/`)? | Tidak | tidak dibutuhkan |
| **App Router?** | **Ya** | wajib dikonfirmasi |
| Alias impor? | Tidak | |

## Proyek awal kursus

Instruktur membuka proyek yang sedikit diubah: isi folder `app` diganti, ada gambar di `public`, dan satu aturan di `.eslintrc.json`. Snapshot awal itu dilampirkan di lecture (dan versi CodeSandbox). Cukup mengganti folder `app`, `public`, dan `.eslintrc.json`.

Setelah itu:

```bash
npm install      # sekali, memasang dependensi
npm run dev      # server pengembangan
```

Alamat dev server yang tampil dibuka di browser; muncul halaman pembuka sederhana. (Di CodeSandbox keduanya tidak perlu.)

## Di buku ini

`create-next-app` tidak dijalankan. Proyek dipasang dari tahap resmi `04-configuring-dynamic-routes`, dengan `package.json` berikut (Next.js 15, React 19; port 3100 agar tidak bentrok):

```json
{
  "scripts": { "dev": "next dev -p 3100", "build": "next build", "start": "next start -p 3100" },
  "dependencies": { "next": "^15", "react": "^19", "react-dom": "^19" }
}
```

Halaman awal yang tampil:

![Halaman awal proyek Next.js](../../assets/img/bab19-home.png)

## Ringkasan

- `npx create-next-app <nama>` membuat proyek; pilih **App Router**.
- Proyek awal kursus tersedia sebagai snapshot; jalankan `npm install` lalu `npm run dev`.
