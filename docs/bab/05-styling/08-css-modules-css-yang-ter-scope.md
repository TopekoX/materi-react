# CSS Modules: CSS yang Ter-scope

> **Sesuai video:** Section 6 · lecture 113 "Scoping CSS Rules with CSS Modules"

## Pengantar

CSS biasa punya satu kekurangan besar: tidak ter-scope. Akibatnya kamu harus selalu berhati-hati memilih selector. **CSS Modules** memungkinkan menulis CSS biasa yang class-nya hanya berlaku di komponen yang mengimpornya. Ini bukan fitur bawaan browser atau JavaScript, melainkan **diterapkan oleh proses build** (di sini Vite), yang mengubah nama class menjadi unik per file.

## Langkahnya

**1. Ganti selector elemen menjadi class** (`header p` menjadi `.paragraph`), dan beri nama file berakhiran `.module.css`:

```css
header h1 { margin: 0; font-family: Georgia, serif; font-size: 1.5rem; letter-spacing: 0.4em; text-transform: uppercase; color: #d97706; }
.paragraph { text-align: center; color: #a39191; margin: 0.5rem 0; }
```

**2. Impor sebagai objek**, lalu akses class-nya sebagai properti:

```jsx
import classes from './Header.module.css';

export default function Header() {
  return (
    <header>
      <img src="/bab05-logo.svg" alt="A canvas" />
      <h1>ReactArt</h1>
      <p className={classes.paragraph}>A community of artists and art-lovers.</p>
    </header>
  );
}
```

- `classes` (boleh juga dinamai `styles`) adalah objek yang dibuat proses build; kuncinya nama class di file CSS.
- Nama properti harus sama dengan nama class: class `.para` diakses dengan `classes.para`.

**3. Buktikan scoping-nya.** Tambahkan di `AuthInputs` sebuah paragraf dengan class berbentuk teks biasa:

```jsx
<p className="paragraph">Some text</p>
```

**Output DOM** (hasil nyata; akhiran acaknya bisa berbeda di komputermu):

```html
<p class="_paragraph_1y3tl_4">A community of artists and art-lovers.</p>
<p class="paragraph">Some text</p>
```

![Paragraf Some text tidak terkena gaya paragraf header](../../assets/img/bab05-module.png)

Aturan di `<head>` hanya menyasar nama unik `._paragraph_1y3tl_4`, sehingga `class="paragraph"` di komponen lain tidak terpengaruh.

Class dari CSS Modules tetap bisa dipakai bersyarat atau disisipkan ke template literal, karena nilainya string biasa:

```jsx
<p className={kondisi ? classes.paragraph : undefined}>
```

!!! note "Yang hanya di-scope adalah class"
    Selector elemen seperti `header h1` di file module tetap global. Hanya **class** yang diubah namanya.

## Kelebihan dan kekurangan

| Kelebihan | Kekurangan |
|---|---|
| CSS terpisah dari JSX | Tetap harus tahu CSS |
| CSS biasa, bisa ditulis orang lain | Bisa jadi banyak file CSS kecil |
| Class ter-scope ke komponen | |

## Ringkasan

- Beri nama `*.module.css`, impor sebagai objek, pakai `classes.namaClass`.
- Proses build membuat nama class unik.
