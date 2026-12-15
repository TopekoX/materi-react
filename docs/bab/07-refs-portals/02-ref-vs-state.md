# Ref vs State

## Pengantar

Ref dan state sama-sama "ingatan" komponen: keduanya bertahan saat komponen dirender ulang, tidak seperti variabel biasa. Lalu apa bedanya, dan kenapa kita perlu keduanya?

Perbedaannya hanya satu, tetapi penting: **mengubah state memicu render ulang, mengubah ref tidak.** Kalau nilai itu harus tampil di layar, pakai state. Kalau hanya perlu diingat di balik layar, ref lebih ringan.

Sub-bab ini membandingkan dua versi komponen `Player` yang menghasilkan tampilan serupa, lalu mengukur dampaknya.

## Dua versi, satu tujuan

**Versi ref** (dari sub-bab sebelumnya): nilai dibaca sekali saat tombol ditekan.

```jsx
const playerName = useRef();
// ...
<input ref={playerName} type="text" />
<button onClick={() => setEntered(playerName.current.value)}>Set Name</button>
```

**Versi state**: nilai disalin ke state di setiap ketukan.

```jsx
const [enteredPlayerName, setEnteredPlayerName] = useState('');
const [submitted, setSubmitted] = useState(false);

function handleChange(event) {
  setSubmitted(false);
  setEnteredPlayerName(event.target.value);
}

// ...
<input type="text" onChange={handleChange} value={enteredPlayerName} />
<button onClick={() => setSubmitted(true)}>Set Name</button>
```

## Pembahasan

**`useState('')` + `value={enteredPlayerName}`**
Input menjadi *controlled*: isinya ditentukan penuh oleh state. Konsekuensinya, setiap huruf yang diketik harus melewati `onChange` → `setState` → render ulang.

**`setSubmitted(false)` di `handleChange`**
Kita butuh state kedua `submitted` supaya judul baru berubah setelah tombol ditekan, bukan sambil mengetik. Di versi ref hal ini gratis, karena judul hanya berubah ketika `setEntered...` dipanggil.

**Tombol `Set Name` di versi state**
Hanya mengubah `submitted` menjadi `true`. Nama sudah ada di state, jadi tidak perlu membaca apa pun dari DOM.

## Menghitung render sebenarnya

Di demo, setiap fungsi komponen menambah penghitung saat dipanggil. Skenario: ketik "Budi" (4 huruf). Hasil nyata:

| Versi | Aksi | Fungsi komponen dipanggil |
|---|---|---|
| Ref | ketik "Budi", klik *Set Name* | **2 kali** (1 awal + 1 setelah klik) |
| State | ketik "Budi" (4 ketukan) | **5 kali** (1 awal + 4 ketukan) |

Tampilan versi state setelah mengetik (`/?demo=bab07-player&mode=state`); judul masih *unknown entity* karena tombol belum ditekan, tetapi komponen sudah dirender 5 kali:

![Versi state: 5 render setelah 4 ketukan](../../assets/img/bab07-state-ketik.png)

Teks output nyata dari panel demo:

```text
Versi state · fungsi komponen dipanggil: 5 kali
```

> Angka ini diukur pada mode tanpa StrictMode. Di mode pengembangan dengan StrictMode (Bab 6), tiap render dihitung dua kali.

## Kapan memilih yang mana?

```mermaid
flowchart TD
    A[Ada nilai yang perlu diingat] --> B{Perubahannya harus<br/>mengubah tampilan?}
    B -- Ya --> C[Gunakan STATE]
    B -- Tidak --> D{Perlu menyentuh<br/>elemen DOM?}
    D -- Ya --> E[Gunakan REF ke elemen]
    D -- Tidak --> F[Gunakan REF untuk nilai biasa<br/>mis. ID timer]
```

| | State | Ref |
|---|---|---|
| Bertahan antar render | Ya | Ya |
| Ubah → render ulang | **Ya** | **Tidak** |
| Cara mengubah | fungsi setter | `ref.current = ...` |
| Boleh dibaca saat render | Ya | Hindari (nilainya bisa usang) |

## Ringkasan

- State untuk data yang tampil di UI; ref untuk data di balik layar atau akses elemen.
- Versi ref lebih hemat render tetapi tidak bisa menampilkan perubahan sendiri.
- Jangan membaca atau menulis `ref.current` di badan komponen saat render; lakukan di event handler atau efek.
