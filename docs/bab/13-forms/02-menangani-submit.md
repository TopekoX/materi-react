# Menangani Submit Form

> **Sesuai video:** Section 17 · lecture 254 (Handling Form Submission).

## Pengantar

Agar aplikasi bereaksi saat pengguna mengirim form, kita perlu menangani submit-nya. Ada jebakan khas: **tombol di dalam `<form>` otomatis men-submit form dan memuat ulang halaman**. Memahami alasannya penting supaya Anda tahu kenapa hampir semua kode React memakai `event.preventDefault()`.

## `htmlFor`, bukan `for`

Di `Login.jsx` proyek awal, `<label>` memakai prop `htmlFor`. Itu padanan React untuk atribut `for` di HTML. Sama seperti `className` menggantikan `class`, `htmlFor` dipakai karena `class` dan `for` adalah kata yang dicadangkan di JavaScript.

## Percobaan pertama: `onClick` pada tombol

Instruktur menambahkan fungsi `handleSubmit` dan memasangnya ke `onClick` tombol Login, dengan `console.log('submitted')` di dalamnya.

```jsx
function handleSubmit() {
  console.log('submitted');
}
// ...
<button className="button" onClick={handleSubmit}>Login</button>
```

Hasilnya aneh: tulisan "submitted" sempat muncul lalu hilang. Ternyata **halaman dimuat ulang**. Tanda-tandanya:

- ikon refresh di browser berubah sebentar menjadi tanda silang,
- URL mendapat query string baru di ujungnya,
- di tab *Network* terlihat satu request yang dibuat otomatis oleh browser.

Penyebabnya: tombol di dalam elemen `<form>` bertipe `submit` secara default. Browser lalu membuat **HTTP request ke server yang melayani halaman**. Perilaku ini wajar di aplikasi full-stack klasik, tempat server merender halaman dan memproses form. Tetapi pada aplikasi React biasa, server itu hanya server pengembangan (atau server statis saat sudah dirilis), jadi tidak ada kode yang siap memproses form tersebut.

### Output nyata

Demo `native` mengulang percobaan ini. Karena `?demo=...` ikut hilang saat browser mengirim GET, demo menaruh dua input tersembunyi (`demo`, `step`) supaya halaman kembali ke demo yang sama. Setelah mengisi email dan password lalu menekan Login:

![Setelah klik Login, halaman dimuat ulang dan query string terisi](../../assets/img/bab13-native-reload.png)

Pada gambar, "Halaman dimuat: 2 kali" dihitung dari `sessionStorage`, dan query URL berisi `email=...&password=...`. Itu hasil nyata dari request yang dikirim browser (perhatikan pula bahwa password ikut tampil di URL, alasan lain untuk tidak membiarkan perilaku ini).

> Demo: `/?demo=bab13&step=native`. Catatan: log `submitted` tidak tampak di panel karena demo ini memang memuat ulang halaman, persis seperti di video.

## Dua cara mencegahnya

**Cara 1: `type="button"`.** Tombol bertipe `button` tidak men-submit form. Tipe bawaan adalah `submit` (tidak perlu ditulis). Instruktur menunjukkan ini bekerja: log tetap ada dan halaman tidak dimuat ulang.

**Cara 2 (lebih elegan): `onSubmit` pada `<form>`.** Tombol dibiarkan bertipe `submit`, `onClick` dihapus, dan penanganan dipasang di elemen form.

```jsx
function handleSubmit(event) {
  event.preventDefault();
  console.log('Submitted!');
}

return (
  <form onSubmit={handleSubmit}>
    {/* ...input... */}
    <button className="button">Login</button>
  </form>
);
```

Penjelasan:

- `onSubmit` dipicu saat form dikirim oleh tombol bertipe submit.
- React memberi **objek event** ke `handleSubmit`. Objek ini punya metode `preventDefault()` yang **mencegah perilaku bawaan browser**, yaitu membuat dan mengirim HTTP request tadi.
- Pola ini sangat umum di proyek React: dengarkan event submit, panggil `event.preventDefault()` lebih dulu, baru tulis logika Anda.
- Cara ini juga memudahkan pengambilan nilai input (dibahas di sub-bab berikutnya).

### Output nyata

![Dengan onSubmit dan preventDefault, log Submitted! tetap ada](../../assets/img/bab13-submit-prevent.png)

> Demo: `/?demo=bab13&step=prevent`.

## Catatan: Form Actions

Instruktur menyebut bahwa pada React 19 ada cara lain, **Form Actions**. Di section ini ia memakai `onSubmit` karena pola itu masih sangat umum dan juga berjalan di versi React lama. Form Actions dibahas di [Form Actions: Dasar](14-form-actions-dasar.md).

## Ringkasan

- Tombol di dalam `<form>` bertipe `submit` secara default dan membuat browser mengirim request, sehingga halaman dimuat ulang.
- Pakai `onSubmit` di `<form>` dan panggil `event.preventDefault()`.
- Alternatifnya `type="button"`, tetapi `onSubmit` lebih fleksibel.
