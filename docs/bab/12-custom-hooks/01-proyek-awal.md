# Proyek Awal: Kode yang Berulang

> **Sesuai video:** Section 16 · lecture 245 (Module Introduction & Starting Project).

## Pengantar

Sebelum belajar obatnya, kenali dulu masalahnya. Aplikasi PlacePicker dari bab sebelumnya mengambil data di **dua** komponen, dengan kode yang mirip.

## Menjalankan proyek

Di video, ada dua perintah yang dijalankan: `npm install` + `npm run dev` untuk React, dan `npm install` + `node app.js` di folder `backend`. Di buku ini cukup `npm run server:bab11` dan `npm run dev`.

## Kode di `App.jsx`

```jsx
const [userPlaces, setUserPlaces] = useState([]);
const [isFetching, setIsFetching] = useState(false);
const [error, setError] = useState();

useEffect(() => {
  async function fetchPlaces() {
    setIsFetching(true);
    try {
      const places = await fetchUserPlaces();
      setUserPlaces(places);
    } catch (error) {
      setError({ message: error.message || 'Failed to fetch user places.' });
    }

    setIsFetching(false);
  }

  fetchPlaces();
}, []);
```

Bagian-bagiannya:

- **Tiga state:** data (`userPlaces`), status memuat (`isFetching`), dan `error`.
- **`useEffect` dengan `[]`:** request dikirim sekali setelah render pertama.
- **`try` / `catch`:** data disimpan bila berhasil, pesan disimpan bila gagal.
- **`setIsFetching(false)`** di akhir, berhasil atau gagal.

## Kode di `AvailablePlaces.jsx`

```jsx
const [isFetching, setIsFetching] = useState(false);
const [availablePlaces, setAvailablePlaces] = useState([]);
const [error, setError] = useState();

useEffect(() => {
  async function fetchPlaces() {
    setIsFetching(true);

    try {
      const places = await fetchAvailablePlaces();

      navigator.geolocation.getCurrentPosition((position) => {
        const sortedPlaces = sortPlacesByDistance(
          places,
          position.coords.latitude,
          position.coords.longitude
        );
        setAvailablePlaces(sortedPlaces);
        setIsFetching(false);
      });
    } catch (error) {
      setError({
        message: error.message || 'Could not fetch places, please try again later.',
      });
      setIsFetching(false);
    }
  }

  fetchPlaces();
}, []);
```

Polanya **sama**: tiga state, satu effect, `try`/`catch`. Bedanya hanya fungsi yang dipanggil, dan di sini data diurutkan menurut jarak sebelum disimpan.

## Output

`step=start`:

![Proyek awal: dua request, satu untuk tiap komponen](../../assets/img/bab12-awal.png)

## Ringkasan

- Dua komponen menulis logika ambil-data yang hampir sama.
- Kode inilah yang akan dipindahkan ke sebuah custom hook.
