# Masalah Side Effect: Infinite Loop

> **Sesuai video:** Section 11 · lecture 180 "A Potential Problem with Side Effects: An Infinite Loop"

## Pengantar

Side effect tidak selalu bermasalah. Tetapi di sini ada jebakan: kita ingin menampilkan hasilnya di layar.

## State, lalu loop

Hasil baru tersedia setelah render pertama selesai, jadi perlu state (awalnya array kosong):

```jsx
  navigator.geolocation.getCurrentPosition((position) => {
    const sortedPlaces = sortPlacesByDistance(
      AVAILABLE_PLACES,
      position.coords.latitude,
      position.coords.longitude
    );

    setAvailablePlaces(sortedPlaces);
  });
```

Memanggil `setAvailablePlaces` membuat `App` dirender ulang. Saat dirender ulang, lokasi diambil lagi, state di-set lagi, dan seterusnya:

```mermaid
flowchart LR
    R[render App] --> G[ambil lokasi] --> S[setAvailablePlaces] --> R
```

**Output** (`/?demo=bab09&step=loop`): penghitung render terus naik tanpa ada klik. Demo membatasi lokasi tiruan sampai 20 panggilan sehingga berhenti di `App dirender: 21 kali`; dengan lokasi asli loop-nya tidak berhenti.

![Penghitung render terus naik](../../assets/img/bab09-loop.png)

## Ringkasan

- Meng-set state di dalam side effect yang dijalankan di badan komponen menimbulkan infinite loop.
