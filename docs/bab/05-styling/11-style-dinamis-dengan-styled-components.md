# Styling Dinamis & Bersyarat dengan Styled Components

> **Sesuai video:** Section 6 · lecture 116 "Dynamic & Conditional Styling with Styled Components"

## Pengantar

Gaya bersyarat tadi masih mengandalkan class CSS. Dengan Styled Components, caranya adalah **mengirim prop** ke komponen bergaya dan menghitung nilai CSS dari prop itu.

## Prop `invalid` dan fungsi di dalam CSS

Di dalam template literal, sisipkan sebuah **fungsi**. Paket akan menjalankannya dan memberikan objek props sebagai argumen:

```jsx
const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ invalid }) => (invalid ? '#f87171' : '#d6d3d1')};
`;

```

```jsx
        <p>
          <Label invalid={emailNotValid}>Email</Label>
          <Input
            type="email"
            invalid={emailNotValid}
            onChange={(event) => handleInputChange('email', event.target.value)}
          />
        </p>
```

- `({ invalid }) => ...` memakai destructuring dari objek props (bisa juga `props.invalid`).
- Hasil fungsi dipakai sebagai nilai `color`.

Instruktur memberi jeda agar kamu mencoba sendiri untuk input. Gaya yang bersyarat ada tiga: warna teks, warna garis tepi, dan warna latar.

## Masalah: bentrok dengan prop bawaan

`invalid` diteruskan juga ke elemen DOM. Karena nilainya `false`, muncul peringatan (`/?demo=bab05-styled&step=builtin`, teks console nyata, `%s` sudah diisi):

```text
styled-components: it looks like an unknown prop "invalid" is being sent through to the DOM, which will likely trigger a React console error. [...] consider using transient props (`$` prefix for automatic filtering.)

Received `false` for a non-boolean attribute `invalid`.
```

(Versi paket di proyek ini 6.x menambahkan peringatan pertama; teksnya bisa berbeda dari yang tampil di video.)

## Solusi: awalan `$`

Kesepakatan umumnya: prop yang hanya dipakai untuk styling diawali `$`. Itu nama prop yang sah di JavaScript dan tidak bentrok dengan prop bawaan:

```jsx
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
```

```jsx
      <ControlContainer>
        <p>
          <Label $invalid={emailNotValid}>Email</Label>
          <Input
            type="email"
            $invalid={emailNotValid}
            onChange={(event) => handleInputChange('email', event.target.value)}
          />
        </p>
        <p>
          <Label $invalid={passwordNotValid}>Password</Label>
          <Input
            type="password"
            $invalid={passwordNotValid}
            onChange={(event) => handleInputChange('password', event.target.value)}
          />
        </p>
      </ControlContainer>
```

**Output** (`/?demo=bab05-styled&step=dynamic`, setelah *Sign In*):

![Gaya invalid berasal dari prop $invalid](../../assets/img/bab05-styled-dynamic.png)

Tampilannya sama, peringatannya hilang, dan class `invalid` tidak lagi dibutuhkan.

## Ringkasan

- Sisipkan fungsi `(props) => nilai` di template literal untuk gaya dinamis.
- Awali prop khusus styling dengan `$`.
