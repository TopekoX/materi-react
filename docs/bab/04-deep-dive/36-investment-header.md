# Menambah Komponen Header

> **Sesuai video:** Section 5 · lecture 99 "Adding a Header Component"

## Pengantar

Mari kita bahas solusi instruktur. Kita mulai dari yang paling sederhana: komponen **`Header`** untuk menampilkan logo dan judul.

## Struktur

Di folder `src`, buat folder **`components`**, lalu `Header.jsx` yang mengekspor fungsi komponen `Header`. Idenya dipakai di `App` untuk menampilkan logo dan judul. (Alternatifnya, kode header bisa ditaruh langsung di `index.html` seperti di proyek Tic-Tac-Toe karena tidak dinamis, tetapi di sini dipilih pendekatan komponen.)

```jsx
import logo from '../assets/investment-calculator-logo.png';

export default function Header() {
  return (
    <header id="header">
      <img src={logo} alt="Logo showing a money bag" />
      <h1>Investment Calculator</h1>
    </header>
  );
}
```

**Pembahasan:**

- `header` bawaan berisi sebuah gambar dan `h1` "Investment Calculator".
- Gambar diimpor sebagai **nilai dinamis** untuk atribut `src` (Bab 3). Path ke gambar **naik satu tingkat** karena kita berada di folder `components`, sedangkan `assets` ada di folder `src`. (Di video, sempat ada kesalahan ketik nama file: gambar berakhiran `-logo`.)
- Teks alt: "logo showing a money bag" karena itulah isi logo.
- Prop **`id="header"`** ditambahkan karena `index.css` memiliki aturan yang mencari elemen ber-ID `header` (dan `img` di dalamnya), sehingga tampilan menjadi lebih baik.

## Dipakai di `App`

```jsx
import Header from './components/Header.jsx';

function App() {
  return (
    <>
      <Header />
    </>
  );
}
```

Komponen `Header` huruf kapital menggantikan `h1` sementara. `App` adalah komponen akar yang dirender oleh bagian ReactDOM React ke elemen dengan ID `root`. Jangan lupa menambahkan `.jsx` di akhir path impor.

> Di demo `source/`, `Header` hanya berisi judul (tanpa gambar logo) karena berkas logo dari kursus tidak dimiliki.

## Ringkasan

- Satu komponen per tanggung jawab; di sini `Header`.
- Impor gambar dengan path relatif dan pasang `id` agar CSS berlaku.
