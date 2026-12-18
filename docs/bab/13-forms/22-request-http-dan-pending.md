# Request HTTP dari Action & `pending`

> **Sesuai video:** Section 18 · lecture 279 (Sending an HTTP Request via a Form Action) dan lecture 280 (Using the "pending" State from useActionState()).

## Pengantar

Sekarang tombol vote benar-benar mengirim request ke backend, lalu kita perbaiki pengalaman penggunanya dengan menonaktifkan tombol selama proses berlangsung.

## Mengirim request di konteks

Di `opinions-context.jsx`, fungsi `upvoteOpinion` dijadikan `async` dan menerima `id`:

```jsx
async function upvoteOpinion(id) {
  const response = await fetch(
    'http://localhost:3000/opinions/' + id + '/upvote',
    { method: 'POST' }
  );

  if (!response.ok) {
    return;
  }

  setOpinions((prevOpinions) => {
    return prevOpinions.map((opinion) => {
      if (opinion.id === id) {
        return { ...opinion, votes: opinion.votes + 1 };
      }
      return opinion;
    });
  });
}
```

Penjelasan:

- URL menggabungkan `id` dan `/upvote`. Backend mengharapkan request **POST**, sehingga `method: 'POST'` disetel.
- Bila respons tidak OK, fungsi berhenti (`return`), sehingga jumlah vote di UI tidak berubah. Instruktur mengakui idealnya request dibungkus `try`/`catch`, tetapi ia melewatkannya agar kode tetap ringkas.
- Bila sukses, daftar opini diperbarui: opini ber-`id` itu mendapat `votes + 1`.
- `downvoteOpinion` sama, dengan `/downvote` dan `votes - 1`.

Di `Opinion.jsx`, action memanggil fungsi konteks:

```jsx
const { upvoteOpinion, downvoteOpinion } = use(OpinionsContext);

async function upvoteAction() {
  await upvoteOpinion(id);
}

async function downvoteAction() {
  await downvoteOpinion(id);
}
```

- Keduanya `async` dan memakai `await` agar React menunggu sampai selesai.
- `id` didapat dari props, itulah alasan action didefinisikan di dalam komponen.

Hasilnya: saat vote ditekan, angka berubah setelah sekitar satu detik (karena jeda buatan di backend). Menekan tombol berkali-kali membuat angka terlihat aneh. Data tersimpan di backend, jadi bertahan setelah reload.

## Menonaktifkan tombol memakai `pending`

Tombol vote ada **di dalam komponen `Opinion`** yang juga mendefinisikan action. Memakai `useFormStatus` berarti harus memisahkan tombol menjadi komponen lain. Instruktur menawarkan jalan lain: `pending` dari `useActionState`.

```jsx
const [upvoteFormState, upvoteFormAction, upvotePending] =
  useActionState(upvoteAction);
const [downvoteFormState, downvoteFormAction, downvotePending] =
  useActionState(downvoteAction);

<button formAction={upvoteFormAction} disabled={upvotePending || downvotePending}>
  {/* ikon */}
</button>
<button formAction={downvoteFormAction} disabled={upvotePending || downvotePending}>
  {/* ikon */}
</button>
```

Penjelasan:

- Satu pemanggilan `useActionState` hanya mengurus satu action, maka dipanggil **dua kali**.
- State awal tidak diberikan (`null` sudah cukup, karena tidak ada state form di sini).
- Hasil destructuring diberi nama berbeda (`upvoteFormAction`, `downvotePending`, dst.) agar tidak bentrok. State-nya tidak dipakai, tetapi tetap harus diambil dari array.
- Tombol memakai `...FormAction` hasil hook, dan `disabled` bernilai benar bila **salah satu** dari kedua tombol sedang diproses, sehingga **kedua tombol** nonaktif selama vote diproses.

### Output nyata

Menekan upvote pada opini pertama (backend didiamkan 4 detik). Tombol nonaktif (tampak pudar) dan angka masih 0:

![Saat pending: tombol nonaktif dan angka belum berubah](../../assets/img/bab13b-pending-menunggu.png)

Setelah respons datang, angka menjadi 1 dan tombol aktif lagi:

![Setelah selesai: angka menjadi 1](../../assets/img/bab13b-pending-selesai.png)

> Demo: `/?demo=bab13b&step=multiple` (sebelum `pending`) dan `/?demo=bab13b&step=pending` (dengan tombol dinonaktifkan).

## Ringkasan

- Action boleh memanggil fungsi `async` yang mengirim request; gunakan `await` supaya React menunggu.
- `pending` dari `useActionState` dapat menonaktifkan tombol tanpa harus memecah komponen; panggil hook sekali per action.
