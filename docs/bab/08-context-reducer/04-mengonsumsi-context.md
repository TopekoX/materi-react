# Mengonsumsi Context

## Pengantar

Context sudah dibuat dan disediakan. Sekarang bagian yang paling sering kamu tulis sehari-hari: **membaca nilainya** di komponen. Istilah resminya *mengonsumsi* (*consume*) context.

Ada dua cara, hasilnya sama:

| Cara | Tersedia | Keterangan |
|---|---|---|
| `useContext(Context)` | semua versi React 16.8+ | cara klasik |
| `use(Context)` | **React 19** | lebih fleksibel (boleh di dalam `if`) |

Di proyek ini kita memakai `use`. Jika kamu menemui kode lama, `useContext` bekerja identik.

## Kode

```jsx
import { use } from 'react';
import { CartContext } from '../store/cart-context.jsx';

function ReadCount() {
  const { items } = use(CartContext);
  return <p>Jumlah item dibaca dengan <code>use(CartContext)</code>: <strong>{items.length}</strong></p>;
}
```

Versi dengan `useContext` (setara):

```jsx
import { useContext } from 'react';

const { items } = useContext(CartContext);
```

## Pembahasan

- **`import { use } from 'react'`.** `use` adalah API React 19 yang bisa membaca context (dan *promise*, dibahas di bab lain).
- **`use(CartContext)`.** Mengembalikan **nilai** dari Provider terdekat di atas komponen ini. Itu persis objek yang kita taruh di `value`.
- **Destructuring `{ items }`.** Mengambil hanya bagian yang dibutuhkan (lihat Bab 2). Komponen ini tidak peduli pada fungsi `add`.
- **Provider terdekat.** Bila ada beberapa Provider bersarang untuk context yang sama, yang paling dekat ke atas yang dipakai.
- **Otomatis ter-update.** Tidak ada `useEffect` atau langganan manual. Saat `value` Provider berubah, React merender ulang komponen ini.
- **Beda dengan `useContext`:** `use` boleh dipanggil secara kondisional (di dalam `if` atau perulangan), sedangkan semua hook biasa tidak boleh.

### Output nyata

Dua klik pada tombol *Tambah Kopi*; teks jumlah item dibaca lewat `use(CartCtx)`:

![Jumlah item dibaca lewat use](../../assets/img/bab08-consume.png)

```text
Jumlah item dibaca dengan use(CartCtx): 2 | Tambah Kopi
```

## Bagaimana dengan aplikasi Toko Mini?

Tiga komponen berbeda memakai context yang sama, masing-masing mengambil bagian yang dibutuhkannya:

| Komponen | Mengambil | Dipakai untuk |
|---|---|---|
| `Header` | `items` | menghitung jumlah (badge) |
| `Product` | `addItemToCart` | tombol *Tambah* |
| `Cart` | `items`, `updateItemQuantity` | daftar, total, tombol `+` / `-` |

```jsx
// Product.jsx
const { addItemToCart } = use(CartContext);
<button onClick={() => addItemToCart(id)}>Tambah</button>
```

Tidak ada props `addItemToCart` yang diteruskan lewat `App`, `#shop`, atau apa pun di tengah. Itulah solusi dari prop drilling.

## Kapan Context bukan pilihan terbaik?

- Data hanya dipakai 1–2 lapis: props biasa lebih sederhana dan lebih jelas.
- Data berubah sangat sering (misalnya posisi mouse): semua pembaca ikut dirender ulang.
- Komponen jadi sulit dipakai ulang di luar Provider.

## Ringkasan

- `use(Context)` (atau `useContext(Context)`) membaca nilai dari Provider terdekat.
- Ambil hanya bagian yang dibutuhkan dengan destructuring.
- Perubahan nilai otomatis merender ulang semua pembacanya.
