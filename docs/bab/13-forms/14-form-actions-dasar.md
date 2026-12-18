# Form Actions: Dasar

> **Sesuai video:** Section 18 · lecture 268 (Module Introduction) dan lecture 269 (What are Form Actions?). Nomor lecture mengikuti urutan kurikulum.

## Pengantar

Section sebelumnya menangani submit secara manual dengan `onSubmit`. Section ini memperkenalkan cara lain yang **baru ada di React 19 atau lebih baru**: **Form Actions**. Dengan fitur ini, Anda memberikan sebuah fungsi ke form, dan React mengurus pengumpulan data form serta pencegahan perilaku bawaan browser.

Instruktur menegaskan bahwa Anda tetap perlu menguasai **kedua** pendekatan, karena keduanya banyak ditemukan di proyek nyata. Section ini mencakup: menggunakan form actions, mengambil nilai dan mengelola state form, action sinkron dan asinkron, serta *optimistic updating*. Proyek awal berupa versi sederhana dari proyek sebelumnya, hanya berisi komponen `Signup`. Cara menjalankannya sama: `npm install`, lalu `npm run dev` dan buka `localhost:5173`.

## Cara lama: `onSubmit`

```jsx
function handleSubmit(event) {
  event.preventDefault();
  // ...
}

<form onSubmit={handleSubmit}>
```

Cara ini masih sah dan banyak dipakai, tanpa memandang versi React.

## Cara baru: prop `action`

Bila memakai React 19 atau lebih baru, fungsi yang sama bisa dipasang ke prop **`action`**:

```jsx
function signUpAction(formData) {
  const enteredEmail = formData.get('email');
  console.log(enteredEmail);
}

<form action={signUpAction}>
```

Penjelasan:

- Atribut `action` sebenarnya ada pada elemen `<form>` di HTML biasa (tanpa React): ia berisi alamat tujuan pengiriman data. Di React, prop ini **dioverride**: React memastikan fungsi Anda yang dijalankan saat form dikirim.
- React otomatis memanggil `preventDefault()` untuk Anda, jadi perilaku bawaan browser tidak terjadi.
- Fungsi action **tidak lagi menerima event**. Ia menerima objek **`formData`**, jenis yang sama dengan yang Anda buat sendiri di section sebelumnya, tetapi di sini dibuat otomatis oleh React.
- Seperti sebelumnya, setiap input harus punya prop `name`. Nama itu menjadi kunci untuk `formData.get(...)`. Kunci `email` di atas berasal dari `name="email"`.
- Instruktur mengganti nama fungsi dari `handleSubmit` menjadi `signUpAction`, karena kita tidak lagi menangani event submit; kita membuat fungsi yang berperan sebagai form action. Itu sekadar preferensi.

### Output nyata

Mengisi email lalu menekan Sign up menampilkan email di log. Instruktur juga memperlihatkan bahwa **form dikosongkan otomatis oleh React** setelah action dijalankan; kita akan mengatasinya nanti.

> Demo: `/?demo=bab13b&step=action`.

## Ringkasan

- `action` pada `<form>` (React 19+) menjalankan fungsi Anda saat form dikirim dan mengosongkan form setelahnya.
- Fungsi menerima `formData`, bukan event; `preventDefault` dilakukan React.
- Input harus bernama (`name`) agar nilainya masuk ke `formData`.
