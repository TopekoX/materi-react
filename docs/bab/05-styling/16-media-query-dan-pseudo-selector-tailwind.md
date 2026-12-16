# Tailwind: Media Query & Pseudo Selector

> **Sesuai video:** Section 6 · lecture 122 "Tailwind: Media Queries & Pseudo Selectors"

## Pengantar

Gaya berbeda untuk ukuran layar berbeda dan gaya saat disorot dilakukan dengan **awalan** pada class.

## Awalan ukuran layar

`md:` berarti class hanya berlaku bila layar minimal berukuran *medium*. Tanpa awalan berlaku selalu:

```jsx
export default function Header() {
  return (
    <header className="flex flex-col items-center mt-8 mb-8 md:mb-16">
      <img src="/bab05-logo.svg" alt="A canvas" className="object-contain mb-8 w-44 h-44" />
      <h1 className="text-xl md:text-4xl font-semibold tracking-widest text-center uppercase text-amber-800 font-title">
        ReactArt
      </h1>
      <p className="text-stone-500">A community of artists and art-lovers.</p>
    </header>
  );
}
```

- `mb-8 md:mb-16`: margin bawah 2rem, menjadi 4rem di layar sedang ke atas.
- `text-xl md:text-4xl`: judul `xl` di layar kecil, `4xl` di layar lebih lebar.

**Output layar lebar:**

![Judul besar pada layar lebar](../../assets/img/bab05-tailwind.png)

**Output jendela sempit** (judul dan jarak bawah mengecil):

![Judul lebih kecil pada jendela sempit](../../assets/img/bab05-tailwind-sempit.png)

## Awalan keadaan: `hover:`

`Button.jsx` diganti dari styled component menjadi komponen biasa yang memakai `children` dan meneruskan sisa props:

```jsx
export default function Button({ children, ...props }) {
  return (
    <button
      className="px-4 py-2 font-semibold uppercase rounded text-stone-900 bg-amber-400 hover:bg-amber-500"
      {...props}
    >
      {children}
    </button>
  );
}
```

`hover:bg-amber-500` hanya berlaku saat tombol disorot. Awalan `focus:` bekerja serupa.

## Ringkasan

- `md:class` untuk ukuran layar, `hover:class` atau `focus:class` untuk keadaan elemen.
