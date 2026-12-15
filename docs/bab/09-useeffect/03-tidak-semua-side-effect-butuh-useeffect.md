# Tidak Semua Side Effect Butuh useEffect

## Pengantar

Setelah belajar `useEffect`, godaan terbesar adalah memakainya untuk **semuanya**. Padahal `useEffect` hanya dibutuhkan bila efek samping harus berjalan **karena komponen tampil atau karena nilai berubah**. Banyak efek samping lain lebih sederhana dan lebih tepat ditaruh di tempat lain.

Aturan praktis:

| Situasi | Tempat yang tepat |
|---|---|
| Dipicu **aksi pengguna** (klik, submit) | Event handler |
| Hanya perlu dibaca **sekali di awal** | Di luar komponen atau sebagai nilai awal `useState` |
| Harus berjalan setelah render / saat nilai berubah | `useEffect` |

Efek yang tidak perlu membuat kode lebih panjang, menambah render ekstra, dan lebih sulit dibaca. Kita lihat contoh `localStorage`. Demo: `/?demo=bab09-steps&step=noeffect`.

## Kode

```jsx
const KEY = 'demo-selected';

// Dibaca SEKALI saat berkas dimuat
const initial = JSON.parse(localStorage.getItem(KEY)) || [];

function NoEffectDemo() {
  const [picked, setPicked] = useState(initial);

  function pick(title) {
    setPicked((p) => (p.includes(title) ? p : [title, ...p]));

    // Efek samping di event handler
    const ids = JSON.parse(localStorage.getItem(KEY)) || [];
    if (!ids.includes(title)) {
      localStorage.setItem(KEY, JSON.stringify([title, ...ids]));
    }
  }
  // ...
}
```

## Pembahasan per bagian

- **`localStorage.getItem(KEY)`.** Membaca data yang tersimpan di browser. Hasilnya berupa teks (string) atau `null`.
- **`JSON.parse(...) || []`.** Mengubah teks JSON jadi array. Jika belum ada (`null`), `JSON.parse(null)` menghasilkan `null`, lalu `|| []` memakai array kosong.
- **Di luar komponen.** `initial` dihitung **sekali** ketika berkas dimuat. Tidak perlu efek, karena `localStorage` bersifat **sinkron** (hasil langsung ada) dan tidak perlu menunggu render. Alternatif setara: `useState(() => JSON.parse(localStorage.getItem(KEY)) || [])`.
- **`useState(initial)`.** Nilai awal state langsung berisi data tersimpan, jadi tampilan pertama sudah benar. Jika kita memakai `useEffect` untuk ini, tampilan pertama kosong dulu, lalu berubah: kedipan yang tidak perlu dan satu render tambahan.
- **`localStorage.setItem(...)` di dalam `pick`.** Menyimpan terjadi **karena pengguna mengklik**, jadi tempatnya event handler. Tidak perlu menunggu perubahan state lalu memicu efek.
- **`p.includes(title) ? p : [title, ...p]`.** Mencegah duplikat; jika sudah ada, kembalikan array lama (React tidak merender ulang jika nilainya sama).

## Output nyata

Setelah mengklik *Pilih Borobudur* lalu *Pilih Kuta*:

![State dan localStorage sama-sama berisi dua tempat](../../assets/img/bab09-noeffect-pilih.png)

```text
State picked: Kuta, Borobudur
localStorage["demo-selected"]: ["Kuta","Borobudur"]
```

Lalu halaman dimuat ulang (refresh). Data tidak hilang dan state langsung terisi dari penyimpanan:

![Setelah reload, data tetap ada](../../assets/img/bab09-noeffect-reload.png)

```text
State picked: Kuta, Borobudur
localStorage["demo-selected"]: ["Kuta","Borobudur"]
```

## Bagaimana dengan keduanya digabung?

Pada aplikasi akhir (sub-bab 8), tiga jenis efek samping dibedakan:

| Efek samping | Tempat | Alasan |
|---|---|---|
| Meminta lokasi (asinkron) | `useEffect` | harus terjadi setelah tampil |
| Membaca `localStorage` awal | luar komponen | sekali, sinkron |
| Menyimpan ke `localStorage` | event handler | dipicu klik |

## Ringkasan

- `useEffect` bukan untuk semua side effect.
- Pemicu klik → event handler; baca sekali di awal → luar komponen / nilai awal state.
- Memakai efek yang tidak perlu menambah render dan kode.
