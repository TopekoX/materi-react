# Bekerja dengan Beberapa "Slot" JSX

> **Sesuai video:** Section 4 · lecture 67 "Working with Multiple JSX Slots"

## Pengantar

`Section` adalah komponen pertama yang kita tambahkan untuk menunjukkan pola props yang diteruskan. Komponen kedua yang dibahas di sini adalah komponen **`Tabs`** yang mengelola seluruh area tab. Dari sini kita belajar cara memberi komponen **lebih dari satu "slot"** untuk konten JSX.

## Mengapa komponen `Tabs`?

Sistem tab kita adalah kombinasi **bar menu berisi tombol-tombol tab** dan **konten tab** di bawahnya. Di aplikasi yang lebih besar, bisa ada beberapa tempat yang memakai tab seperti ini, sehingga masuk akal punya komponen `Tabs` yang bisa dipakai ulang. Kita buat `components/Tabs.jsx` dengan komponen pembungkus yang menegakkan struktur HTML tertentu:

```jsx
export default function Tabs({ children }) {
  return (
    <>
      <menu>{/* tombol-tombol tab */}</menu>
      {children}
    </>
  );
}
```

`children` untuk konten yang tampil di bawah tombol. Komponen ini harus tetap "bodoh" (tidak tahu apa pun tentang kontennya), karena idenya dipakai untuk segala jenis tab dan konten di tempat berbeda. Maka konten dikelola di tempat `Tabs` dipakai (di `Examples`), sehingga `tabContent` ditaruh di antara tag `Tabs`.

## Masalah: tombol tab

Tombol tab tidak bisa dipindahkan begitu saja ke dalam `menu` di `Tabs`, karena kita menangani klik dan nilai `isSelected` di tempat yang punya state topik. Kalau dipindah, `Tabs` harus menerima props tambahan (topik terpilih, fungsi `onSelectTab`, dan sebagainya). Itu bukan hanya menambah kerumitan, tetapi juga membuat `Tabs` **kurang reusable**: ia tidak bisa dipakai di tempat yang tidak mengelola "topik".

Lebih baik tombol-tombol tetap berada di `Examples`, tetapi **dioper sebagai JSX** ke `Tabs`. Masalahnya, kita hanya punya satu prop `children`, dan ia sudah dipakai untuk konten. Kita butuh **slot** tambahan untuk JSX.

## Solusi: prop kustom berisi JSX

Tambahkan prop dengan nama bebas, misalnya `buttons`, lalu tampilkan di tempatnya:

```jsx
export default function Tabs({ children, buttons }) {
  return (
    <>
      <menu>{buttons}</menu>
      {children}
    </>
  );
}
```

Di `Examples.jsx`, prop itu diisi dengan **JSX**. Itu boleh karena **elemen JSX hanyalah nilai biasa** yang dapat dipakai seperti nilai lain. Karena aturan satu elemen akar tetap berlaku, tombol-tombol dibungkus `Fragment` (atau `div` bila perlu):

```jsx
<Section title="Examples" id="examples">
  <Tabs
    buttons={
      <>
        <TabButton isSelected={selectedTopic === 'components'} onClick={() => handleSelect('components')}>Components</TabButton>
        <TabButton isSelected={selectedTopic === 'jsx'} onClick={() => handleSelect('jsx')}>JSX</TabButton>
        <TabButton isSelected={selectedTopic === 'props'} onClick={() => handleSelect('props')}>Props</TabButton>
        <TabButton isSelected={selectedTopic === 'state'} onClick={() => handleSelect('state')}>State</TabButton>
      </>
    }
  >
    {tabContent}
  </Tabs>
</Section>
```

Kini `Tabs` punya **dua slot**: slot konten utama (lewat `children`) dan slot tombol (lewat `buttons`). Kamu bisa menambah prop dan slot sebanyak yang dibutuhkan. Elemen `menu` yang membungkus tombol sekarang ditegakkan di `Tabs`, dan `Examples` tidak lagi menulis `menu` di bawahnya. Aplikasi berjalan seperti sebelumnya.

Pola ini mungkin terlihat berlebihan untuk aplikasi sekecil ini, tetapi merupakan **pola penting**, dan kemampuan menetapkan beberapa slot di komponen adalah konsep krusial yang harus diketahui setiap developer React.

**Output (DOM hasil render, `/?demo=bab04-steps&step=slots`)**:

![Komponen Tabs dengan dua slot](../../assets/img/bab04-s-slots.png)

## Ringkasan

- `children` hanya satu; untuk slot tambahan gunakan prop kustom yang berisi JSX.
- JSX adalah nilai biasa; bungkus dengan satu elemen akar (mis. Fragment).
