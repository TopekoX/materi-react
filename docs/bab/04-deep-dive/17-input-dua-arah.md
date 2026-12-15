# User Input & Two-Way Binding

> **Sesuai video:** Section 4 · lecture 79 "User Input & Two-Way-Binding"

## Pengantar

Kita sudah bisa mulai dan berhenti mengedit, tetapi **mengedit** namanya sendiri belum bisa. Setelah mengetik di input, tidak ada perubahan, dan nilai tidak tersimpan. Penyebabnya prop **`value`** pada input: ia menetapkan nilai yang ditampilkan, dan itu **menimpa** setiap perubahan yang kita coba lakukan.

## Jalan pintas: `defaultValue`

Cara menghindarinya: prop khusus **`defaultValue`**, yang hanya menetapkan **nilai awal**, tidak memaksakan nilai setelahnya. Input bisa diedit, tetapi saat Save diklik, perubahan tidak tersimpan dan nama kembali "Player 1". Instruktur kembali ke `value`, karena kita ingin pendekatan lain: **mendapatkan perubahan** dari pengguna dan menyimpannya di komponen agar bisa menampilkan nama yang diperbarui.

## State kedua

Kita butuh **bagian state kedua**. Dan itu bisa: `useState` boleh dipanggil **lebih dari sekali** dalam komponen yang sama bila ada data berbeda yang dikelola. Nilai awalnya adalah nama dari props, yang diganti namanya menjadi `initialName` (karena hanya nilai awal):

```jsx
export default function Player({ initialName, symbol }) {
  const [playerName, setPlayerName] = useState(initialName);
  const [isEditing, setIsEditing] = useState(false);
  /* ... */
}
```

Gunakan `playerName` sebagai nilai dinamis untuk nama dan juga untuk `value` input. Karena nama variabel bentrok, variabel JSX diganti namanya menjadi `editablePlayerName`. Di `App`, prop `name` diganti `initialName` di kedua pemakaian.

## Mendengarkan event `change`

```jsx
function handleChange(event) {
  setPlayerName(event.target.value);
}

editablePlayerName = (
  <input type="text" required value={playerName} onChange={handleChange} />
);
```

- **`onChange`** mendengarkan event `change` resmi yang dipancarkan input, **untuk setiap ketukan tombol**, tempel nilai, dan sebagainya.
- React memanggil `handleChange` dan **otomatis memberi objek event** sebagai argumen (nama parameter bebas): objek yang menjelaskan event.
- `event.target` merujuk ke **elemen yang memancarkan event** (input), dan `event.target.value` berisi nilai yang ingin dimasukkan pengguna (sebelum ditimpa lagi oleh prop `value`).
- Kita menyimpannya di state `playerName`. Karena `playerName` kembali dimasukkan ke prop `value`, nilai yang diketik tercermin di input.

Hasilnya: nilai awal tetap tampil, bisa diganti (misalnya menjadi "MAX"), dan setelah Save nama baru tampil, untuk kedua pemain secara terpisah.

## Two-way binding

Teknik ini, mendengarkan perubahan input lalu memasukkan nilai yang diperbarui kembali ke input, disebut **two-way binding**: kita **mengambil** nilai dari input dan **memberi** nilai kembali ke input. Bila kamu mendengar orang membicarakan two-way binding, itulah maksudnya.

## Output

Mengetik nama baru di input (`/?demo=bab04-game&stage=bound`):

![Mengetik di input](../../assets/img/bab04-g-ketik.png)

Setelah Save, nama baru tampil:

![Nama tersimpan](../../assets/img/bab04-g-simpan.png)

## Ringkasan

- `value` saja mengunci input; tambahkan `onChange` untuk menangkap nilai.
- `event.target.value` = nilai yang diketik; simpan di state lalu kirim kembali ke `value` (two-way binding).
- `useState` boleh dipanggil beberapa kali.
