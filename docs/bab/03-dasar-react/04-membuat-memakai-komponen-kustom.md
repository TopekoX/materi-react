# Membuat & Memakai Komponen Kustom

> **Sesuai video:** Section 3 · lecture 38 "Creating & Using a First Custom Component"

## Pengantar

Aplikasi React tidak terbatas pada satu komponen `App`. Kamu akan membuat **puluhan sampai ratusan komponen sendiri**. Di sini kita membuat komponen kustom pertama: memindahkan markup header ke komponen `Header`, supaya `App` lebih ramping sekaligus belajar caranya.

## Langkah 1: buat fungsi komponen

Karena komponen hanyalah fungsi JavaScript, kita tambahkan fungsi baru di atas fungsi `App` (sementara masih di file `App.jsx`; nanti dipisah ke file lain). Namanya bebas **asal berawalan huruf kapital**: `Header`.

```jsx
function Header() {
  return (
    <header>
      <img src={reactImg} alt="Stylized atom" />
      <h1>React Essentials</h1>
      <p>Fundamental React concepts you will need for almost any app you are going to build!</p>
    </header>
  );
}
```

Langkah berikutnya: **mengembalikan** konten yang harus tampil. Markup header dipotong dari `App` dan ditempel di sini. Jika JSX yang dikembalikan **beberapa baris**, ia harus **dibungkus tanda kurung** agar JavaScript tahu semuanya satu kesatuan. Di VS Code, perintah *Format Document* menambahkannya otomatis (di CodeSandbox juga bisa lewat format atau saat menyimpan).

## Langkah 2: pakai komponen

Pada JavaScript biasa fungsi dipakai dengan memanggilnya. Itu **bukan** cara memakai komponen. **React sendiri yang menjalankan fungsi-fungsi itu** untuk mengetahui apa yang harus ditampilkan. Kita memakainya **seperti elemen HTML di dalam JSX**:

```jsx
function App() {
  return (
    <div>
      <Header />
      <main>
        <h2>Time to get started!</h2>
      </main>
    </div>
  );
}
```

**Pembahasan:**

- Tulis `Header` dengan **H kapital**, sama persis dengan nama fungsinya.
- Bisa memakai tag pembuka dan penutup, atau **tag self-closing** `<Header />`.
- Pada sintaks self-closing, **garis miring di akhir wajib ada**. Itu juga berlaku untuk elemen bawaan seperti `<img />`; menulis `<img ...>` tanpa garis miring menyebabkan error. Untuk komponenmu sendiri aturannya sama.

**Output** (sama dengan sebelumnya secara visual, tetapi sekarang dirender lewat komponen kustom pertama; tahap tanpa CSS komponen):

![Header dari komponen kustom](../../assets/img/bab03-s-header.png)

## Ringkasan

- Buat fungsi berawalan kapital, `return` JSX (dibungkus kurung bila multi-baris).
- Pakai sebagai elemen: `<Header />`; garis miring penutup wajib pada self-closing.
- Jangan memanggil komponen seperti fungsi biasa; React yang menjalankannya.
