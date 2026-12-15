# Gunakan `key` untuk Mereset Komponen

## Pengantar

Sejauh ini `key` kamu kenal sebagai syarat saat menampilkan **daftar** (Bab 3 dan 6). Tetapi `key` punya fungsi yang lebih luas: **identitas komponen**. React memakai `key` (bersama posisi di pohon) untuk memutuskan apakah dua tampilan itu *komponen yang sama* atau *komponen yang berbeda*.

- `key` **sama** → komponen yang sama → **state dipertahankan**.
- `key` **berubah** → komponen baru → instance lama **dibuang**, yang baru dibuat dari awal, **state direset**.

Ini memberi cara sederhana untuk mereset state komponen tanpa `useEffect` dan tanpa menulis kode reset manual.

## Masalahnya: state tidak mengikuti props

State awal (`useState(initialCount)`) **hanya dipakai sekali**, pada render pertama. Jika `initialCount` berubah kemudian, state **tidak ikut berubah**.

```jsx
function CounterWithState({ initialCount }) {
  const [count, setCount] = useState(initialCount);
  // ...
}

// Tanpa key
<CounterWithState initialCount={initial} />
```

## Solusi: `key`

```jsx
// Dengan key: berubah initial => komponen baru
<CounterWithState key={initial} initialCount={initial} />
```

## Pembahasan

- **`useState(initialCount)`.** Argumen ini hanya diperhatikan saat komponen **dibuat**. Setelah itu React mengabaikannya.
- **Tanpa `key`.** Saat `initial` berubah menjadi 10, React melihat komponen yang sama di posisi yang sama, jadi hanya memperbarui props. State `count` yang sudah ada (misalnya 8) **tetap**.
- **Dengan `key={initial}`.** Saat `initial` berubah, `key` berubah. React menganggapnya komponen berbeda: membuang yang lama (beserta state-nya) dan membuat yang baru dengan `useState(10)`.
- **Aplikasi akhir.** `<Counter key={chosenCount} initialCount={chosenCount} />` membuat penghitung dan riwayatnya otomatis kembali bersih tiap pengguna menekan *Set*.

## Output nyata

Skenario: klik `+1` tiga kali (count 5 → 8), lalu tekan *Ubah initialCount menjadi 10*.

Tanpa `key` (`/?demo=bab10-steps&step=key-tanpa`):

![Tanpa key: state masih 8](../../assets/img/bab10-key-tanpa.png)

```text
initialCount = 10 · state count = 8
```

Prop `initialCount` sudah 10, tetapi state tetap 8: **tidak sinkron**.

Dengan `key` (`/?demo=bab10-steps&step=key-dengan`):

![Dengan key: state di-reset menjadi 10](../../assets/img/bab10-key-dengan.png)

```text
initialCount = 10 · state count = 10
```

State ikut mulai dari 10 karena komponennya dibuat ulang.

```mermaid
flowchart LR
    A["key = 5<br/>count = 8"] -- "key berubah jadi 10" --> B[Instance lama dibuang]
    B --> C["Instance baru<br/>key = 10, count = 10"]
```

## Kapan memakai ini?

- Formulir atau panel yang harus **kosong kembali** ketika item yang dipilih berganti (misalnya form edit untuk pengguna berbeda: `<EditForm key={user.id} />`).
- Komponen yang state internalnya harus mengikuti nilai props tertentu.

Kekurangannya: seluruh subpohon dibuat ulang, jadi jangan dipakai untuk komponen yang sangat berat bila ada cara lain.

## Ringkasan

- `key` adalah identitas komponen, bukan hanya untuk daftar.
- Mengubah `key` membuat komponen baru dan mereset state-nya.
- Cara ringkas untuk menyinkronkan state dengan props tanpa efek tambahan.
