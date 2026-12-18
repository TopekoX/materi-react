# Proyek OpinionBoard

> **Sesuai video:** Section 18 · lecture 274 (A Demo App: Introduction) dan lecture 275 (Handling Form Submission).

## Pengantar

Untuk fitur lanjutan (action asinkron dan sebagainya), instruktur menyiapkan proyek baru yang **berkomunikasi dengan backend**: sebuah aplikasi untuk berbagi opini secara anonim ("OpinionBoard"). Pastikan Anda sudah menyelesaikan section pengiriman HTTP request, karena bagian ini memakainya.

## Menjalankan proyek (versi kursus)

1. Masuk ke folder `backend`, jalankan `npm install` (hanya memasang `express`), lalu `npm start`. Backend adalah aplikasi Node/Express sederhana yang menyimpan data di `db.json`, sebagai pengganti database. Rutenya: ambil opini, kirim opini, upvote, dan downvote.
2. Di terminal lain, di folder utama, jalankan `npm run dev`, lalu buka `localhost:5173`.

Anda akan melihat dua opini yang diambil dari backend dan sebuah form untuk mengirim opini baru.

> **Catatan demo di buku ini:** demo `bab13b` memakai **backend tiruan** `source/server/bab13-server.js` (tanpa dependensi, data disimpan **di memori**, bukan `db.json`) dengan endpoint yang sama dan port 3000. Jalankan `npm run server:bab13`. Variabel `DELAY=4000` memperpanjang jeda 1 detik agar status "pending" bisa di-screenshot. Backend ini tidak bisa berjalan bersamaan dengan `server:bab11` (sama-sama port 3000).

## Latihan: menangani submit dengan action

Instruktur memberi latihan: tangani form `NewOpinion` dengan form action, validasi sesuka Anda, tampilkan galat, dan kosongkan form bila valid (belum perlu mengirim ke backend). Berikut cara instruktur:

```jsx
async function shareOpinionAction(prevState, formData) {
  const title = formData.get('title');
  const body = formData.get('body');
  const userName = formData.get('userName');

  let errors = [];

  if (title.trim().length < 5) {
    errors.push('Title must be at least five characters long.');
  }

  if (body.trim().length < 10 || body.trim().length > 300) {
    errors.push('Opinion must be between 10 and 300 characters long.');
  }

  if (!userName.trim()) {
    errors.push('Please provide your name.');
  }

  if (errors.length > 0) {
    return { errors, enteredValues: { title, body, userName } };
  }

  return { errors: null };
}

const [formState, formAction] = useActionState(shareOpinionAction, { errors: null });
```

Penjelasan:

- Action didefinisikan **di dalam** komponen karena nanti akan memakai sesuatu yang hanya tersedia di sana.
- Validasi: judul minimal lima karakter (setelah `trim`), isi opini 10 sampai 300 karakter, dan nama tidak boleh kosong.
- Bila ada galat, kembalikan `errors` dan `enteredValues` agar input terisi ulang; bila tidak, kembalikan `errors: null`.
- Karena memakai `useActionState`, urutan parameter adalah `(prevState, formData)`.
- JSX: daftar galat (di sini kelas `errors`) di atas tombol, dan `defaultValue={formState.enteredValues?.userName}` (juga `title` dan `body`) pada input dan textarea.

### Output nyata

Mengisi nama `Ani`, judul `Hai` (terlalu pendek), lalu Submit:

![Dua galat validasi tampil dan nilai yang dimasukkan tetap ada](../../assets/img/bab13b-practice-errors.png)

> Demo: `/?demo=bab13b&step=opinion-start` (proyek awal) dan `/?demo=bab13b&step=practice` (hasil latihan).

## Ringkasan

- OpinionBoard memuat opini dari backend dan mengirim opini baru lewat form.
- Latihan: action + `useActionState` + validasi + `enteredValues`, seperti sub-bab sebelumnya.
