# Kode Lengkap

> **Sesuai video:** Section 26 · lecture 428–436 (hasil akhir: tahap `04-configuring-dynamic-routes` kursus, disesuaikan ke Next.js 15).

## Pengantar

Berkas-berkas proyek dasar Next.js. `app/globals.css`, `app/icon.png`, dan `public/logo.png` tidak diubah dari snapshot kursus (lihat `next-demos/bab19/`).

Jalankan: `cd next-demos/bab19 && npm install && npm run dev`, lalu buka `http://localhost:3100`.

## `package.json`

```json
{
  "name": "bab19-next-dasar",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 3100",
    "build": "next build",
    "start": "next start -p 3100"
  },
  "dependencies": {
    "next": "^15",
    "react": "^19",
    "react-dom": "^19"
  }
}
```

## `jsconfig.json`

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

## `app/layout.js`

```jsx
import './globals.css'

export const metadata = {
  title: 'NextJS Course App',
  description: 'Your first NextJS app!',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

## `app/page.js`

```jsx
import Link from 'next/link';

import Header from '@/components/header';

export default function Home() {
  console.log('executing');
  return (
    <main>
      <Header />
      <p>🔥 Let&apos;s get started! 🔥</p>
      <p><Link href="/about">About Us</Link></p>
    </main>
  );
}
```

## `app/about/page.js`

```jsx
export default function AboutPage() {
  return (
    <main>
      <h1>About Us</h1>
    </main>
  );
}
```

## `app/blog/page.js`

```jsx
import Link from 'next/link';

export default function BlogPage() {
  return (
    <main>
      <h1>The Blog</h1>
      <p>
        <Link href="/blog/post-1">Post 1</Link>
      </p>
      <p>
        <Link href="/blog/post-2">Post 2</Link>
      </p>
    </main>
  );
}
```

## `app/blog/[slug]/page.js`

```jsx
export default async function BlogPostPage({ params }) {
  // Next.js 15+: params adalah Promise (di video, Next 14: params.slug langsung)
  const { slug } = await params;
  return (
    <main>
      <h1>Blog Post</h1>
      <p>{slug}</p>
    </main>
  );
}
```

## `components/header.js`

```jsx
export default function Header() {
  return (
    <>
      <img src="/logo.png" alt="A server surrounded by magic sparkles." />
      <h1>Welcome to this NextJS Course!</h1>
    </>
  );
}
```

## Ringkasan

- Rute = folder di `app` + `page.js`; `layout.js` membungkus halaman; `[param]` untuk rute dinamis.
- `Link` dari `next/link` untuk navigasi internal; `metadata` untuk judul dan deskripsi.
- Halaman bawaan adalah Server Component (dijalankan di server).
