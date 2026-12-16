# Mengenal Styled Components

> **Sesuai video:** Section 6 · lecture 114 "Introducing Styled Components (Third-party Package)"

## Pengantar

**Styled Components** adalah paket pihak ketiga dengan pendekatan yang sama sekali berbeda: gaya tidak ditulis di file CSS dan tidak juga sebagai inline style, melainkan **di dalam komponen khusus** yang dibuat dengan bantuan paket ini.

## Instalasi

```bash
npm install styled-components
```

Di komputer lokal, restart development server sesudahnya. Di CodeSandbox, tambahkan lewat bagian *dependencies*.

## Membuat komponen bergaya

Di `AuthInputs.jsx`, impor `styled`, lalu ganti `<div className="controls">` dengan komponen baru:

```jsx
import styled from 'styled-components';
```

```jsx
const ControlContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;
```

```jsx
      <ControlContainer>
        <p>
          <label>Email</label>
          <input
            type="email"
            onChange={(event) => handleInputChange('email', event.target.value)}
          />
        </p>
        <p>
          <label>Password</label>
          <input
            type="password"
            onChange={(event) => handleInputChange('password', event.target.value)}
          />
        </p>
      </ControlContainer>
```

- `styled` adalah objek yang propertinya sesuai elemen HTML: `styled.div`, `styled.h1`, `styled.p`, dan seterusnya.
- Sepasang **backtick** setelah `styled.div` adalah *tagged template*, fitur JavaScript biasa (bukan milik React atau paket ini). Singkatnya, fungsi yang menerima template literal sebagai masukan. (Instruktur melampirkan artikel MDN tentangnya.)
- Isinya CSS standar, boleh banyak baris, tanpa camelCase.
- Hasilnya komponen React yang merender `<div>` bergaya, dan meneruskan `children` sehingga bisa membungkus konten.

## Cara kerjanya

Di balik layar, paket ini membuat nama class unik, menaruh aturannya di `<head>`, lalu memasang class itu pada elemen. Contoh DOM hasil nyata:

```html
<div class="sc-jSFhCs wbohK"><p><label>Email</label><input type="email"></p> ...
```

**Output** (`/?demo=bab05-styled&step=intro`):

![Container sudah bergaya, tetapi label kehilangan gaya](../../assets/img/bab05-styled-intro.png)

Container tetap rapi, tetapi sebagian gaya hilang: label kembali polos, karena class `label` dilepas pada tahap ini. Itu dibereskan di sub-bab berikutnya.

!!! note "Perbedaan demo"
    Di demo, input masih bergaya karena `index.css` memakai selector `input`.

## Ringkasan

- `styled.elemen` diikuti template literal CSS menghasilkan komponen.
- Gayanya otomatis mendapat class unik.
