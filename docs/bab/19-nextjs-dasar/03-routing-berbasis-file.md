# Routing Berbasis File dan Server Component

> **Sesuai video:** Section 26 · lecture 430 (*Understanding File-based Routing & React Server Components*) dan 431 (*Adding Another Route via the Filesystem*).

## Pengantar

Di React biasa, rute dibuat dengan React Router. Di Next.js **tidak ada React Router**: rute dibuat dengan **folder** di dalam folder `app`, dan halaman ditentukan oleh file bernama khusus.

## `page.js`: sebuah halaman (430)

Folder `app` adalah folder terpenting. Di dalamnya `page.js` adalah **nama file tercadang** (*reserved*) yang memberi tahu Next.js bahwa ia harus merender sebuah halaman. Isinya komponen React biasa:

```jsx
import Header from '@/components/header';

export default function Home() {
  console.log('executing');
  return (
    <main>
      <Header />
      <p>🔥 Let&apos;s get started! 🔥</p>
    </main>
  );
}
```

Yang istimewa: ini **Server Component**, komponen yang dijalankan di **server**. Next.js mengeksekusi fungsi komponen di server dan mengirim JSX hasilnya ke browser sebagai HTML.

### Bukti: log tampil di terminal, bukan di browser

Instruktur menambahkan `console.log('executing')`. Di konsol browser tidak ada log itu, berapa kali pun halaman dimuat; log muncul di terminal tempat dev server dijalankan. Output nyata dari terminal `npm run dev` pada demo:

```text
 ✓ Compiled / in 2.4s (629 modules)
executing
 GET / 200 in 2778ms
```

## Menambah rute dengan folder (431)

Untuk menjangkau `localhost:3000/about`, cukup menambah folder `about` di `app`. Namun **folder saja tidak cukup**: tanpa `page.js` hasilnya halaman 404 bawaan. Setelah menambah `app/about/page.js`:

```jsx
export default function AboutPage() {
  return (
    <main>
      <h1>About Us</h1>
    </main>
  );
}
```

Nama fungsinya bebas (`AboutPage` hanya pilihan); yang penting diekspor sebagai *default* dan mengembalikan JSX. Elemen `<main>` dipakai untuk styling (konten terpusat lewat CSS proyek).

![Halaman /about](../../assets/img/bab19-about.png)

Output nyata (`curl` ke dev server): `/` → 200, `/about` → 200.

## Ringkasan

- Rute = folder di `app`; konten = `page.js` di folder itu (tanpa `page.js` → 404).
- Komponen halaman bawaan adalah Server Component: dijalankan di server, log-nya muncul di terminal.
- Nama komponen bebas; nama file yang menentukan fungsi.
