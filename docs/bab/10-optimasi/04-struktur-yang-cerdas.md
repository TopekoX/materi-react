# Struktur yang Cerdas

> **Sesuai video:** Section 13 · lecture 210 (Avoiding Component Function Executions with Clever Structuring).

## Pengantar

Ada cara yang sering **lebih ampuh** daripada `memo`: menyusun komponen supaya state yang sering berubah berada di komponen kecil tersendiri. Perubahan state hanya merambat ke bawah, jadi komponen lain tidak tersentuh.

## Memindahkan input ke `ConfigureCounter`

```jsx
export default function ConfigureCounter({ onSet }) {
  log('<ConfigureCounter />', 1);

  const [enteredNumber, setEnteredNumber] = useState(0);

  function handleChange(event) {
    setEnteredNumber(+event.target.value);
  }

  function handleSetClick() {
    onSet(enteredNumber);
    setEnteredNumber(0);
  }

  return (
    <section id="configure-counter">
      <h2>Set Counter</h2>
      <input type="number" onChange={handleChange} value={enteredNumber} />
      <button onClick={handleSetClick}>Set</button>
    </section>
  );
}
```

`section` berisi input dipotong dari `App` beserta state `enteredNumber`. Saat angka dikonfirmasi, nilainya perlu sampai ke `App`, maka komponen ini menerima prop `onSet` (pola *lifting state up*).

```jsx
function App() {
  log('<App /> rendered');

  const [chosenCount, setChosenCount] = useState(0);

  function handleSetCount(newCount) {
    setChosenCount(newCount);
  }

  return (
    <>
      <Header />
      <main>
        <ConfigureCounter onSet={handleSetCount} />
        <Counter initialCount={chosenCount} />
      </main>
    </>
  );
}
```

`App` sekarang hanya menyimpan `chosenCount`, karena itulah yang dibutuhkan `Counter`.

## Output

Ketik `1` (`step=structure`):

```text
- <ConfigureCounter />
```

![Hanya ConfigureCounter yang dijalankan](../../assets/img/bab10-struktur.png)

`App`, `Header`, dan `Counter` tidak dijalankan.

## Apakah `memo` pada `Counter` masih perlu?

`App` sekarang dirender hanya saat `chosenCount` berubah, dan pada saat itu `initialCount` hampir selalu berbeda. Kecuali kamu menekan **Set** dengan angka yang sama, `memo` tidak mencegah apa pun tetapi tetap memeriksa. Instruktur membiarkannya **sebagai contoh**, dengan catatan bahwa ia boleh dihapus.

## Ringkasan

- Letakkan state sedekat mungkin dengan komponen yang memakainya.
- Komposisi yang baik bisa membuat `memo` tidak diperlukan.
