# Mengatur Tipe Komponen secara Dinamis

> **Sesuai video:** Section 4 · lecture 68 "Setting Component Types Dynamically"

## Pengantar

Masih di komponen `Tabs`, ada konsep dan pola lain yang berkaitan dengan elemen `menu` yang membungkus tombol. Agar `Tabs` lebih fleksibel, kita mungkin ingin **memilih elemen pembungkus** yang berbeda di tempat berbeda (tidak terjadi di app ini, tetapi bisa di aplikasi besar).

Salah satu cara: hapus `menu` dan tulis pembungkus yang diinginkan di tempat prop `buttons` diisi. Tetapi lebih elegan mempertahankan pembungkus di `Tabs` (memastikan pemisahan tombol dan konten selalu ditegakkan) sambil **membiarkan developer memilih** elemennya.

## Prop berisi identifier tipe komponen

Kita terima prop baru, misalnya `buttonsContainer` (nama bebas), yang berisi **identifier komponen**, bukan komponennya (dengan tanda kurung sudut), tetapi hanya pengenalnya:

```jsx
<Tabs buttonsContainer="menu" buttons={...}>
```

Ada **perbedaan penting** antara elemen bawaan dan komponen kustom:

- **Elemen bawaan** (`menu`, `ul`, `div`): dioper sebagai **string**, `buttonsContainer="menu"`. Kalau ditulis `{menu}` dengan kurung kurawal, JavaScript akan mencari variabel bernama `menu` (yang tidak ada).
- **Komponen kustom** (mis. `Section`): dioper sebagai **nilai dinamis** dengan kurung kurawal dan nama fungsinya, `buttonsContainer={Section}`. Bukan dipanggil dan bukan ditulis dengan kurung sudut.

## Memakainya di `Tabs`

Menulis `<buttonsContainer>` **tidak akan bekerja**, karena huruf kecil di awal membuat React mencari elemen bawaan bernama `buttonsContainer` (yang tidak ada). Kita ingin React memakai **nilai** di dalam prop sebagai tipe elemen. Solusinya: pindahkan ke **konstanta yang diawali huruf kapital**, sehingga bisa dipakai sebagai komponen:

```jsx
export default function Tabs({ children, buttons, buttonsContainer }) {
  const ButtonsContainer = buttonsContainer;

  return (
    <>
      <ButtonsContainer>{buttons}</ButtonsContainer>
      {children}
    </>
  );
}
```

React melihat nilai di `ButtonsContainer`: jika berupa **string**, ia mencari elemen bawaan dengan nama itu; jika berupa **komponen kustom** seperti `Section`, ia merender komponen itu (memanggil fungsinya).

Hasilnya: dengan `buttonsContainer="menu"` aplikasi berjalan seperti semula dan inspeksi memperlihatkan elemen `menu`. Jika diganti `"div"`, tombol dibungkus `div` dan gaya rusak (karena aturan CSS memakai `menu`).

**Pintasan:** alih-alih memetakan ulang ke konstanta, kamu bisa langsung menerima prop berawalan huruf besar, `ButtonsContainer`, asalkan prop itu juga ditulis berawalan huruf besar saat dipakai (`<Tabs ButtonsContainer="menu" ...>`). Hasilnya sama.

**Output (DOM hasil render, `/?demo=bab04-steps&step=dyntype`)** dengan `ButtonsContainer="ul"`:

![Tipe pembungkus dinamis](../../assets/img/bab04-s-dyntype.png)

## Dua hal yang harus diingat

1. Prop itu harus bisa dipakai sebagai komponen di komponen penerima: **awali dengan huruf kapital**, atau petakan ke konstanta/variabel berawalan kapital.
2. Elemen bawaan dioper sebagai **string**; komponen kustom dioper sebagai **nama fungsinya** (tanpa dipanggil, tanpa kurung sudut).

Ini pola penting walau awalnya membingungkan: menerima identifier komponen sebagai nilai prop, lalu memakainya untuk merender elemen berbeda secara dinamis.

## Ringkasan

- Pembungkus bisa dipilih lewat prop; string untuk elemen bawaan, nama fungsi untuk komponen kustom.
- Awali nama variabel pemakainya dengan huruf kapital agar dikenali sebagai komponen.
