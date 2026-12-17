# Kenapa `key` Penting saat Mengelola State

> **Sesuai video:** Section 13 · lecture 214 (Why Keys Matter When Managing State!) dan 215 (More Reasons For Why Keys Matter).

## Pengantar

State terikat pada **satu instance komponen**: dua `<Counter />` punya state masing-masing. Itu yang membuat komponen bisa dipakai ulang. Tetapi ceritanya belum lengkap: React melacak state berdasarkan **jenis komponen dan posisinya** di pohon. Untuk daftar yang isinya bergeser, posisi saja menyesatkan, dan di sinilah `key` dipakai.

## State tiap instance terpisah

```jsx
<Counter initialCount={chosenCount} />
<Counter initialCount={0} />
```

Menekan tombol di satu penghitung tidak memengaruhi yang lain.

## Proyek diubah: menyimpan riwayat

`Counter` tidak lagi menyimpan satu angka, melainkan **daftar perubahan** (`+1` atau `-1`). Nilai sekarang dihitung dengan `reduce`, dan daftarnya ditampilkan `CounterHistory`. Perubahan baru ditaruh di **paling atas** (awal array).

```jsx
function HistoryItem({ count }) {
  log('<HistoryItem /> rendered', 3);

  const [selected, setSelected] = useState(false);

  function handleClick() {
    setSelected((prevSelected) => !prevSelected);
  }

  return (
    <li onClick={handleClick} className={selected ? 'selected' : undefined}>
      {count}
    </li>
  );
}

export default function CounterHistory({ history }) {
  log('<CounterHistory /> rendered', 2);

  return (
    <ol>
      {history.map((count, index) => (
        <HistoryItem key={index} count={count} />
      ))}
    </ol>
  );
}
```

Tiap `HistoryItem` punya state sendiri, `selected`, yang menyorot item saat diklik. `key`-nya memakai `index`.

## Masalah: sorotan melompat

Klik **Increment** lalu klik item `1` supaya tersorot (`step=history-index`):

![Item 1 dipilih](../../assets/img/bab10-index-pilih.png)

Sekarang klik **Decrement**:

![Sorotan pindah ke item -1](../../assets/img/bab10-index-lompat.png)

Yang tersorot kini `-1`, item yang salah. `index` item teratas selalu `0`, apa pun isinya. Saat `-1` masuk di atas, React menganggap komponen ber-`key` `0` masih yang lama, jadi state `selected` tetap di posisi itu dan hanya angkanya yang diganti.

## Solusi: id yang melekat pada data

Setiap perubahan disimpan sebagai objek yang punya `value` dan `id`:

```jsx
const [counterChanges, setCounterChanges] = useState([
  { value: initialCount, id: Math.random() * 1000 },
]);

const currentCounter = counterChanges.reduce(
  (prevCounter, counterChange) => prevCounter + counterChange.value,
  0
);

const handleIncrement = useCallback(function handleIncrement() {
  setCounterChanges((prevCounterChanges) => [
    { value: 1, id: Math.random() * 1000 },
    ...prevCounterChanges,
  ]);
}, []);
```

`handleDecrement` sama, dengan `value: -1`. Di `CounterHistory`, `key` memakai id itu:

```jsx
{history.map((count) => (
  <HistoryItem key={count.id} count={count.value} />
))}
```

!!! note
    Id acak hanya cukup untuk demo, sebab secara teori angkanya bisa kembar. Data dari database biasanya sudah punya id unik.

Ulangi langkah yang sama (`step=history-id`):

![Sorotan tetap pada item 1](../../assets/img/bab10-id-tetap.png)

## Alasan kedua: DOM diperbarui lebih hemat

Bandingkan panel perubahan DOM saat **Decrement**. Dengan `index`:

```text
teks diubah : <span.counter-output> "0"
teks diubah : <li.selected> "-1"
teks diubah : <li> "1"
node dibuat : <li> "0"
```

Semua item disentuh. Dengan `id`:

```text
teks diubah : <span.counter-output> "0"
node dibuat : <li> "-1"
```

Hanya satu `li` baru disisipkan di depan. Lewat `key`, React tahu item lain sudah ada di snapshot sebelumnya, sehingga elemen DOM-nya dipakai ulang.

## Ringkasan

- State dilacak berdasarkan jenis dan posisi komponen.
- `index` sebagai `key` membuat state menempel pada posisi, bukan data.
- `key` yang melekat pada data menjaga state dan menghemat perubahan DOM.
