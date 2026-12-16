# Komponen Fleksibel dengan Styled Components

> **Sesuai video:** Section 6 · lecture 115 "Creating Flexible Components with Styled Components"

## Pengantar

Sekarang label dan input juga dijadikan styled component. Kamu boleh mencampur teknik (header tetap CSS biasa/Modules), walau biasanya satu aplikasi memilih satu pendekatan.

## `Label` dan `Input`

Gaya dari `index.css` disalin ke komponen baru. Nama diawali huruf besar karena berisi komponen React:

```jsx
const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #d6d3d1;
`;

```

```jsx
const Input = styled.input`
  width: 100%;
  box-sizing: border-box;
  padding: 0.5rem 0.75rem;
  border: 1px solid transparent;
  border-radius: 4px;
  background-color: #d6d3d1;
  color: #374151;
`;
```

Pemakaiannya tinggal mengganti `<label>` dan `<input>`, **tanpa mengubah props**:

```jsx
        <p>
          <Label className={`label ${emailNotValid ? 'invalid' : ''}`}>Email</Label>
          <Input
            type="email"
            className={emailNotValid ? 'invalid' : undefined}
            onChange={(event) => handleInputChange('email', event.target.value)}
          />
        </p>
```

## Props diteruskan otomatis

Poin pentingnya: komponen buatan `styled.` tidak hanya meneruskan `children`, tetapi **semua props** ke elemen bawaannya. `type`, `onChange`, dan `className` tetap bekerja.

Karena `className` diteruskan, gaya bersyarat lama masih jalan. Ini **bukan** fitur khusus Styled Components, melainkan class CSS `invalid` dari `index.css`. DOM hasil nyata (perhatikan class buatan paket digabung dengan class milik kita):

```html
<label class="sc-gKzZqJ gQyPwC label invalid">Email</label><input class="sc-iCoImS ETXIN invalid" type="email">
```

**Output** (`/?demo=bab05-styled&step=flexible`, setelah *Sign In*):

![Label dan input bergaya kembali dan memerah](../../assets/img/bab05-styled-flexible.png)

## Ringkasan

- `styled.label` dan `styled.input` menghasilkan komponen yang meneruskan semua props.
- `className` yang diberikan digabung dengan class buatan paket.
