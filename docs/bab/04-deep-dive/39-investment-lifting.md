# Lifting State Up (Investment Calculator)

> **Sesuai video:** Section 5 · lecture 102 "Lifting State Up"

## Pengantar

Setelah input dikumpulkan dan disimpan, kita pakai dengan fungsi `calculateInvestmentResults` dari `investment.js` untuk menghitung hasil tabel. Di mana fungsi ini dipakai?

## Di mana menghitung?

Kita bisa menghitung di `UserInput`: objek `userInput` bentuknya persis sama dengan yang diharapkan fungsi (empat properti yang sama). Tetapi apakah kita **membutuhkan** hasil di komponen itu? Kemungkinan besar tidak. Kita merencanakan komponen terpisah **`Results`** yang menampilkan tabel **di bawah** `UserInput`. Karena itu, input pengguna harus sampai ke **`App`**, lalu dioper ke `Results`, yang menghitung dan menampilkan hasil.

## Langkah-langkah

1. Buat `Results.jsx` dengan komponen `Results` yang menerima input sebagai props. Sementara hanya placeholder.
2. **Angkat state** dari `UserInput` ke `App`: potong `useState` dan `handleChange` dan taruh di `App` (impor `useState` di sana, hapus di `UserInput`).
3. Tambahkan dua prop ke `UserInput`:
   - **`onChange`** berisi penunjuk ke `handleChange` (tanpa tanda kurung);
   - **`userInput`** berisi objek state (untuk mengisi `value` input).

```jsx
// App.jsx
function App() {
  const [userInput, setUserInput] = useState({ /* ... */ });

  function handleChange(inputIdentifier, newValue) { /* ... */ }

  return (
    <>
      <Header />
      <UserInput userInput={userInput} onChange={handleChange} />
      <Results input={userInput} />
    </>
  );
}
```

```jsx
// UserInput.jsx
export default function UserInput({ onChange, userInput }) {
  return (
    <section id="user-input">
      {/* ... */}
      <input
        type="number"
        required
        value={userInput.initialInvestment}
        onChange={(event) => onChange('initialInvestment', event.target.value)}
      />
    </section>
  );
}
```

**Pembahasan:** di `UserInput`, `handleChange` yang tadi dipanggil kini adalah `onChange`, fungsi yang sama dengan yang diterima lewat prop. Nama prop bebas (`onChange` atau `onChangeInput`). `UserInput` juga menerima `userInput` agar nilai inputnya terisi. `Results` menerima prop `input` yang berisi state yang sama, sehingga **satu state dibagikan ke dua komponen** yang membutuhkannya.

Awalnya `Results` hanya `console.log(input)`. Bila kamu mengubah nilai, objek yang dicatat di konsol ikut diperbarui, misalnya investasi tahunan menjadi 1500. Jadi pengoperan input ke `Results` berhasil dan kita bisa menurunkan data hasil di sana.

## Ringkasan

- Angkat state ke `App` karena dua komponen (`UserInput` dan `Results`) membutuhkannya.
- Operkan fungsi pembaru lewat prop dan data lewat prop lain.
