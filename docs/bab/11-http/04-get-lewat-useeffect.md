# GET Request lewat `useEffect`

> **Sesuai video:** Section 15 · lecture 234 (Sending HTTP Requests (GET Request) via useEffect).

## Pengantar

Obatnya sudah dipelajari di Bab 9: `useEffect`. Dengan dependensi `[]`, effect hanya berjalan sekali setelah render pertama.

## Kode

```jsx
useEffect(() => {
  fetch('http://localhost:3000/places')
    .then((response) => response.json())
    .then((resData) => {
      setAvailablePlaces(resData.places);
    });
}, []);
```

## Gambar yang hilang

Data datang, tetapi gambar tidak tampil (`step=no-image`):

![Gambar rusak](../../assets/img/bab11-tanpa-gambar.png)

`image.src` hanya berisi nama berkas, sedangkan berkasnya ada di **backend**. Backend kursus membuka folder `images` di root server, jadi di `Places.jsx` kita menyusun URL lengkap:

```jsx
<img src={`http://localhost:3000/${place.image.src}`} alt={place.image.alt} />
```

## Output

`step=get`:

![Data dan gambar tampil, satu request](../../assets/img/bab11-get.png)

Cukup **satu** request.

## Ringkasan

- Taruh request pengambil data di `useEffect`.
- Berkas milik server harus diminta dengan alamat server.
