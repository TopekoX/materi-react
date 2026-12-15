# Dependensi Efek

## Pengantar

Argumen kedua `useEffect` adalah **array dependensi**: daftar nilai (props, state) yang dipakai efek. Array ini memberi tahu React **kapan efek harus dijalankan ulang**: hanya jika salah satu nilainya berubah sejak render sebelumnya.

Tiga bentuknya punya perilaku berbeda:

| Bentuk | Efek berjalan |
|---|---|
| tanpa array | setelah **setiap** render |
| `[]` | **sekali** (setelah render pertama) |
| `[a, b]` | setelah render pertama, dan setiap kali `a` atau `b` berubah |

Daripada menghafal, kita ukur langsung.

## Kode (demo penghitung)

```jsx
const runs = { tanpa: 0, kosong: 0, count: 0 };

function DepsDemo() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);

  useEffect(() => { runs.tanpa += 1; });          // tanpa array
  useEffect(() => { runs.kosong += 1; }, []);     // []
  useEffect(() => { runs.count += 1; }, [count]); // [count]

  return (
    <>
      <button onClick={() => setCount((c) => c + 1)}>count + 1</button>
      <button onClick={() => setOther((o) => o + 1)}>other + 1</button>
    </>
  );
}
```

## Pembahasan

- **Dua state**, `count` dan `other`. Hanya `count` dipakai sebagai dependensi pada efek ketiga.
- **Tiga efek**, masing-masing menaikkan penghitungnya sendiri di objek `runs` (di luar komponen, supaya tidak memicu render).
- **`useEffect(fn)` tanpa array.** Berjalan setelah **semua** render, baik karena `count` maupun `other`.
- **`useEffect(fn, [])`.** Hanya render pertama.
- **`useEffect(fn, [count])`.** Render pertama, lalu hanya saat `count` berbeda dari render sebelumnya. Perubahan `other` tidak memicunya.

### Output nyata

Awal (setelah render pertama, tiap efek berjalan sekali):

![Semua efek berjalan 1 kali](../../assets/img/bab09-deps-awal.png)

Setelah `count + 1` tiga kali dan `other + 1` dua kali (total 5 render tambahan):

![Hitungan setelah 5 perubahan state](../../assets/img/bab09-deps-akhir.png)

```text
tanpa array   : 6
[]            : 1
[count]       : 4
```

**Membaca angkanya:**

- **tanpa array = 6** → 1 render awal + 5 perubahan state (3 + 2).
- **`[]` = 1** → hanya sekali.
- **`[count]` = 4** → 1 awal + 3 kali `count` berubah. Dua klik `other` tidak menghitung.

## Aturan emas dependensi

> Setiap nilai dari komponen (props, state, fungsi) yang **dibaca di dalam efek** harus masuk ke array dependensi.

Contoh nyata pada komponen `Modal` di aplikasi akhir:

```jsx
useEffect(() => {
  if (open) {
    dialog.current.showModal();
  } else {
    dialog.current.close();
  }
}, [open]);
```

Efek membaca `open`, jadi `open` masuk dependensi. Setiap kali `open` berubah, dialog dibuka atau ditutup. `dialog` (ref) tidak perlu masuk karena ref stabil dan tidak memicu render.

![Modal terbuka karena open menjadi true](../../assets/img/bab09-app-modal.png)

Jika kamu lupa memasukkan nilai yang dipakai, efek akan memakai versi lama nilai itu (*stale*), sumber bug yang sulit dilacak. Karena itu aturan linter `react-hooks/exhaustive-deps` sangat berguna.

## Ringkasan

- Dependensi menentukan kapan efek dijalankan ulang.
- Tanpa array = setiap render; `[]` = sekali; `[x]` = saat `x` berubah.
- Masukkan semua nilai yang dibaca di dalam efek.
