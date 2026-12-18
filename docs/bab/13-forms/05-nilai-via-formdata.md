# Mengambil Nilai: FormData

> **Sesuai video:** Section 17 · lecture 257 (Getting Values via FormData & Native Browser APIs).

## Pengantar

Cara ketiga memakai fitur bawaan browser, bukan fitur React: objek **`FormData`**. Ia membaca semua input di sebuah form sekaligus. Cara ini sangat praktis untuk form kompleks.

## Form yang lebih kompleks: `Signup.jsx`

Lecture ini melampirkan berkas `Signup.jsx`. Letakkan di folder `components`, impor di `App.jsx`, dan gantikan `Login` dengannya. Form ini punya email, password, konfirmasi password, nama depan dan belakang, pilihan peran (select), sekelompok checkbox "How did you find us?", dan checkbox syarat.

Menangani submit-nya sama saja: `onSubmit` dan `event.preventDefault()`. Yang berbeda adalah cara mengambil nilainya.

## Memakai `FormData`

```jsx
function handleSubmit(event) {
  event.preventDefault();

  const fd = new FormData(event.target);
  const acquisitionChannel = fd.getAll('acquisition');
  const data = Object.fromEntries(fd.entries());
  data.acquisition = acquisitionChannel;
  console.log(data);
}
```

Penjelasan:

- `new FormData(event.target)`: `event.target` pada event submit adalah form yang dikirim. `FormData` adalah konstruktor bawaan browser yang mengumpulkan nilai semua input di form itu.
- Syaratnya: **setiap input harus punya atribut `name`** (juga select dan sejenisnya). Nama itu menjadi kunci nilainya.
- `fd.get('email')` mengambil nilai satu input. Untuk banyak input, itu berarti banyak kode.
- Trik umum: `Object.fromEntries(fd.entries())` mengubah semua pasangan nama-nilai menjadi satu objek biasa. `fd.entries()` menghasilkan semacam array pasangan, dan `Object.fromEntries` mengubahnya menjadi objek.
- **Kelemahannya:** input dengan banyak nilai (grup checkbox yang bernama sama) hilang dari `entries()`/`fromEntries`. Karena itu `fd.getAll('acquisition')` dipakai untuk mengambil **array semua nilai yang dicentang**, lalu ditambahkan sendiri ke objek `data`.

### Output nyata

Setelah mengisi semua kolom, mencentang "Google" dan "Referred by friend", lalu menekan Sign up:

![Objek data hasil FormData tampil di panel log](../../assets/img/bab13-formdata.png)

Panel menampilkan objek dengan kunci `email`, `password`, `confirm-password`, `first-name`, `last-name`, `role`, dan `acquisition: ["google","friend"]`.

> Demo: `/?demo=bab13&step=formdata`.

## Ringkasan

- `new FormData(event.target)` + `Object.fromEntries(fd.entries())` mengumpulkan semua nilai input sekaligus; input harus ber-`name`.
- Gunakan `getAll(nama)` untuk grup checkbox (banyak nilai).
- Pilihan yang cocok untuk form besar yang nilainya hanya dibutuhkan saat submit.
