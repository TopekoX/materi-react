# Dasar `useEffect`

## Pengantar

`useEffect` adalah hook untuk menjalankan side effect **setelah** komponen selesai digambar ke layar. Kita memberi React sebuah fungsi dan berkata: *"Jalankan ini setelah render, jangan di tengah-tengahnya."*

Contoh yang kita pakai: daftar tempat wisata yang diurutkan menurut **jarak dari lokasi pengguna**. Mendapatkan lokasi butuh waktu (asinkron), jadi cocok untuk efek. Alurnya: tampilkan dulu pesan "mengurutkan...", lalu setelah lokasi diterima, urutkan dan tampilkan.

> **Catatan jujur.** `navigator.geolocation` yang asli meminta izin pengguna di browser, sehingga tidak bisa dijalankan otomatis untuk contoh yang bisa direproduksi. Demo di `source/src/demos/bab09/data.js` memakai fungsi `fakeGetCurrentPosition` yang **mensimulasikan** perilakunya: posisi tetap di Jakarta dan hasil datang setelah 600 ms. Bentuk pemanggilannya sama dengan `getCurrentPosition` asli.

## Kode

```jsx
import { useEffect, useState } from 'react';
import { PLACES, fakeGetCurrentPosition, sortByDistance } from './data.js';

function BasicPlaces() {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    fakeGetCurrentPosition((pos) => {
      setPlaces(sortByDistance(PLACES, pos.coords.latitude, pos.coords.longitude));
    });
  }, []);

  return (
    <ul>
      {places.length === 0
        ? <li>Mengurutkan tempat berdasarkan jarak...</li>
        : places.map((p) => <li key={p.id}>{p.title} ({p.km} km)</li>)}
    </ul>
  );
}
```

## Pembahasan per bagian

- **`import { useEffect, useState }`.** Dua hook: state untuk menyimpan hasil, efek untuk memintanya.
- **`useState([])`.** Awalnya daftar kosong, karena data belum ada.
- **`useEffect(fungsi, [])`.** Dua argumen: (1) fungsi efek, dan (2) **array dependensi**. Array kosong `[]` berarti: *"jalankan hanya sekali, tepat setelah render pertama"*.
- **`fakeGetCurrentPosition(callback)`.** Memulai pekerjaan asinkron. Hasilnya datang nanti lewat callback.
- **`setPlaces(...)` di dalam callback.** Aman, karena terjadi **setelah** render, bukan selama. Setter memicu render ulang dengan data terisi.
- **`sortByDistance(...)`.** Menghitung jarak setiap tempat ke posisi pengguna (rumus haversine) dan mengurutkan dari terdekat.
- **Ternary di JSX.** Selama `places` kosong, tampilkan pesan sementara; jika sudah ada, tampilkan daftar. (Render kondisional, Bab 3.)

## Output nyata

Demo menulis log setiap kali ada kejadian penting. Tepat setelah halaman dibuka (belum ada lokasi):

![Tampilan awal: Mengurutkan tempat](../../assets/img/bab09-basic-awal.png)

Beberapa saat kemudian:

![Daftar terurut menurut jarak](../../assets/img/bab09-basic-akhir.png)

Urutan kejadian yang sebenarnya tercatat:

```text
render #1, places.length = 0
efek berjalan: meminta lokasi
lokasi diterima, setPlaces(...)
render #2, places.length = 4
```

Daftar akhir (jarak dihitung dari Jakarta):

```text
Candi Borobudur (402 km)
Gunung Bromo (701 km)
Pantai Kuta (959 km)
Danau Toba (1327 km)
```

**Membaca urutannya:** render pertama selesai dulu (tampilan sementara muncul), **baru kemudian** efek berjalan. Ini inti `useEffect`: efek ada *setelah* tampilan, sehingga tidak memperlambat penggambaran pertama.

```mermaid
sequenceDiagram
    participant R as React
    participant C as Komponen
    participant E as useEffect
    R->>C: render #1 (places = [])
    C-->>R: JSX "Mengurutkan..."
    R->>E: jalankan efek (setelah render)
    E-->>E: minta lokasi (asinkron)
    E->>C: setPlaces(hasil)
    R->>C: render #2 (places terisi)
    Note over E: dependensi [] → efek tidak jalan lagi
```

> Angka render di atas diukur tanpa StrictMode. Dengan StrictMode (mode pengembangan), efek ini akan dijalankan dua kali secara sengaja (Bab 6), jadi efek yang baik harus aman dijalankan ulang.

## Ringkasan

- `useEffect(fn, deps)` menjalankan `fn` setelah render.
- `[]` = sekali saja setelah render pertama.
- Setel state di dalam callback efek, bukan di badan komponen.
