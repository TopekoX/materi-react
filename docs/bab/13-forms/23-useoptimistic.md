# `useOptimistic`

> **Sesuai video:** Section 18 · lecture 281 (Adding Optimistic Updating).

## Pengantar

Menunggu satu detik sebelum angka vote berubah tidak buruk, tetapi bisa lebih baik. Dengan **optimistic updating**, UI diperbarui **seketika**, seolah-olah request pasti berhasil, sementara request berjalan di belakang layar. React menyediakan hook **`useOptimistic`** untuk ini.

## Cara kerja

```jsx
const [optimisticVotes, setVotesOptimistically] = useOptimistic(
  votes,
  (prevVotes, mode) => (mode === 'up' ? prevVotes + 1 : prevVotes - 1)
);

async function upvoteAction() {
  setVotesOptimistically('up');
  await upvoteOpinion(id);
}

async function downvoteAction() {
  setVotesOptimistically('down');
  await downvoteOpinion(id);
}

// <span>{optimisticVotes}</span>
```

Penjelasan bertahap:

- **Argumen 1** `votes`: nilai yang ingin diperbarui secara optimistis; ini state awalnya (di sini berasal dari props).
- **Argumen 2**: fungsi yang dipanggil React **pada saat yang Anda tentukan**. Parameter pertamanya selalu **state sebelumnya** (diberikan React). Parameter lain (`mode`) adalah argumen yang Anda kirim sendiri. Fungsi ini mengembalikan state baru: `prevVotes + 1` bila `mode` adalah `'up'`, selain itu `prevVotes - 1`.
- Hasil hook adalah array dua elemen, mirip `useState`:
  1. `optimisticVotes`: nilai optimistis yang dipakai di JSX.
  2. `setVotesOptimistically`: fungsi untuk memicu pembaruan. Argumen yang diberikan ke sana (di sini `'up'` atau `'down'`) diteruskan sebagai parameter setelah state sebelumnya.
- `setVotesOptimistically` dipanggil **di dalam action**, sebelum `await upvoteOpinion(id)`, sehingga UI berubah sebelum request dikirim.
- JSX menampilkan `optimisticVotes`, bukan `votes`.

Hal penting: nilai optimistis ini **sementara**. Ia hanya tampil selama form sedang dikirim; setelah action selesai, React membuangnya dan memakai state UI yang sebenarnya (dari konteks).

### Output nyata

Menekan upvote pada opini kedua: angka langsung naik dari 1 ke **2** walau request baru selesai beberapa detik kemudian (tombol tampak nonaktif karena `pending`):

![Angka naik seketika sebelum backend menjawab](../../assets/img/bab13b-optimistic.png)

### Bila request gagal

Instruktur menunjukkan skenario gagal dengan membuat endpoint upvote membalas status 500. Hasilnya: angka tetap naik seketika, lalu **kembali ke nilai semula** saat action selesai (karena nilai optimistis dibuang dan state aslinya tidak berubah).

Demo memperagakannya dengan `&fail=1` (backend tiruan membalas 500 untuk upvote). Pada opini yang tadinya 1:

![Sesaat sesudah klik: angka naik ke 2](../../assets/img/bab13b-optimistic-gagal-sementara.png)

![Setelah backend membalas 500: angka kembali ke 1](../../assets/img/bab13b-optimistic-rollback.png)

> Demo: `/?demo=bab13b&step=optimistic` dan `/?demo=bab13b&step=optimistic&fail=1`. Catatan jujur: `&fail=1` hanya mengubah URL upvote menjadi `...?fail=1` dan server tiruan menanggapinya dengan 500; di video instruktur mengubah kode backend secara langsung.

## Ringkasan

- `useOptimistic(nilaiAsli, fungsiUpdate)` mengembalikan `[nilaiOptimistis, setOptimistis]`.
- Panggil `setOptimistis(...)` di dalam action sebelum request, dan tampilkan nilai optimistis di UI.
- Nilai optimistis bersifat sementara; setelah action selesai, state asli kembali, jadi pembaruan yang gagal otomatis "digulung balik".
