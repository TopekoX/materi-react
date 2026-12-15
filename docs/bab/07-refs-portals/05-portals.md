# Portals

## Pengantar

Normalnya, elemen yang dihasilkan sebuah komponen muncul **di tempat komponen itu dipakai** pada DOM. Untuk modal, ini bisa merepotkan. Bayangkan `ResultModal` dipakai di dalam `TimerChallenge` yang berada di dalam beberapa `<div>`. Dialog jadi terkubur dalam susunan HTML yang dalam, dan gaya CSS atau `z-index` induknya bisa mengganggu tampilannya.

**Portal** menyelesaikan ini. Dengan portal, komponen tetap ditulis di tempat biasa, tetapi hasil HTML-nya "dipindahkan" ke tempat lain di DOM, misalnya langsung di bawah `<body>`. Analoginya pintu ajaib: kamu masuk dari ruang A, tetapi keluarnya di ruang B.

Hal penting: portal hanya memindahkan **hasil DOM**. Dalam pohon komponen React, komponen itu tetap anak dari induknya, sehingga props, state, dan event tetap bekerja seperti biasa.

## Kode

Pertama, siapkan tujuan portal di `index.html`:

```html
<body>
  <div id="modal"></div>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>
```

Lalu di `ResultModal`:

```jsx
import { createPortal } from 'react-dom';

return createPortal(
  <dialog ref={dialog} className="result-modal" onClose={onReset}>
    {/* ... isi modal ... */}
  </dialog>,
  document.getElementById('modal')
);
```

## Pembahasan

- **`<div id="modal"></div>`.** Titik tujuan. Letaknya **sejajar** dengan `#root`, bukan di dalamnya, sehingga bebas dari susunan aplikasi.
- **`import { createPortal } from 'react-dom'`.** Fungsi portal berasal dari `react-dom` (bukan `react`) karena berurusan langsung dengan DOM.
- **`createPortal(jsx, elemenDOM)`.** Argumen pertama: JSX yang akan digambar. Argumen kedua: elemen DOM tujuan. Hasil `createPortal(...)` dikembalikan sebagai pengganti JSX biasa.
- **`document.getElementById('modal')`.** Mengambil elemen tujuan.
- **Event dan props tetap jalan.** `onClose`, `ref`, dan props `remainingTime` bekerja normal, karena secara logika komponen masih bagian dari `TimerChallenge`.

## Output nyata

Kita periksa DOM halaman yang sedang berjalan:

```text
dialog di #root: tidak | dialog di #modal: 4 | induk dialog: #modal
```

Artinya: tidak ada `<dialog>` di dalam `#root` (tempat aplikasi). Keempat dialog (satu untuk tiap tantangan) berada di `#modal`, padahal ditulis di dalam `TimerChallenge`.

Tampilan modal dengan latar gelap (di atas semua konten):

![Modal tampil di atas halaman](../../assets/img/bab07-modal-lost.png)

## Gambaran pohon

```mermaid
flowchart TB
    subgraph REACT[Pohon komponen React]
      A[App] --> B[TimerChallenge]
      B --> C[ResultModal]
    end
    subgraph DOM[Pohon DOM di browser]
      body --> modal["#modal  ← dialog muncul di sini"]
      body --> root["#root  ← App, TimerChallenge, dst."]
    end
    C -. createPortal .-> modal
```

## Ringkasan

- Portal memindahkan hasil DOM sebuah komponen ke elemen lain tanpa mengubah hubungan komponennya.
- Cocok untuk modal, tooltip, notifikasi, dan *dropdown* yang harus lepas dari gaya induk.
- Gunakan `createPortal(jsx, elemenTujuan)` dari `react-dom`.
