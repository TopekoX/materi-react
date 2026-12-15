# Inline Style

Inline style berarti menulis gaya langsung pada elemen. Cara ini terbatas pada elemen itu saja sehingga tidak ada risiko bentrok, cocok untuk gaya kecil atau yang berubah-ubah.


Inline style ditulis lewat prop `style` dan **hanya berlaku pada elemen itu**.

```jsx
<p>
  <label style={{ color: emailNotValid ? '#f87171' : '#c1b9a4' }}>Email</label>
  <input
    type="email"
    style={{ backgroundColor: emailNotValid ? '#fed2d2' : '#d1d5db' }}
    onChange={(e) => setEnteredEmail(e.target.value)}
  />
</p>
```

**Pembahasan:**

- `style` menerima **objek JavaScript**, bukan string CSS. Karena itu ada dua pasang kurung kurawal: yang luar berarti "ekspresi JSX", yang dalam adalah literal objek.
- Nama properti ditulis **camelCase**: `backgroundColor` (bukan `background-color`). Nilainya string (`'#fed2d2'`) atau angka untuk piksel.
- Kelebihan: cepat dipakai dan benar-benar terbatas pada elemen tersebut.
- Kekurangan: harus mengatur gaya **elemen demi elemen**, tidak mendukung pseudo-class (`:hover`) atau media query, dan mencampur gaya ke dalam JSX.

**Tampilan di project** (`source/src/demos/bab05-inline`, buka `/?demo=bab05-inline`). Tampilan awal form yang gayanya diatur lewat prop `style`:

![Form dengan inline style](../../assets/img/bab05-inline-awal.png)
