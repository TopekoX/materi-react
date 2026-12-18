# Rute Dinamis dan Parameter

> **Sesuai video:** Section 26 · lecture 436 (*Configuring Dynamic Routes & Using Route Parameters*).

## Pengantar

Blog dengan banyak artikel tidak mungkin membuat satu folder per artikel (`post-1`, `post-2`, ...): tidak skalabel. Solusinya **rute dinamis**: satu rute yang dapat merender halaman berbeda untuk nilai path yang berbeda.

## Struktur folder

```text
app/
  blog/
    page.js          ← /blog
    [slug]/
      page.js        ← /blog/apa-saja
```

Folder dengan **kurung siku** `[slug]` menandai segmen path yang nilainya belum diketahui. Nama di dalamnya (`slug`, bebas) menjadi pengenal yang dipakai nanti. `page.js` tetap dibutuhkan di dalamnya.

## `/blog`: daftar tautan

```jsx
import Link from 'next/link';

export default function BlogPage() {
  return (
    <main>
      <h1>The Blog</h1>
      <p><Link href="/blog/post-1">Post 1</Link></p>
      <p><Link href="/blog/post-2">Post 2</Link></p>
    </main>
  );
}
```

## `/blog/[slug]`: satu file, banyak halaman

Next.js memberi setiap komponen halaman prop khusus **`params`** (tidak perlu diteruskan manual; Next.js yang merender komponen ini). `params` berisi satu key untuk tiap placeholder, dengan nilai konkret dari URL.

Di video (Next 14):

```jsx
export default function BlogPostPage({ params }) {
  return (
    <main>
      <h1>Blog Post</h1>
      <p>{params.slug}</p>
    </main>
  );
}
```

**Perbedaan versi:** di Next.js 15 (yang dipakai buku) `params` adalah *Promise*, jadi komponen dibuat `async` dan di-`await`:

```jsx
export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  return (
    <main>
      <h1>Blog Post</h1>
      <p>{slug}</p>
    </main>
  );
}
```

Dengan nilai ini kelak bisa mengambil data (misalnya dari database) berdasarkan `slug` dan menampilkannya.

## Output nyata

```text
GET /blog/post-1        → <main><h1>Blog Post</h1><p>post-1</p></main>
GET /blog/anything-else → 200 (halaman yang sama, nilai slug berbeda)
```

![/blog/post-1](../../assets/img/bab19-blog-post1.png)

Hasil `next build` (Next 15) memperlihatkan jenis tiap rute:

```text
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /about
├ ○ /blog
├ ƒ /blog/[slug]
└ ○ /icon.png
○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand
```

Rute biasa dirender sebagai statis saat build (sehingga `console.log('executing')` muncul saat `next build`, bukan setiap permintaan), sedangkan `/blog/[slug]` dirender sesuai permintaan.

Instruktur menutup dengan menyebut hal yang akan datang: halaman *not found* kustom, penanganan error, pengambilan dan perubahan data, semuanya di proyek *Foodies*.

## Ringkasan

- `[nama]` pada folder = segmen path dinamis; satu `page.js` melayani banyak URL.
- Nilainya tersedia lewat prop `params` (`params.slug`; di Next 15 `await params`).
