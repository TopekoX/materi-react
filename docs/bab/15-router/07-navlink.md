# Menandai Link Aktif dengan NavLink

> **Sesuai video:** Section 22 · lecture 351 (Working with Navigation Links (NavLink)).

## Pengantar

Navigasi sudah ada, tetapi tidak ada umpan balik saat kursor di atas tautan, dan kita tidak bisa melihat tautan mana yang sedang aktif. Menyorot tautan aktif adalah perilaku yang umum, dan di React Router mudah dilakukan.

## Gaya untuk hover dan kelas `active`

Di `MainNavigation.module.css` ditambah gaya untuk elemen `a`. Instruktur menargetkan `a` (bukan `Link`) karena `Link` merender elemen anchor biasa:

```css
.header a:hover,
.header a.active {
  color: var(--color-primary-800);
  text-decoration: underline;
}
```

Aturan ini hanya hover; kelas `active` belum pernah dipasang. (Garis bawah ditambahkan agar mudah terlihat di rekaman.)

## `NavLink` dan `className` berupa fungsi

`NavLink` dipakai seperti `Link`, tetapi prop `className`-nya **fungsi**, bukan string:

```jsx
import { NavLink } from 'react-router-dom';
import classes from './MainNavigation.module.css';

<NavLink
  to='/'
  className={({ isActive }) => (isActive ? classes.active : undefined)}
  end
>
  Home
</NavLink>

<NavLink
  to='/products'
  className={({ isActive }) => (isActive ? classes.active : undefined)}
>
  Products
</NavLink>
```

Penjelasan:

- Fungsi `className` menerima objek dari React Router; dari situ diambil **`isActive`** (boolean): `true` bila link mengarah ke route yang sedang aktif. Fungsi mengembalikan kelas `active` bila aktif, atau `undefined` (tanpa kelas) bila tidak.
- **Masalah pada Home.** Awalnya Home tetap aktif di halaman Products. Sebabnya, secara default `NavLink` menganggap aktif bila path route aktif **diawali** path link; hal ini berguna untuk route anak bersarang, tetapi semua path diawali `/`.
- Solusinya prop **`end`**: link hanya aktif bila path aktif **berakhir** di path itu. Dengan `end` pada Home, ia aktif hanya di `/`, bukan di `/products`. Link Products tidak butuh `end` karena tidak ada route lain yang diawali `/products` (saat ini).
- Untuk inline style, `style` juga bisa berupa fungsi dengan `isActive` yang sama.

### Output nyata

Di `/products`, hanya tautan Products yang bergaris bawah dan berwarna aktif:

![NavLink aktif](../../assets/img/bab15-navlink.png)

> Demo: `/bab15/s07/products` (tahap resmi *using NavLinks*).

## Ringkasan

- `NavLink` = `Link` + informasi aktif; `className` dan `style` boleh berupa fungsi `({ isActive }) => ...`.
- Tambahkan `end` pada link ke `/` agar tidak selalu aktif.
