# Meneruskan Props ke Elemen Terbungkus

> **Sesuai video:** Section 4 · lecture 66 "Forwarding Props To Wrapped Elements"

## Pengantar

Cara untuk meneruskan semua props tambahan ke elemen yang dibungkus tanpa menulis satu per satu adalah pola **forwarded props** (atau *proxy props*). Pola ini sangat berguna ketika membuat komponen pembungkus seperti `Section`.

## Tiga titik di parameter: kumpulkan sisa props

Pada destructuring parameter, kamu bisa menambahkan **tiga titik diikuti identifier pilihanmu**, misalnya `props` (nama bebas). Sintaks bawaan JavaScript ini berarti: **kumpulkan semua prop lain yang diterima komponen dan gabungkan menjadi satu objek** bernama itu.

## Spread: teruskan ke elemen

Objek itu lalu disebar (**spread**) ke elemen bawaan:

```jsx
export default function Section({ title, children, ...props }) {
  return (
    <section {...props}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
```

**Pembahasan:** kedua tempat itu menulis `...`, tetapi fungsinya berbeda. Di parameter, `...props` **mengelompokkan** data ke dalam satu objek. Di JSX, `{...props}` **menyebarkan** data ke elemen lain. Keduanya berkaitan. Semua prop ekstra yang dipasang pada `Section` (misalnya `id`, `className`, dan lainnya) diteruskan ke `section` bawaan, sedangkan yang kita ambil manual (`title`, `children`) tidak ikut karena tidak masuk objek `props`.

Gaya kembali seperti semula, dan `Section` menjadi pembungkus yang sangat fleksibel.

**Output (DOM hasil render `/?demo=bab04-steps&step=props-forward`)**: sekarang `id` dan `class` sampai ke elemen `section`:

![Props diteruskan dengan ...props](../../assets/img/bab04-s-props-forward.png)

## Pola yang sama di `TabButton`

Pola ini juga bisa dipakai di `TabButton`. Sebelumnya kita mengambil prop `onSelect` secara manual lalu memasangnya sebagai `onClick` pada tombol. Kita bisa menghapusnya dan mengumpulkan sisa props:

```jsx
export default function TabButton({ children, isSelected, ...props }) {
  return (
    <li>
      <button className={isSelected ? 'active' : undefined} {...props}>
        {children}
      </button>
    </li>
  );
}
```

Syaratnya, di tempat `TabButton` dipakai kita tidak lagi memakai prop kustom `onSelect`, tetapi **`onClick`**, yaitu prop bawaan milik `button` yang menerima props yang diteruskan:

```jsx
<TabButton isSelected={selectedTopic === 'components'} onClick={() => handleSelect('components')}>
  Components
</TabButton>
```

Semua tombol berjalan seperti sebelumnya, kini dengan pola props yang diteruskan.

> **Catatan.** Di Bab 3, `TabButton` memakai `onSelect`; di bab ini instruktur menggantinya dengan `onClick` lewat pola forwarded props. Di demo `source/`, Bab 3 tetap memakai versi `onSelect`.

## Ringkasan

- `{ a, b, ...props }` di parameter mengumpulkan sisa props; `{...props}` di JSX menyebarkannya.
- Pola ini membuat komponen pembungkus fleksibel tanpa harus mendaftar semua atribut.
