# Banyak Action dalam Satu Form

> **Sesuai video:** Section 18 · lecture 278 (Registering Multiple Form Actions).

## Pengantar

Form tidak hanya satu di aplikasi ini. Setiap opini punya **tombol vote** (upvote dan downvote) di dalam sebuah form. Satu form, dua tombol, dan tiap tombol harus melakukan hal berbeda. Bagaimana mendaftarkan dua action berbeda?

## `formAction` pada tombol

Selain `action` pada `<form>`, React membolehkan prop **`formAction`** pada **tombol di dalam form**. Fungsi yang dipasang ke tombol itu dijalankan saat tombol itulah yang ditekan.

```jsx
function upvoteAction() {
  console.log('UPVOTE');
}

function downvoteAction() {
  console.log('DOWNVOTE');
}

<form className="votes">
  <button formAction={upvoteAction}>{/* ikon panah naik */}</button>
  <span>{votes}</span>
  <button formAction={downvoteAction}>{/* ikon panah turun */}</button>
</form>
```

Penjelasan:

- Kedua action didefinisikan **di dalam komponen `Opinion`**, karena nanti butuh `id` opini yang berasal dari props.
- Form ini tidak punya input, jadi `formData` tidak dibutuhkan. Yang penting fungsinya terpanggil.
- Mengklik tombol atas mencatat `UPVOTE` di console, dan tombol bawah mencatat `DOWNVOTE`.

Langkah berikutnya: benar-benar mengirim request ke backend.

> Demo: `/?demo=bab13b&step=multiple` menampilkan versi akhir lecture berikutnya (action sudah memanggil backend); versi dengan `console.log` mengikuti video dan tidak dibuat sebagai langkah demo tersendiri karena kode resmi tidak menyimpannya.

## Ringkasan

- Satu form bisa punya beberapa action lewat prop `formAction` pada masing-masing tombol.
- Definisikan action di dalam komponen bila perlu mengakses props seperti `id`.
