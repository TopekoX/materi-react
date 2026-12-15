# JSX & Komponen React

> **Sesuai video:** Section 3 · lecture 37 "JSX & React Components [Core Concept]"

## Pengantar

Dengan proyek berjalan, mari lihat isinya. Kita telusuri bagaimana konten di layar bisa muncul padahal file HTML-nya hampir kosong, lalu bertemu dua konsep: **JSX** dan **komponen**.

## Menelusuri file proyek

- **`index.html`**: hampir kosong. Hanya markup dasar, **tidak berisi** gambar atau judul yang terlihat di layar. Itu karena **React yang menggambar (render) konten itu**. Di file ini ada satu tag yang memuat file JavaScript: **`index.jsx`**.
- **`src/index.jsx`**: berisi kode JavaScript, tetapi tidak ada yang tampak berhubungan dengan gambar atau judul. Selain hal lain (dibahas nanti), file ini **mengimpor sesuatu dari `App.jsx`**.
- **`src/App.jsx`**: di sinilah markup konten berada. Isinya tampak aneh: seperti **kode HTML di dalam fungsi JavaScript**.

## Apa itu JSX?

Ekstensi `.jsx` dipakai karena file itu berisi **sintaks JavaScript non-standar**, yaitu **JSX (JavaScript Syntax Extension)**. JSX memungkinkan kita **mendeskripsikan dan membuat elemen HTML dengan menulis markup HTML di dalam file JavaScript**. Karena React soal mendeskripsikan UI, fitur ini sangat berguna dan dipakai di hampir semua proyek React (juga banyak proyek non-React).

Namun **browser tidak mendukung JSX**. Kode di `index.jsx` dan `App.jsx` tidak akan jalan di browser. Karena itu development server mengubahnya di balik layar menjadi kode yang berjalan di browser, sebelum sampai ke browser. Kamu tetap menikmati cara menulis UI yang nyaman (ingat alasan build process di Bab 2).

## Apa itu komponen di kode?

Isi `App.jsx` adalah sebuah **komponen React**. Di React, **komponen hanyalah sebuah fungsi JavaScript**. Agar dikenali dan dipakai React sebagai komponen, fungsi itu harus mengikuti **dua aturan**:

1. **Nama fungsi diawali huruf kapital.**
2. **Fungsi harus mengembalikan nilai yang bisa dirender**, biasanya markup yang akan dirender, yaitu kode JSX.

```jsx
function App() {
  return (
    <div>
      <h2>Time to get started!</h2>
    </div>
  );
}

export default App;
```

**Pembahasan:** `App` diawali huruf kapital (aturan 1) dan `return` mengembalikan JSX (aturan 2). `export default` membuatnya bisa diimpor `index.jsx`. Hanya itu syaratnya: buat fungsi biasa, beri nama berhuruf kapital, kembalikan JSX.

**Output:**

![Hasil komponen App](../../assets/img/bab03-s-jsx.png)

## Ringkasan

- `index.html` kosong; React yang merender konten; `index.jsx` adalah titik masuk; `App.jsx` berisi komponen.
- JSX = HTML di dalam JavaScript; tidak didukung browser sehingga diubah oleh build process.
- Komponen = fungsi dengan nama berawalan huruf kapital yang mengembalikan nilai yang bisa dirender.
