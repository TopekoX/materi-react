# State & Hooks

> **Sesuai video:** Section 3 · lecture 53 "Managing State & Using Hooks [Core Concept]"

## Pengantar

Kita tidak bisa memperbarui UI dengan variabel biasa karena fungsi komponen tidak dijalankan lagi. Kita butuh cara **memberi tahu React bahwa UI harus diperbarui**. Caranya lewat konsep penting: **state**.

State adalah soal mendaftarkan "variabel" yang **dikelola oleh React** dan diperbarui dengan **fungsi yang disediakan React**, yang sekaligus memberi tahu React bahwa data berubah sehingga UI diperbarui.

## `useState` dan Hooks

State dibuat dengan fungsi yang diimpor dari library React:

```jsx
import { useState } from 'react';
```

`useState` adalah sebuah **React Hook**. Semua fungsi berawalan `use` di proyek React adalah Hooks. Hooks secara teknis fungsi biasa, tetapi ada **dua aturan Hooks**:

1. Hanya boleh dipanggil **di dalam fungsi komponen React** atau di dalam Hook lain (Hook kustom, dipelajari nanti).
2. Harus dipanggil **di level atas** fungsi komponen, **tidak bersarang** di dalam fungsi lain, `if`, loop, atau semacamnya. (Contoh: tidak boleh di dalam `handleSelect`.)

Hook `useState` mengelola **state spesifik-komponen**: data yang disimpan React dan, bila berubah, **memicu fungsi komponen dijalankan ulang**. Itulah yang tadi kita butuhkan.

## Cara memakai

`useState` menerima satu argumen, **nilai awal** (dipakai saat komponen pertama kali dirender), dan **mengembalikan array berisi tepat dua elemen**. Gunakan **array destructuring**:

```jsx
import { useState } from 'react';

function App() {
  const [selectedTopic, setSelectedTopic] = useState('Please click a button');

  function handleSelect(selectedButton) {
    setSelectedTopic(selectedButton);
  }

  return (
    <div>
      <menu>
        <TabButton onSelect={() => handleSelect('components')}>Components</TabButton>
        <TabButton onSelect={() => handleSelect('jsx')}>JSX</TabButton>
        <TabButton onSelect={() => handleSelect('props')}>Props</TabButton>
        <TabButton onSelect={() => handleSelect('state')}>State</TabButton>
      </menu>
      {selectedTopic}
    </div>
  );
}
```

**Pembahasan:**

- Nama dua elemen itu bebas, tetapi konvensinya: `selectedTopic` (nilai) dan `setSelectedTopic` (fungsi pembarunya), dengan awalan `set`.
- **Elemen pertama** adalah **snapshot data saat ini** untuk siklus eksekusi komponen itu: nilai awal pada eksekusi pertama, dan nilai terbaru pada eksekusi ulang.
- **Elemen kedua** selalu **fungsi dari React** untuk memperbarui state. Memanggilnya **menyimpan nilai baru dan memberi tahu React agar fungsi komponen dieksekusi ulang**. Itulah bagian yang tadi kurang.
- Kita bisa memakai `const` karena konstanta dibuat ulang tiap fungsi komponen dieksekusi; React menyimpan nilai aslinya di balik layar dan mengisikannya saat eksekusi ulang.
- Di `handleSelect` kita panggil `setSelectedTopic(selectedButton)`, dan di JSX kita tampilkan `{selectedTopic}`.

**Output:** klik "Components" mengubah teks menjadi `components`, klik "JSX" menjadi `jsx`. Akhirnya UI bisa diperbarui.

![Setelah klik JSX, layar berubah](../../assets/img/bab03-s-state.png)

```text
Awal:                       Please click a button
Setelah klik "JSX":         jsx
Setelah klik "Components":  components
```

## Hal menarik: nilai lama di console

Jika `console.log(selectedTopic)` ditaruh di `handleSelect` **setelah** `setSelectedTopic`, console mencetak **nilai lama** walau UI sudah menampilkan nilai baru. Penyebabnya: memanggil `setSelectedTopic` hanya **menjadwalkan** pembaruan state, lalu React mengeksekusi ulang fungsi komponen; nilai baru baru tersedia **setelah** `App` dieksekusi lagi. Pada saat log itu kita masih berada di "eksekusi `App` yang lama". Selain itu, log "App component executing" dan "TabButton component executing" **muncul lagi** setiap state berubah, karena `App` dieksekusi ulang dan `TabButton` yang dipakainya ikut dieksekusi lagi.

```mermaid
sequenceDiagram
    participant U as Pengguna
    participant A as App
    participant R as React
    U->>A: klik "JSX"
    A->>R: setSelectedTopic('jsx')
    R->>A: jalankan App() lagi (state = 'jsx')
    A-->>R: JSX baru
    R->>U: perbarui bagian layar yang berbeda
```

## Ringkasan

- State = data yang dikelola React; mengubahnya memicu eksekusi ulang komponen.
- `useState(awal)` mengembalikan `[nilai, fungsiPengubah]`.
- Aturan Hooks: di dalam komponen/Hook lain, dan di level atas.
- Pembaruan state terjadwal: nilai baru terlihat di eksekusi berikutnya.
