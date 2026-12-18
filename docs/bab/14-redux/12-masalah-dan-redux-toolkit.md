# Masalah Redux dan Pengenalan Redux Toolkit

> **Sesuai video:** Section 20 · lecture 318 (Redux Challenges & Introducing Redux Toolkit).

## Pengantar

Instruktur sengaja mengajarkan fondasi Redux murni dulu supaya Anda paham cara kerjanya. Namun makin besar proyek, makin rumit Redux murni dipakai dengan benar. Ada cara yang lebih mudah di-*setup* dan dirawat. Sebelum memperkenalkannya, ia menyebut tiga masalah yang akan muncul.

## Tiga masalah pada aplikasi yang membesar

1. **Pengenal (type) action.** Salah ketik saat men-dispatch membuat action tidak ditangani (atau ditangani salah). Pada aplikasi besar dengan banyak developer dan banyak action, mudah salah atau bentrok nama.
2. **Jumlah data.** Semakin banyak state, semakin besar objek state; setiap update harus menyalin semua properti lain, dan fungsi reducer membengkak menjadi berkas yang sulit dirawat (mirip masalah satu Context Provider raksasa).
3. **Imutabilitas state.** Kita harus selalu mengembalikan snapshot baru dan tidak sengaja mengubah state lama. Dengan objek dan array bersarang, ini mudah keliru.

Semuanya punya solusi manual. Contoh untuk masalah pertama: membuat konstanta pengenal yang di-export lalu dipakai di reducer dan komponen.

```js
export const INCREMENT = 'increment';
// reducer:  if (action.type === INCREMENT) ...
// komponen: dispatch({ type: INCREMENT })
```

Ada juga cara memecah reducer menjadi beberapa reducer kecil, dan paket pihak ketiga untuk menyalin state otomatis. Tetapi instruktur tidak mendalami solusi-solusi itu karena ada alternatif yang lebih baik.

## Redux Toolkit

**Redux Toolkit** adalah paket tambahan yang dikembangkan oleh orang/tim yang sama dengan Redux dan React Redux, untuk membuat Redux lebih mudah dipakai. Cari "Redux Toolkit" untuk halaman resminya. Anda tidak *wajib* memakainya (berbeda dengan `redux` dan `react-redux`), tetapi banyak hal menjadi lebih mudah. Sub-bab berikutnya mulai memakainya.

## Ringkasan

- Redux murni punya tiga titik rawan saat aplikasi membesar: pengenal action, ukuran state/reducer, dan imutabilitas.
- Redux Toolkit dari tim Redux menyederhanakan semuanya; sifatnya opsional tetapi sangat disarankan instruktur.
