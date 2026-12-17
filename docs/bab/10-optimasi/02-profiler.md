# Menganalisis dengan Profiler

> **Sesuai video:** Section 13 · lecture 208 (Analyzing Component Function Executions via React's DevTools Profiler).

## Pengantar

Selain `console.log`, ekstensi **React Developer Tools** (sudah dikenalkan di Bab 6) punya tab **Profiler**. Profiler merekam sebuah interaksi lalu menunjukkan komponen mana yang dijalankan ulang dan **kenapa**.

## Langkah memakainya

1. Pasang ekstensi React Developer Tools, buka DevTools (jangan di jendela *incognito*), pilih tab **Profiler**.
2. Klik tombol rekam, lakukan interaksi (misalnya **Increment**), lalu hentikan.
3. Baca hasilnya dalam salah satu tampilan:
    - **Flamegraph**: menunjukkan hubungan induk-anak dan urutan. `App` paling atas, lalu `Header` dan `Counter`. Komponen **berwarna** dijalankan ulang, yang lain tidak.
    - **Ranked**: hanya daftar komponen yang dirender ulang.
4. Di ikon pengaturan, bagian *Profiler*, aktifkan **Record why each component rendered**. Rekam ulang (instruktur sempat perlu memuat ulang halaman), lalu arahkan kursor ke komponen: untuk `Counter` alasannya **hook berubah**, yaitu state-nya.

## Yang terlihat saat Increment

Log nyata dari demo (`step=start`) setelah log dibersihkan dan **Increment** diklik:

```text
- <Counter /> rendered
- - Calculating if is prime number
- - <IconButton /> rendered
- - - <MinusIcon /> rendered
- - <CounterOutput /> rendered
- - <IconButton /> rendered
- - - <PlusIcon /> rendered
```

![Hanya Counter dan anak-anaknya yang dijalankan ulang](../../assets/img/bab10-increment.png)

`App` dan `Header` tidak ada di log. State yang berubah milik `Counter`, dan eksekusi ulang **tidak merambat ke atas**. Ia merambat **ke bawah**: semua anak `Counter` ikut dijalankan.

!!! note "Tentang tangkapan layar"
    Buku ini tidak memuat gambar Profiler karena yang difoto hanya halaman demo, bukan panel DevTools. Cobalah langkah di atas di browsermu.

## Ringkasan

- Profiler menunjukkan komponen yang dirender ulang beserta alasannya.
- Perubahan state merender komponen itu dan **semua keturunannya**, bukan induknya.
