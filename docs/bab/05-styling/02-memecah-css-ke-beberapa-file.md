# Memecah CSS ke Beberapa File

> **Sesuai video:** Section 6 · lecture 107 "Splitting CSS Code Across Multiple Files"

## Pengantar

Cara paling dasar memberi gaya: tulis aturan CSS di sebuah file (selector elemen, ID, atau class), lalu **impor** file itu ke JavaScript. Proyek awal hanya punya `index.css`. Kamu tidak harus memakai satu file; gaya bisa dipecah dan diletakkan di dekat komponen yang memakainya.

## Cara kerja impor CSS

Vite (alat pengembangan dan build di proyek ini) mengenali `import './index.css'` dan menyuntikkan isinya ke halaman. Di developer tools, kamu akan melihat tag `<style>` ditambahkan secara dinamis di `<head>`.

## Memisahkan gaya header

Aturan yang khusus untuk header dipotong dari `index.css` ke `Header.css`, yang diletakkan di samping `Header.jsx`:

```css
header { display: flex; flex-direction: column; align-items: center; margin-top: 2rem; margin-bottom: 2rem; }
header img { object-fit: contain; margin-bottom: 2rem; width: 11rem; height: 11rem; }
header h1 { margin: 0; font-family: Georgia, serif; font-size: 1.5rem; letter-spacing: 0.4em; text-transform: uppercase; color: #d97706; }
header p { text-align: center; color: #a39191; margin: 0.5rem 0; }

@media (min-width: 768px) {
  header { margin-bottom: 4rem; }
  header h1 { font-size: 2.25rem; }
}
```

- `header` mengatur isinya sebagai kolom flexbox yang berada di tengah.
- `header img`, `header h1`, `header p` hanya mengenai elemen di dalam `<header>`.
- `@media (min-width: 768px)` memperbesar judul dan jarak bawah di layar yang lebih lebar.

Lalu impor dari komponennya:

```jsx
import './Header.css';

export default function Header() {
  return (
    <header>
      <img src="/bab05-logo.svg" alt="A canvas" />
      <h1>ReactArt</h1>
      <p>A community of artists and art-lovers.</p>
    </header>
  );
}
```

Tampilannya **sama persis** seperti sebelumnya. Bedanya, sekarang ada dua tag style di `<head>`. Di demo ini isinya berasal dari:

```text
bab05-css/components/Header.css , bab05-css/index.css
```

## Ringkasan

- CSS bisa diimpor ke file JSX; Vite menyuntikkannya ke `<head>`.
- Boleh memakai banyak file CSS, misalnya satu per komponen.
