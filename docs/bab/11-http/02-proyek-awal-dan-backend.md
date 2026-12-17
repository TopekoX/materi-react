# Proyek Awal & Backend

> **Sesuai video:** Section 15 · lecture 231 (Starting Project & Dummy Backend API) dan 232 (Preparing the App For Data Fetching).

## Pengantar

Proyek awalnya PlacePicker yang belum berfungsi. Bedanya dengan versi di Bab 9: tempat, gambar, dan pilihan pengguna disimpan di **backend**.

## Endpoint backend

| Method & URL | Fungsi |
|---|---|
| `GET /places` | semua tempat yang bisa dipilih |
| `GET /user-places` | tempat yang sudah dipilih |
| `PUT /user-places` | menyimpan daftar pilihan |

Di backend dummy ini semua pengguna berbagi pilihan yang sama. Itu cukup untuk belajar.

## Menjalankan dua server

Vite melayani React, sedangkan backend adalah server lain. Keduanya harus hidup, di terminal berbeda. Di proyek kursus:

```bash
npm install && npm run dev          # terminal 1
cd backend && npm install && node app.js   # terminal 2
```

Perlu Node.js terpasang. Di proyek buku ini: `npm run server:bab11` dan `npm run dev`.

## Menyiapkan state

Data dari local storage bisa dibaca seketika. Data dari server **butuh waktu**, padahal fungsi komponen selesai saat itu juga. Jadi komponen dirender dulu **tanpa data**, lalu diperbarui setelah data tiba:

```jsx
export default function AvailablePlaces({ onSelectPlace }) {
  const [availablePlaces, setAvailablePlaces] = useState([]);

  return (
    <Places
      title="Available Places"
      places={availablePlaces}
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
}
```

Nilai awalnya array kosong. `setAvailablePlaces` nanti dipanggil ketika data datang.

## Output

`/?demo=bab11&step=start`: belum ada request.

![Belum ada data](../../assets/img/bab11-kosong.png)

## Ringkasan

- Butuh dua proses: Vite dan backend.
- Data server datang belakangan, maka simpan di state dengan nilai awal kosong.
