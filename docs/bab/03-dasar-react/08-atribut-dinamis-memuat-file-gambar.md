# Atribut Dinamis & Memuat File Gambar

> **Sesuai video:** Section 3 · lecture 42 "Setting HTML Attributes Dynamically & Loading Image Files"

## Pengantar

Sintaks kurung kurawal yang sama juga dipakai untuk **mengisi atribut HTML secara dinamis**. Contoh paling berguna: memuat gambar dengan cara yang **lebih baik**.

## Cara lama: path langsung (kurang baik)

Sebelumnya `src` menunjuk langsung ke gambar di folder `src/assets`:

```jsx
<img src="src/assets/react-core-concepts.png" alt="Stylized atom" />
```

Ini berfungsi (gambar tampil), tetapi **bukan cara terbaik**. Saat proyek disiapkan untuk **deployment**, seluruh kode diubah, dioptimalkan, dan digabung (bundle). File gambar yang dimuat seperti ini bisa **diabaikan proses bundling**, sehingga bisa **hilang** saat deployment. Dengan cara impor kamu juga bisa memanfaatkan langkah optimasi tambahan.

## Cara yang benar: `import` gambar

```jsx
import reactImg from './assets/react-core-concepts.png';

<img src={reactImg} alt="Stylized atom" />
```

**Pembahasan:**

- `reactImg` hanya nama bebas. Path relatif dari file `App.jsx` ke berkas gambar: masuk folder `assets`, lalu berkas gambar.
- Ini tampak aneh karena **mengimpor file gambar ke file JavaScript tidak bisa pada JavaScript biasa**. Di proyek ini berhasil berkat **build process yang sama** yang membuat JSX bekerja. Ia memproses `import` seperti ini, dan juga `import './index.css'` di `index.jsx` (mengimpor CSS pun biasanya tidak bisa), lalu memastikan berkas yang diimpor **ikut masuk** ke halaman dan paket deployment.
- `reactImg` adalah variabel yang berisi **path ke gambar**, dan itulah yang kita pakai sebagai nilai atribut `src` lewat **kurung kurawal tunggal**.
- **Jangan beri tanda kutip** di sekitar kurung kurawal. Nilai dinamis langsung mengikuti tanda sama dengan, tanpa kutip.

Hasilnya tetap sama di layar, tetapi gambar dimuat dengan cara yang lebih optimal.

> **Catatan project ini.** Gambar demo di `source/` berupa SVG (`react-core-concepts.svg`) supaya ringan; polanya identik dengan PNG di video.

![Gambar dimuat lewat import](../../assets/img/bab03-s-dynamic.png)

## Ringkasan

- Impor gambar dengan `import nama from './path'`, lalu `src={nama}` tanpa kutip.
- Build process memastikan gambar ikut dalam paket deployment dan memberi peluang optimasi.
