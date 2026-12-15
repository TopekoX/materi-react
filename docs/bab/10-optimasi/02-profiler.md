# Profiler

## Pengantar

Aturan pertama optimasi: **jangan menebak, ukur.** Banyak "optimasi" ternyata tidak mempercepat apa pun, atau malah menambah kerumitan. Alat untuk mengukur kinerja render disebut **profiler**.

React menyediakan dua cara:

1. **Tab *Profiler* di React DevTools** (ekstensi browser): merekam interaksi, lalu menampilkan grafik komponen mana yang dirender, berapa lama, dan **kenapa** dirender.
2. **Komponen `<Profiler>`** (bawaan React): kita membungkus bagian aplikasi, dan React memanggil fungsi `onRender` kita setiap kali bagian itu dirender, lengkap dengan durasinya.

> **Catatan jujur.** Tab Profiler di DevTools tidak bisa dijalankan pada browser otomasi yang dipakai untuk menyusun materi ini, sehingga **tidak ada tangkapan layar DevTools**. Langkah pemakaiannya dijelaskan secara teks di bawah. Untuk memperlihatkan data nyata, kita memakai cara kedua (`<Profiler>`).

## Memakai tab Profiler di DevTools

1. Pasang ekstensi **React Developer Tools** di Chrome/Firefox.
2. Buka DevTools (F12) → tab **Profiler**.
3. Tekan tombol rekam (lingkaran), lakukan interaksi di aplikasi (misalnya mengetik), lalu tekan berhenti.
4. Pada grafik *flamegraph*, komponen **berwarna** dirender; komponen **abu-abu** tidak. Semakin panjang batangnya, semakin lama durasinya.
5. Klik komponen untuk melihat **alasan render** (props berubah, state berubah, atau induk dirender). Aktifkan *"Record why each component rendered"* di pengaturan Profiler.

## Memakai `<Profiler>` bawaan

```jsx
import { Profiler } from 'react';

function onRender(id, phase, actualDuration, baseDuration) {
  console.log(`${id} · fase: ${phase} · actualDuration: ${actualDuration.toFixed(1)} ms`);
}

<Profiler id="SlowList" onRender={onRender}>
  <SlowList n={n} />
</Profiler>
```

Dan komponen "lambat" untuk diukur (membuat 4000 elemen):

```jsx
function SlowList({ n }) {
  const items = [];
  for (let i = 0; i < 4000; i++) items.push(<li key={i}>baris {i}</li>);
  return <ul>{items.slice(0, 3)}<li>... (4000 baris dibuat, {n} dirender)</li></ul>;
}
```

## Pembahasan

- **`<Profiler id onRender>`.** `id` adalah label untuk mengenali bagian yang diukur. Pembungkus ini tidak menghasilkan elemen DOM.
- **`onRender(id, phase, actualDuration, baseDuration)`.** Dipanggil setiap kali komponen di dalamnya (atau anak-anaknya) "meng-commit" pembaruan.
  - `phase`: `"mount"` (pertama kali) atau `"update"` (render ulang).
  - `actualDuration`: waktu (ms) yang **benar-benar dihabiskan** untuk merender pembaruan ini.
  - `baseDuration`: perkiraan waktu bila **seluruh** subpohon dirender tanpa optimasi apa pun.
- **`SlowList`.** Sengaja dibuat berat (4000 elemen) supaya angkanya terlihat. Hanya 3 baris yang ditampilkan agar halaman tetap ringkas, tetapi 4000 elemen tetap dibuat dan diproses React.

## Output nyata

Tombol *Render ulang* ditekan 3 kali, lalu *Tampilkan hasil ukur* (`/?demo=bab10-steps&step=profiler`):

![Hasil Profiler: mount dan tiga update](../../assets/img/bab10-profiler.png)

```text
SlowList · fase: mount · actualDuration: 49.4 ms
SlowList · fase: update · actualDuration: 54.9 ms
SlowList · fase: update · actualDuration: 50.3 ms
SlowList · fase: update · actualDuration: 46.2 ms
```

**Membaca hasil:**

- Satu `mount` dan tiga `update`, sesuai tiga klik.
- Tiap render sekitar **50 ms**. Angka persisnya **berbeda di setiap komputer dan setiap percobaan**; yang penting adalah perbandingannya, bukan angka absolut. Di mode pengembangan React juga lebih lambat daripada hasil `build` produksi.
- 50 ms per render melebihi satu *frame* (±16 ms pada 60 fps), sehingga komponen ini akan terasa tersendat bila dirender sering. Kandidat yang baik untuk dioptimasi.

## Alur kerja yang disarankan

```mermaid
flowchart TD
    A[Aplikasi terasa lambat] --> B[Rekam dengan Profiler]
    B --> C{Komponen mana yang lama / sering dirender?}
    C --> D[Pilih teknik: struktur, memo, useMemo, useCallback]
    D --> E[Ukur lagi]
    E -- membaik --> F[Selesai]
    E -- tidak membaik --> G[Kembalikan perubahan]
```

## Ringkasan

- Ukur sebelum dan sesudah mengoptimasi.
- DevTools Profiler: rekam, lihat flamegraph dan alasan render.
- `<Profiler onRender>` memberi data durasi langsung dari kode.
- Angka milidetik bergantung perangkat; bandingkan sebelum dan sesudah.
