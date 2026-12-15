# Nilai Default untuk Props

> **Sesuai video:** Section 4 · lecture 69 "Setting Default Prop Values"

## Pengantar

Konsep terakhir terkait komponen dan props sebelum pindah ke proyek berikutnya adalah **nilai default props**.

Prop `buttonsContainer` dibuat agar `Tabs` sangat reusable dan dapat dikonfigurasi. Tetapi kemungkinan besar dalam sebagian besar kasus kita ingin memakai elemen `menu` sebagai pembungkus. Alangkah baik bila `Tabs` bisa dipakai **tanpa mengisi prop itu**, dan `menu` dipakai sebagai default.

## Default lewat destructuring

Saat men-destructure props, tambahkan tanda sama dengan setelah nama prop, lalu nilai defaultnya:

```jsx
export default function Tabs({ children, buttons, ButtonsContainer = 'menu' }) {
  return (
    <>
      <ButtonsContainer>{buttons}</ButtonsContainer>
      {children}
    </>
  );
}
```

Ini fitur standar JavaScript (sama seperti nilai default parameter di Bab 2). Bila kamu memakai komponen kustom sebagai default, misalnya `Section`, fungsi itu harus diimpor ke file tersebut. Di sini defaultnya string `'menu'` karena itu elemen bawaan.

Sekarang `Tabs` bisa dipakai tanpa prop `ButtonsContainer`:

```jsx
<Tabs buttons={...}>
  {tabContent}
</Tabs>
```

Nilai default `menu` tetap dipakai sebagai identifier komponen. Aplikasi berjalan seperti sebelumnya, dan `Tabs` lebih mudah dipakai. Bila prop diisi, nilai default **ditimpa** oleh nilai yang kamu berikan.

**Output (DOM hasil render, `/?demo=bab04-steps&step=default`)** tanpa mengisi `ButtonsContainer`, tetap berupa `menu`:

![Nilai default menu](../../assets/img/bab04-s-default.png)

## Ringkasan

- `{ prop = nilaiDefault }` memberi default pada props.
- Default dipakai bila prop tidak diberikan; kalau diberikan, default ditimpa.
