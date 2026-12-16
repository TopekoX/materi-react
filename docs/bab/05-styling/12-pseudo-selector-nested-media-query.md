# Styled Components: Pseudo Selector, Nested Rules & Media Query

> **Sesuai video:** Section 6 · lecture 117 "Styled Components: Pseudo Selectors, Nested Rules & Media Queries"

## Pengantar

Aturan bersarang, media query, dan `:hover` juga bisa ditulis di Styled Components, dengan simbol **`&`** yang mewakili komponen itu sendiri.

## Nested rules dan media query pada header

`<header>` diganti `StyledHeader` (dinamai begitu agar tidak bentrok dengan fungsi `Header`). Impor file CSS dan class lama dihapus, lalu semua aturan header dipindahkan ke template literal:

```jsx
import styled from 'styled-components';

const StyledHeader = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 2rem;
  margin-bottom: 2rem;

  & img {
    object-fit: contain;
    margin-bottom: 2rem;
    width: 11rem;
    height: 11rem;
  }

  & h1 {
    margin: 0;
    font-family: Georgia, serif;
    font-size: 1.5rem;
    letter-spacing: 0.4em;
    text-transform: uppercase;
    color: #d97706;
  }

  & p {
    text-align: center;
    color: #a39191;
    margin: 0.5rem 0;
  }

  @media (min-width: 768px) {
    & {
      margin-bottom: 4rem;
    }

    & h1 {
      font-size: 2.25rem;
    }
  }
`;

export default function Header() {
  return (
    <StyledHeader>
      <img src="/bab05-logo.svg" alt="A canvas" />
      <h1>ReactArt</h1>
      <p>A community of artists and art-lovers.</p>
    </StyledHeader>
  );
}
```

- `& img` (dengan **spasi**) menyasar `img` **di dalam** header; begitu juga `& h1` dan `& p`.
- Di dalam `@media`, `&` berarti header itu sendiri: `margin-bottom` 2rem di layar kecil menjadi 4rem di layar lebar.
- CSS-nya tetap standar. Kamu tidak perlu menjadikan setiap elemen styled component; cukup pembungkus induknya.

**Output** (`/?demo=bab05-styled`):

![Header bergaya dari Styled Components](../../assets/img/bab05-styled.png)

## Pseudo selector pada tombol

```jsx
import styled from 'styled-components';

const Button = styled.button`
  padding: 0.5rem 1rem;
  border: 0;
  border-radius: 4px;
  background-color: #f0b322;
  color: #1c1917;
  font-weight: 600;
  text-transform: uppercase;
  cursor: pointer;

  &:hover {
    background-color: #f59e0b;
  }
`;

export default Button;
```

`&:hover` ditulis **tanpa spasi**: artinya tombol itu sendiri saat disorot. Dengan spasi (`& :hover`), yang disasar adalah elemen anak yang disorot. Hanya tombol *Sign In* yang dimigrasikan; tombol teks dibiarkan sebagai latihan.

(Di demo, `Button` sudah berada di filenya sendiri, seperti langkah di sub-bab berikutnya.)

## Ringkasan

- `& anak` untuk elemen di dalamnya, `&:hover` untuk komponen itu sendiri.
- Media query ditulis biasa di dalam template literal.
