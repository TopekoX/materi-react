# Apa itu Side Effect?

## Pengantar

Tugas utama sebuah komponen React adalah **menghasilkan JSX** dari props dan state. Fungsi komponen seharusnya seperti rumus matematika: masukan yang sama selalu menghasilkan tampilan yang sama, dan tidak "mengganggu" hal lain.

Tetapi aplikasi nyata harus melakukan pekerjaan lain yang **bukan sekadar menggambar tampilan**: meminta lokasi pengguna, mengambil data dari server, menyimpan ke `localStorage`, menyalakan timer, mengatur judul tab. Pekerjaan semacam ini disebut **side effect** (efek samping) karena terjadi *di samping* tugas utama menghasilkan JSX.

Sub-bab ini menjelaskan apa itu side effect, dan mengapa kita tidak boleh menaruhnya sembarangan di badan komponen.

## Contoh side effect umum

| Side effect | Contoh |
|---|---|
| Meminta data/izin dari luar | lokasi pengguna, memanggil API |
| Menyimpan/membaca penyimpanan browser | `localStorage`, cookie |
| Timer | `setTimeout`, `setInterval` |
| Mengubah DOM langsung | `dialog.showModal()` |
| Langganan | WebSocket, event listener |

## Kenapa tidak boleh di badan komponen?

Fungsi komponen **berjalan setiap kali render**, dan kita tidak mengontrol berapa kali. Bayangkan kita meminta data di badan komponen lalu menyimpannya ke state:

```jsx
function Places() {
  const [places, setPlaces] = useState([]);

  // SALAH: efek samping di badan komponen
  setPlaces(sortByDistance(PLACES, -6.2, 106.8));

  return <p>{places.length} tempat</p>;
}
```

**Pembahasan.**

- Saat render pertama, `setPlaces(...)` dipanggil. Memanggil setter state **memicu render ulang**.
- Render ulang menjalankan fungsi komponen lagi, yang memanggil `setPlaces` lagi, yang memicu render lagi, dan seterusnya: **loop tak berujung**.
- React tidak membiarkan ini. Setelah belasan render, React melempar error.

### Output nyata

Demo `bab09-steps` (`/?demo=bab09-steps&step=loop`) membungkus komponen di atas dengan *Error Boundary* agar pesannya terlihat:

![Error Too many re-renders](../../assets/img/bab09-loop.png)

```text
Too many re-renders. React limits the number of renders to prevent an infinite loop.
```

## Solusinya

Pekerjaan semacam ini harus berjalan **di luar proses render**. React menyediakan dua tempat:

1. **Event handler** (`onClick`, dst.): untuk efek samping yang dipicu aksi pengguna (sub-bab 3).
2. **`useEffect`**: untuk efek samping yang harus terjadi **karena komponen tampil** atau karena nilai tertentu berubah (sub-bab 2, 4, 5).

```mermaid
flowchart TD
    A[Perlu melakukan sesuatu di luar menggambar JSX] --> B{Dipicu oleh aksi pengguna?}
    B -- Ya --> C[Taruh di event handler]
    B -- Tidak, harus terjadi saat tampil/berubah --> D[Gunakan useEffect]
    B -. salah .-> E[Badan komponen: loop / tidak terkendali]
```

## Ringkasan

- Side effect = pekerjaan di luar tugas utama komponen (menghasilkan JSX).
- Badan komponen harus bersih dari efek samping, terutama yang mengubah state.
- Tempat yang benar: event handler atau `useEffect`.
