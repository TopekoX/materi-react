# Bekerja dengan Stack Trace dan `console.log`

Cara paling sederhana memahami perilaku program adalah mencetak nilai-nilainya ke console. Dengan `console.log`, kamu bisa "mengintip" apa yang terjadi di dalam program.


Cara tercepat memahami apa yang terjadi: cetak nilainya.

```jsx
function ShoppingList() {
  const [items, setItems] = useState(['Apel']);
  console.log('[render] ShoppingList dirender, jumlah item =', items.length);
  ...
}
```

**Pembahasan:**

- `console.log` di badan komponen berjalan **setiap render**, jadi kamu bisa melihat kapan dan berapa kali komponen dirender.
- Beri awalan seperti `[render]` agar mudah difilter di console.
- Hapus log sebelum produksi; log ada untuk membantu menemukan bug, bukan bagian aplikasi.

**Contoh nyata** (demo `bab06`, `/?demo=bab06&mode=bug`). Tampilan aplikasi yang log `[render]` dan `[bug]`-nya dibahas pada sub-bab berikutnya:

![Aplikasi daftar belanja yang di-debug](../../assets/img/bab06-bug.png)
