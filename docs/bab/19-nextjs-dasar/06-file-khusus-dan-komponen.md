# File Khusus, Komponen Kustom, dan Struktur Folder

> **Sesuai video:** Section 26 · lecture 434 (*Reserved Files, Custom Components & How To Organize*) dan 435 (*Reserved Filenames*, artikel tanpa transkrip).

> Lecture 435 berupa artikel; tidak ada transkrip. Bagian "daftar nama file tercadang" di bawah adalah tambahan dari pengetahuan umum, bukan dari video.

## Pengantar

Folder `app` penuh nama file khusus, tetapi proyek tentu juga butuh komponen biasa. Bagian ini menjelaskan mana yang diperlakukan khusus dan mana yang diabaikan Next.js.

## File khusus yang sudah muncul

- `page.js`: isi sebuah rute.
- `layout.js`: cangkang halaman.
- `globals.css`: CSS global, diimpor di `layout.js` (nama ini bukan tercadang; ia hanya diimpor).
- `icon.png`: nama tercadang; gambar bernama `icon` langsung di `app` dipakai sebagai **favicon**, makanya tab punya ikon walau `layout.js` tidak mengaturnya.

(Tambahan umum, tidak dari video: ada juga `loading.js`, `error.js`, `not-found.js`, `route.js`, dan lainnya; beberapa di antaranya muncul di bab berikutnya.)

## Komponen kustom biasa

Komponen yang bukan halaman boleh ditaruh di mana saja. Instruktur memindahkan gambar dan judul ke `header.js`:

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

dan memakainya di `page.js` seperti React biasa:

```jsx
import Header from '@/components/header';
```

Nama file `header.js` huruf kecil mengikuti gaya nama file Next.js lain; boleh juga `Header.js` atau ekstensi `.jsx`. Komponen ini **tidak diproses khusus** oleh Next.js (bukan halaman/layout).

## Di dalam atau di luar folder `app`?

Komponen boleh ditaruh di `app/components/`. Folder `components` di situ tidak menjadi rute `/components`, karena tidak ada `page.js` di dalamnya: file di sana diabaikan untuk routing. Instruktur lebih suka menaruh komponen **di luar** `app`, supaya `app` hanya untuk routing. Dokumentasi resmi Next.js punya artikel tentang berbagai struktur proyek (tautan dilampirkan di lecture).

Bukti dari demo (komponen di folder `components/` di luar `app`): `GET /components` → **404**.

![404 untuk /components](../../assets/img/bab19-404.png)

## Alias `@`

Setelah komponen berada di luar `app`, impor memakai alias `@` yang merujuk ke akar proyek. Alias ini diatur `jsconfig.json`:

```json
{ "compilerOptions": { "paths": { "@/*": ["./*"] } } }
```

Maka `import Header from '@/components/header'` sama dengan path ke `components/header.js` dari akar, tanpa `../..`.

## Ringkasan

- Nama file tertentu (`page.js`, `layout.js`, `icon.png`) membuka fitur; file lain biasa saja.
- Komponen kustom ditulis seperti React biasa dan bebas ditaruh; folder tanpa `page.js` bukan rute.
- Alias `@` (dari `jsconfig.json`) menyederhanakan path impor.
