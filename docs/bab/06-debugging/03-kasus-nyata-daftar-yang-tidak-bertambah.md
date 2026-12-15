# Kasus Nyata: Daftar yang Tidak Bertambah

Kita lihat bug nyata yang sangat sering dialami pemula: tombol ditekan, data berubah, tetapi layar tidak berubah. Kita telusuri penyebabnya langkah demi langkah memakai screenshot dan console.


Gejala: tombol "Tambah Jeruk" ditekan dua kali, tetapi layar tetap menampilkan satu item.

```jsx
function handleAddBug() {
  items.push('Jeruk');   // mutasi langsung pada array state
  setItems(items);       // referensi array yang sama
  console.log('[bug] setelah push, isi array =', JSON.stringify(items));
}
```

**Output tampilan setelah menekan tombol dua kali:**

![Versi bug: layar tetap satu item](../../assets/img/bab06-bug.png)

**Output DOM** (hasil nyata dari browser setelah dua klik):

```html
<ul><li>Apel</li></ul>
Jumlah item di layar: 1
```

**Output console** (hasil nyata):

```text
[render] ShoppingList dirender, jumlah item = 1
[bug] setelah push, isi array = ["Apel","Jeruk"]
[bug] setelah push, isi array = ["Apel","Jeruk","Jeruk"]
```

**Cara menganalisis:**

1. Log `[render]` hanya muncul **sekali** (render awal). Berarti komponen **tidak dirender ulang** meski tombol diklik dua kali.
2. Log `[bug]` menunjukkan array sebenarnya sudah berisi tiga elemen. Jadi datanya berubah, tetapi tampilannya tidak.
3. Kesimpulan: React tidak tahu ada perubahan. `push` memutasi array lama, lalu `setItems(items)` mengirim **referensi yang sama**. React membandingkan referensi lama dan baru; karena identik, ia menganggap state tidak berubah dan melewatkan render.

**Perbaikan:** kirim **array baru**.

```jsx
function handleAddFixed() {
  setItems((prev) => [...prev, 'Jeruk']);
}
```

**Output tampilan setelah dua klik (versi benar):**

![Versi benar: tiga item tampil](../../assets/img/bab06-benar.png)

**Output DOM:**

```html
<ul><li>Apel</li><li>Jeruk</li><li>Jeruk</li></ul>
Jumlah item di layar: 3
```

**Pembahasan:** `[...prev, 'Jeruk']` membuat array baru berisi isi lama plus item baru. Referensinya berbeda, jadi React merender ulang. Ini aturan emas state: **jangan memutasi, buat salinan baru**.

```mermaid
flowchart TD
    A[Layar tidak berubah] --> B{Apakah komponen dirender ulang?}
    B -->|"Tidak (log render tidak muncul)"| C[State tidak benar-benar berubah]
    C --> D[Cek: apakah state dimutasi langsung?]
    D --> E["Ganti dengan salinan baru ([...arr], {...obj})"]
    B -->|Ya| F[Cek logika tampilan / key / kondisi]
```
