# Masalah: Props Tidak Diteruskan ke Elemen Dalam

> **Sesuai video:** Section 4 · lecture 65 "Problem: Props Are Not Forwarded To Inner Elements"

## Pengantar

Aplikasi sudah berjalan baik dan kodenya boleh dibiarkan seperti ini. Tetapi sebelum pindah ke proyek berikutnya, kita buat dua komponen lagi, karena ada fitur React penting yang perlu kamu ketahui. Yang pertama menunjukkan sebuah **masalah** tentang props.

## Struktur yang berulang

Di `CoreConcepts.jsx` ada `section` dengan judul di dalamnya, lalu konten (di sini daftar). Di `Examples.jsx` strukturnya serupa: `section` dengan judul `h2`, lalu konten (tombol tab dan isi tab). Seiring aplikasi tumbuh dan lebih banyak bagian ditambahkan, struktur "judul + konten di bawahnya, dibungkus `section`" akan terus berulang. Jadi kita buat komponen `Section` yang **selalu menegakkan struktur itu**.

## Komponen `Section`

```jsx
// components/Section.jsx
export default function Section({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
```

- `title` mengisi judul secara dinamis lewat props.
- `children` (prop khusus dari Bab 3) dipakai agar `Section` jadi **pembungkus** isi di bawah judul.

Pemakaian di `Examples.jsx`, setelah mengimpor `Section` dari `./Section.jsx`: ganti `section` bawaan dengan komponen kustom, dan ganti `h2` dengan prop `title`:

```jsx
<Section title="Examples" id="examples">
  <Tabs ... />
</Section>
```

## Masalah yang muncul

Setelah disimpan, **styling rusak** (misalnya tombol-tombol rusak). Penyebabnya: di `index.css` ada aturan yang memakai `id="examples"` untuk menata elemen itu dan sebagian anaknya (`h2`, `menu`). Kita memang memberi `id="examples"` pada komponen `Section` kita, tetapi **komponen `Section` tidak memakai prop `id` itu**.

Inilah poin penting yang berlaku di React secara umum: **ketika kamu memberi props (atribut) pada komponen kustom, props itu TIDAK otomatis diteruskan ke JSX yang dipakai di dalam komponen itu.** Tidak ada koneksi ajaib. React hanya memasang props pada elemen **tempat kamu, developer, memasangnya**. Jadi `id` tadi hilang: diabaikan React dan tidak ada di DOM hasil render, dan itu sebabnya gayanya hilang.

**Output (DOM hasil render demo `/?demo=bab04-steps&step=props-lost`)**: `section` bawaan tidak memiliki `id` maupun `class` yang dikirim.

![Props id dan className hilang](../../assets/img/bab04-s-props-lost.png)

## Solusi sementara yang tidak skalabel

Kita bisa melakukan destructuring `id` lalu memasangnya manual:

```jsx
export default function Section({ title, children, id }) {
  return (
    <section id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
```

Styling pulih. Tetapi cara ini harus diulang untuk setiap atribut baru. Kalau mau juga memasang `className`, kita harus men-destructure-nya dan memasangnya manual lagi. Itu **tidak skalabel dan tidak nyaman**. Karena itu ada pola yang disebut *forwarded props* atau *proxy props*, dibahas di sub-bab berikutnya.

## Ringkasan

- Props pada komponen kustom tidak otomatis diteruskan ke elemen di dalamnya.
- Memasang manual setiap atribut tidak skalabel; gunakan pola forwarded props.
