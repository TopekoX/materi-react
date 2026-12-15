# CSS Styling & Styling Dinamis

> **Sesuai video:** Section 3 · lecture 56 "CSS Styling & Dynamic Styling"

## Pengantar

Kita bisa memilih tab, tetapi tidak ada **penanda visual** tab mana yang terpilih (hanya terlihat dari konten). Alangkah baik bila tab yang dipilih **disorot**. Ini adalah contoh **styling dinamis**.

## `className`, bukan `class`

Menambah kelas CSS ke elemen bisa dilakukan lewat prop **`className`**. Ini mungkin aneh, karena di HTML biasa atributnya `class`. Itu **khusus JSX**; kebanyakan atribut (seperti `id`) sama dengan HTML, tetapi untuk kelas kamu **harus** memakai `className`.

Kelas `active` sudah disiapkan di `index.css`. Jika dipasang tetap pada tombol, **semua tombol tampak aktif**; itu bukan yang kita mau, tetapi membuktikan stylingnya bekerja.

## Styling dinamis dengan prop `isSelected`

Tambahkan prop baru di `TabButton`: **`isSelected`** (nama bebas, tetapi harus menggambarkan isinya). Ia diharapkan berisi **boolean**: `true` bila tombol terpilih, `false` bila tidak. Kelas ditetapkan dinamis lewat kurung kurawal dan ternary:

```jsx
export default function TabButton({ children, isSelected, onSelect }) {
  return (
    <li>
      <button className={isSelected ? 'active' : undefined} onClick={onSelect}>
        {children}
      </button>
    </li>
  );
}
```

Sebagaimana konten bisa ditampilkan bersyarat, **atribut juga bisa ditetapkan bersyarat**. Jika `isSelected` benar, `className` = `'active'`. Jika tidak, boleh string kosong atau `undefined` (keduanya valid), sehingga tombol tidak punya kelas.

## Mengirim `isSelected` dari `App`

Nilainya diturunkan dari state `selectedTopic`. Saat state berubah, `App` dieksekusi ulang dan semua `TabButton` dievaluasi ulang:

```jsx
<menu>
  <TabButton isSelected={selectedTopic === 'components'} onSelect={() => handleSelect('components')}>
    Components
  </TabButton>
  <TabButton isSelected={selectedTopic === 'jsx'} onSelect={() => handleSelect('jsx')}>
    JSX
  </TabButton>
  <TabButton isSelected={selectedTopic === 'props'} onSelect={() => handleSelect('props')}>
    Props
  </TabButton>
  <TabButton isSelected={selectedTopic === 'state'} onSelect={() => handleSelect('state')}>
    State
  </TabButton>
</menu>
```

`selectedTopic === 'components'` menghasilkan `true` bila state sama dengan pengenal itu, dan `false` jika tidak; hasilnya dikirim ke prop `isSelected`. Tiap tombol dibandingkan dengan pengenalnya sendiri.

**Output:** saat dimuat, tidak ada tombol yang terpilih.

![Awal: tidak ada tab terpilih](../../assets/img/bab03-s-style-awal.png)

Setelah klik "Props", tombol itu disorot:

![Tab Props disorot](../../assets/img/bab03-s-style-props.png)

## Ringkasan

- Di JSX gunakan `className`, bukan `class`.
- Atribut juga bisa dinamis: `className={kondisi ? 'active' : undefined}`.
- Boolean `isSelected` diturunkan dari state dan dikirim sebagai prop.
