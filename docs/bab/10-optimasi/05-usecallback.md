# `useCallback()`

> **Sesuai video:** Section 13 · lecture 211 (Understanding the useCallback() Hook).

## Pengantar

`useCallback` adalah hook yang menyimpan **sebuah fungsi** agar tidak dibuat ulang pada tiap render. Ia sudah muncul di Bab 9 untuk dependensi `useEffect`. Di sini ia dibutuhkan agar `memo` bekerja.

## `memo` pada `IconButton`

Klik **Increment** membuat tombol dan ikon ikut dijalankan, padahal tampilannya tidak berubah. Maka `IconButton` dibungkus `memo`. Ikon di dalamnya otomatis ikut terlindungi.

```jsx
const IconButton = memo(function IconButton({ children, icon, ...props }) {
  log('<IconButton /> rendered', 2);

  const Icon = icon;
  return (
    <button {...props} className="button">
      <Icon className="button-icon" />
      <span className="button-text">{children}</span>
    </button>
  );
});

export default IconButton;
```

## Ternyata tidak mempan

Klik **Increment** (`step=memo-button`):

```text
- <Counter /> rendered
- - Calculating if is prime number
- - <IconButton /> rendered
- - - <MinusIcon /> rendered
- - <CounterOutput /> rendered
- - <IconButton /> rendered
- - - <PlusIcon /> rendered
```

![memo saja tidak cukup](../../assets/img/bab10-memo-button.png)

Periksa propsnya:

| Prop | Berubah? |
|---|---|
| `children` | Tidak, hanya teks. |
| `icon` | Tidak, menunjuk komponen yang sama. |
| `onClick` | **Ya.** `handleIncrement` dibuat di dalam `Counter`, jadi tiap eksekusi menghasilkan **objek fungsi baru** walaupun kodenya sama. |

## Perbaikannya

```jsx
const handleDecrement = useCallback(function handleDecrement() {
  setCounter((prevCounter) => prevCounter - 1);
}, []);

const handleIncrement = useCallback(function handleIncrement() {
  setCounter((prevCounter) => prevCounter + 1);
}, []);
```

- Argumen pertama: fungsi yang disimpan.
- Argumen kedua: array dependensi, berisi props, state, atau context yang dipakai di dalamnya. Bila salah satunya berubah, fungsi dibuat baru supaya nilainya tidak basi.
- Array kosong di sini sah karena yang dipakai hanya `setCounter`. React menjamin fungsi pengubah state tidak pernah berganti.

## Output

Klik **Increment** (`step=usecallback`):

```text
- <Counter /> rendered
- - Calculating if is prime number
- - <CounterOutput /> rendered
```

![Tombol dan ikon tidak dijalankan lagi](../../assets/img/bab10-usecallback.png)

Tersisa `CounterOutput`, yang memang harus berubah.

## Ringkasan

- Fungsi di dalam komponen adalah objek baru pada setiap render.
- `memo` pada anak yang menerima fungsi perlu dipasangkan dengan `useCallback`.
