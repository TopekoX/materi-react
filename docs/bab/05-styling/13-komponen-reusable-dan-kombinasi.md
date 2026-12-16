# Membuat Komponen Reusable & Kombinasi Komponen

> **Sesuai video:** Section 6 · lecture 118 "Creating Reusable Components & Component Combinations"

## Pengantar

`AuthInputs.jsx` kini berisi banyak komponen kecil. Mana yang dibiarkan, mana yang dipindahkan?

- `ControlContainer` hanya dipakai di sini: **biarkan** di file yang sama.
- `Button`, `Label`, `Input` mungkin dipakai di tempat lain: **pindahkan** ke file sendiri.

## `Button.jsx`

Cukup dipotong, diimpor `styled`-nya, lalu di-`export default` (lihat sub-bab sebelumnya).

## Menggabungkan label dan input

Karena label dan input hampir selalu dipakai berpasangan, keduanya digabung jadi satu komponen di `Input.jsx`. Dua styled component tidak diekspor; yang diekspor adalah fungsi komponen `CustomInput`:

```jsx
import styled from 'styled-components';

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ $invalid }) => ($invalid ? '#f87171' : '#d6d3d1')};
`;

const Input = styled.input`
  width: 100%;
  box-sizing: border-box;
  padding: 0.5rem 0.75rem;
  border: 1px solid ${({ $invalid }) => ($invalid ? '#f73f3f' : 'transparent')};
  border-radius: 4px;
  background-color: ${({ $invalid }) => ($invalid ? '#fed2d2' : '#d6d3d1')};
  color: ${({ $invalid }) => ($invalid ? '#ef4444' : '#374151')};
`;

export default function CustomInput({ label, invalid, ...props }) {
  return (
    <p>
      <Label $invalid={invalid}>{label}</Label>
      <Input $invalid={invalid} {...props} />
    </p>
  );
}
```

- `label` menjadi teks `<Label>`.
- `invalid` diteruskan sebagai `$invalid` ke label dan input.
- `...props` (rest) menampung sisanya, lalu disebar ke `<Input>` sehingga `type` dan `onChange` tetap sampai.

Di `AuthInputs.jsx` impornya boleh dinamai `Input`, karena *default export* bebas diberi nama:

```jsx
      <ControlContainer>
        <Input
          label="Email"
          invalid={emailNotValid}
          type="email"
          onChange={(event) => handleInputChange('email', event.target.value)}
        />
        <Input
          label="Password"
          invalid={passwordNotValid}
          type="password"
          onChange={(event) => handleInputChange('password', event.target.value)}
        />
      </ControlContainer>
```

Pola ini juga berlaku tanpa Styled Components. Pelajaran utamanya: cari peluang memisahkan komponen bergaya yang bisa dipakai ulang, atau kombinasi elemen yang sering muncul bersama.

## Styled Components: kelebihan dan kekurangan

| Kelebihan | Kekurangan |
|---|---|
| Cepat dan mudah dipasang | Harus tahu CSS |
| Tetap "berpikir ala React" (komponen yang bisa dikonfigurasi) | CSS dan React tidak terpisah tegas |
| Gaya otomatis ter-scope | Banyak komponen pembungkus kecil |

## Ringkasan

- Komponen yang hanya dipakai satu tempat boleh tetap di filenya.
- Kombinasi seperti label + input layak dijadikan satu komponen reusable.
