# Inline Style

> **Sesuai video:** Section 6 · lecture 110 "Styling React Apps with Inline Styles"

## Pengantar

**Inline style** berarti gaya ditulis langsung pada elemen di JSX, bukan di file CSS. Ini salah satu cara mendapat scoping: gaya hanya berlaku pada elemen tempat ia ditulis.

## Prop `style` menerima objek

Di HTML, atribut `style` berisi string. Di React **tidak boleh**:

```jsx
<p style="color: red">
```

Kalau dicoba, muncul error berikut (dijalankan sungguhan dengan `react-dom` proyek ini):

```text
The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.
```

Yang benar adalah memberi **objek** sebagai nilai dinamis:

```jsx
import './Header.css';

export default function Header() {
  return (
    <header style={{ alignItems: 'stretch' }}>
      <img src="/bab05-logo.svg" alt="A canvas" />
      <h1>ReactArt</h1>
      <p style={{ color: 'red', textAlign: 'left' }}>
        A community of artists and art-lovers.
      </p>
    </header>
  );
}
```

- `{{ ... }}` **bukan** sintaks khusus. Kurawal luar adalah sintaks nilai dinamis JSX, kurawal dalam adalah objek JavaScript biasa.
- `text-align` bukan nama properti yang sah di objek JavaScript, jadi tulis `'text-align'` dengan tanda kutip atau, lebih umum dan disarankan, camelCase: `textAlign`.

**Output** (`/?demo=bab05-inline`): paragraf menjadi merah dan rata kiri.

![Paragraf header merah dan rata kiri karena inline style](../../assets/img/bab05-inline-paragraf.png)

!!! note "Catatan demo"
    `header` memakai flexbox dengan `align-items: center`, sehingga `textAlign: 'left'` sendirian tidak terlihat efeknya (instruktur juga menunjukkan hal ini). Di demo, saya menambahkan `style={{ alignItems: 'stretch' }}` pada `header` agar rata kirinya terlihat; akibatnya gambar dan judul ikut ke kiri. Setelah contoh ini, instruktur memuat ulang dan kembali ke gaya lama.

## Kelebihan dan kekurangan

| Kelebihan | Kekurangan |
|---|---|
| Mudah ditambahkan | Tetap harus tahu CSS |
| Hanya memengaruhi elemen itu | Tiap elemen harus diberi gaya sendiri (salin-tempel, ubah di banyak tempat) |
| Gaya bersyarat jadi sederhana | CSS dan JSX tidak terpisah |

## Ringkasan

- Prop `style` menerima objek dengan nama properti camelCase.
- Gaya inline ter-scope ke satu elemen, tetapi mudah menimbulkan duplikasi.
