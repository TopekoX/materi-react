# Class CSS Dinamis dan Bersyarat

> **Sesuai video:** Section 6 · lecture 112 "Dynamic & Conditional Styling with CSS Files & CSS Classes"

## Pengantar

Hampir semua aplikasi React punya bagian yang gayanya berubah-ubah. Agar CSS tetap di file CSS, aturannya ditulis di sana, lalu React hanya **menambahkan class secara bersyarat**.

## Class bersyarat pada input

```jsx
<input
  type="email"
  className={emailNotValid ? 'invalid' : undefined}
/>
```

Pakai ternary dengan `undefined`. Jalan pintas `&&` memang "jalan", tetapi saat kondisinya `false`, nilai `className` menjadi `false`, yaitu boolean, yang tidak sah. Di demo (`/?demo=bab05-css&step=and`), console menampilkan peringatan ini (nilai `%s` sudah saya isikan):

```text
Received `false` for a non-boolean attribute `className`.

If you want to write it to the DOM, pass a string instead: className="false" or className={value.toString()}.

If you used to conditionally omit it with className={condition && value}, pass className={condition ? value : undefined} instead.
```

## Menggabungkan class tetap dan bersyarat

Label selalu punya class `label`, dan kadang juga `invalid`. Gunakan **template literal** (string dengan backtick) yang bisa disisipi nilai lewat `${}`:

```jsx
<label className={`label ${emailNotValid ? 'invalid' : ''}`}>Email</label>
```

Hasilnya selalu mengandung kata `label`, diikuti spasi lalu `invalid` atau tidak ada apa-apa. Aturan CSS-nya di `index.css`:

```css
.label.invalid { color: #f87171; }
input.invalid { color: #ef4444; border-color: #f73f3f; background: #fed2d2; }
```

Hal yang sama diterapkan pada password.

**Output DOM** setelah *Sign In* dengan input kosong:

```html
<p><label class="label invalid">Email</label><input type="email" class="invalid"></p>
<p><label class="label invalid">Password</label><input type="password" class="invalid"></p>
```

![Label dan input memerah lewat class CSS](../../assets/img/bab05-css-invalid.png)

!!! note "Latihan"
    Setelah lecture ini ada *Coding Exercise 18: Dynamic Styling with CSS Classes* (tanpa transkrip).

## Ringkasan

- Class bersyarat: `kondisi ? 'invalid' : undefined`, bukan `&&`.
- Gabungkan class tetap dan bersyarat dengan template literal.
