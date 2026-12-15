# Memecah CSS ke Beberapa File

Seiring aplikasi membesar, satu file CSS raksasa jadi sulit dikelola. Sub-bab ini menunjukkan cara membagi CSS per komponen agar rapi dan mudah dicari.


Satu file `index.css` yang membesar sulit dirawat. Pisahkan CSS per komponen dan impor di komponennya.

```text
src/
├─ components/
│  ├─ Header.jsx
│  └─ Header.css
└─ index.css
```

```jsx
// Header.jsx
import './Header.css';

export default function Header() {
  return <header>...</header>;
}
```

**Pembahasan:**

- `import './Header.css'` tanpa nama variabel: kita hanya butuh efek sampingnya. Tool build (Vite) menyisipkan isi CSS itu ke halaman.
- Kelebihan memisah: CSS berada dekat komponen yang memakainya sehingga mudah ditemukan, dan CSS ikut dimuat hanya jika komponennya dipakai.
- **Tetapi** memecah file tidak membuat CSS menjadi lokal. Lihat sub-bab berikutnya.
