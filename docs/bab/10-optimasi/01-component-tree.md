# React Membangun Component Tree

> **Sesuai video:** Section 13 · lecture 207 (React Builds A Component Tree / How React Works Behind The Scenes).

## Pengantar

**Merender komponen** artinya React **menjalankan fungsi komponen** itu untuk mendapatkan JSX yang harus ditampilkan. Memahami urutan eksekusinya adalah dasar semua teknik optimasi di bab ini.

## Berawal dari `main.jsx`

```jsx
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
```

`main.jsx` adalah berkas pertama yang dijalankan saat halaman dimuat. Hanya `<App />` yang disebut di sini, jadi React mulai dari fungsi `App`.

## Komponen `App`

```jsx
function App() {
  log('<App /> rendered');

  const [enteredNumber, setEnteredNumber] = useState(0);
  const [chosenCount, setChosenCount] = useState(0);

  function handleChange(event) {
    setEnteredNumber(+event.target.value);
  }

  function handleSetClick() {
    setChosenCount(enteredNumber);
    setEnteredNumber(0);
  }

  return (
    <>
      <Header />
      <main>
        <section id="configure-counter">
          <h2>Set Counter</h2>
          <input type="number" onChange={handleChange} value={enteredNumber} />
          <button onClick={handleSetClick}>Set</button>
        </section>
        <Counter initialCount={chosenCount} />
      </main>
    </>
  );
}
```

Kode dijalankan dari atas ke bawah:

1. Dua state didaftarkan: `enteredNumber` (isi input) dan `chosenCount` (angka yang sudah dikonfirmasi).
2. `handleChange` dan `handleSetClick` **dibuat**, tetapi belum dijalankan.
3. JSX dievaluasi. Elemen bawaan (`main`, `section`, `h2`, huruf kecil) langsung dipakai. Saat bertemu komponen buatan sendiri (`Header`, `Counter`, huruf besar), React menjalankan fungsinya juga.

## Fungsi `log()`

```js
export function log(message, level = 0, type = 'component') {
  let styling = 'padding: 0.15rem; background: #04406b; color: #fcfabd';

  if (type === 'other') {
    styling = 'padding: 0.15rem; background: #210957; color: #ede6b2';
  }

  const indent = '- '.repeat(level);

  console.log('%c' + indent + message, styling);
}
```

`level` menentukan banyaknya tanda `- ` di depan pesan, sehingga kedalaman komponen di pohon terlihat. `type = 'other'` memberi warna lain untuk log yang bukan komponen. `%c` adalah cara konsol browser memberi gaya CSS pada teks.

## Komponen `Counter`

```jsx
export default function Counter({ initialCount }) {
  log('<Counter /> rendered', 1);
  const initialCountIsPrime = isPrime(initialCount);

  const [counter, setCounter] = useState(initialCount);

  function handleDecrement() {
    setCounter((prevCounter) => prevCounter - 1);
  }

  function handleIncrement() {
    setCounter((prevCounter) => prevCounter + 1);
  }

  return (
    <section className="counter">
      <p className="counter-info">
        The initial counter value was <strong>{initialCount}</strong>. It{' '}
        <strong>is {initialCountIsPrime ? 'a' : 'not a'}</strong> prime number.
      </p>
      <p>
        <IconButton icon={MinusIcon} onClick={handleDecrement}>Decrement</IconButton>
        <CounterOutput value={counter} />
        <IconButton icon={PlusIcon} onClick={handleIncrement}>Increment</IconButton>
      </p>
    </section>
  );
}
```

`isPrime()` memeriksa apakah angka awal bilangan prima (kodenya ada di [Kode Lengkap](12-kode-lengkap.md)). `IconButton` menerima **komponen** ikon lewat prop `icon`, lalu merendernya di dalam tombol.

## Pohon komponen

```mermaid
flowchart TD
    App --> Header
    App --> Counter
    Counter --> IB1[IconButton] --> MinusIcon
    Counter --> CounterOutput
    Counter --> IB2[IconButton] --> PlusIcon
```

Cabang berhenti ketika sebuah komponen tidak lagi memakai komponen buatan sendiri.

## Output

Saat halaman dimuat (`/?demo=bab10&step=start`):

```text
<App /> rendered
- <Header /> rendered
- <Counter /> rendered
- - Calculating if is prime number
- - <IconButton /> rendered
- - - <MinusIcon /> rendered
- - <CounterOutput /> rendered
- - <IconButton /> rendered
- - - <PlusIcon /> rendered
```

![Log saat aplikasi pertama dimuat](../../assets/img/bab10-awal.png)

Urutan log sama persis dengan pohon di atas.

## Ringkasan

- Merender = menjalankan fungsi komponen.
- React mulai dari `App`, lalu turun ke setiap komponen buatan sendiri yang ditemui di JSX.
- Hasilnya adalah **component tree**.
