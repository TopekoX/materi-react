# Breakpoint dan `debugger`

Breakpoint memungkinkan kamu menghentikan program di baris tertentu lalu memeriksa semua nilai di titik itu, lebih rinci dibanding `console.log`.


Untuk memeriksa nilai pada baris tertentu tanpa banyak `console.log`:

```jsx
function handleAddFixed() {
  debugger;
  setItems((prev) => [...prev, 'Jeruk']);
}
```

**Pembahasan:**

- Dengan DevTools terbuka, eksekusi **berhenti** pada baris `debugger`. Kamu bisa melihat nilai variabel, menelusuri langkah demi langkah (*step over/into*), dan memeriksa *call stack*.
- Alternatif tanpa mengubah kode: buka tab **Sources**, cari file (Vite menampilkan kode sumber aslimu), lalu klik nomor baris untuk membuat breakpoint.
- Hapus `debugger` setelah selesai.
