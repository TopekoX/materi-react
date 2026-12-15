# Cara yang SALAH

Sebelum cara yang benar, kita lihat cara naif yang sering dicoba pemula dan kenapa menyebabkan masalah.


```jsx
// Memanggil fetch + setState langsung di badan komponen → loop tak terbatas
fetch('http://localhost:3000/places').then(...setPlaces(...));
```
