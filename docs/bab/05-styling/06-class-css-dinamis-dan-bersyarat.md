# Class CSS Dinamis dan Bersyarat

Untuk gaya yang rumit, lebih rapi menaruh aturannya di CSS lalu hanya **mengganti nama class** dari kode React sesuai kondisi.


Untuk gaya yang rumit, lebih bersih menaruh aturan di CSS lalu **mengganti nama class** dari JSX.

```jsx
<label className={`label ${emailNotValid ? 'invalid' : ''}`}>Email</label>
<input
  type="email"
  className={emailNotValid ? 'invalid' : undefined}
  onChange={(e) => handleInputChange('email', e.target.value)}
/>
```

```css
.label { display: block; margin-bottom: 0.25rem; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: #c1b9a4; }
input { width: 100%; padding: 0.5rem 0.75rem; border: 1px solid transparent; border-radius: 4px; background: #d1d5db; color: #111827; }
.label.invalid { color: #f87171; }
input.invalid { background: #fed2d2; border-color: #ef4444; color: #ef4444; }
```

**Pembahasan:**

- `className` adalah padanan atribut `class` di JSX.
- Template literal `` `label ${...}` `` menggabungkan class tetap (`label`) dengan class bersyarat (`invalid` atau string kosong).
- Untuk elemen yang tidak butuh class tambahan, ternary dengan `undefined` lebih bersih: React tidak menuliskan atribut `class` sama sekali.
- Selector `.label.invalid` (dua class tanpa spasi) berarti elemen yang memiliki *kedua* class.

**Output DOM sebelum dan sesudah *Sign In*** (hasil nyata dari browser):

```html
<!-- sebelum -->
<label class="label ">Email</label><input type="email">

<!-- sesudah -->
<label class="label invalid">Email</label><input type="email" class="invalid">
```

**Output tampilan:**

Tampilan awal CSS biasa (sebelum tombol *Sign In* ditekan):

![Form CSS biasa, tampilan awal](../../assets/img/bab05-css-awal.png)

Setelah *Sign In* ditekan dengan input kosong, label dan input menjadi merah:

![Form CSS biasa dengan class invalid](../../assets/img/bab05-css-invalid.png)
