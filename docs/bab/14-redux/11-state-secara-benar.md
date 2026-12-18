# Memperlakukan State dengan Benar

> **Sesuai video:** Section 20 · lecture 317 (How To Work With Redux State Correctly).

## Pengantar

Dua aturan penting tentang objek yang dikembalikan reducer: ia **tidak digabung** dengan state lama, dan Anda **tidak boleh memutasi** state lama. Instruktur menekankannya sekarang walau terasa terlalu awal, karena mudah salah dan penting dipahami sejak awal.

## Aturan 1: objek yang dikembalikan menimpa state lama

Redux tidak menggabungkan hasil reducer dengan state yang ada; hasil itu **menggantikannya**. Instruktur memperlihatkan akibatnya: ia menghapus `showCounter` dari `return` action `increment`, lalu menekan Increment. Counter langsung hilang dari layar, padahal tidak seharusnya, karena `showCounter` kini `undefined` (dianggap `false`). Itu sebuah bug. Karena itu **setiap properti state harus selalu disertakan** saat mengembalikan state.

## Aturan 2: jangan pernah memutasi state lama

Pertanyaan berikutnya: kenapa tidak mengubah `state` langsung lalu mengembalikannya?

```js
// SALAH: memutasi state lama
if (action.type === 'increment') {
  state.counter++;
  return state;
}
```

Instruktur menunjukkan bahwa ini **tampak berjalan** setelah reload, sehingga susah ketahuan salahnya. Tetap saja ini **tidak boleh** dilakukan di Redux murni. Versi lain yang tampak aman pun salah:

```js
// TETAP SALAH: objek baru, tetapi state lama sudah termutasi lebih dulu
if (action.type === 'increment') {
  state.counter++;
  return {
    counter: state.counter,
    showCounter: state.showCounter,
  };
}
```

Alasannya: objek dan array adalah **nilai referensi** di JavaScript, jadi mudah tanpa sengaja mengubah objek yang masih menjadi bagian dari state lama (instruktur melampirkan artikel dan video untuk penjelasan mendalam). Memutasi state dapat menimbulkan bug, perilaku yang tidak terduga, dan menyulitkan debugging; pada aplikasi besar UI bisa tidak lagi sinkron dengan state.

Yang benar:

```js
if (action.type === 'increment') {
  return {
    counter: state.counter + 1,
    showCounter: state.showCounter,
  };
}
```

Selalu **kembalikan objek baru**, dan bila ada objek atau array bersarang, **salin** dulu sebelum mengubahnya. Jangan masuk ke objek yang sudah ada lalu mengubah propertinya. Instruktur mengakui contoh counter ini sederhana, tetapi kebiasaannya harus dibentuk dari awal.

> Tahap resmi `s08` kodenya sama dengan `s07` (berisi bentuk yang benar). Bentuk yang salah hanya diperlihatkan di video, jadi tidak ada demo atau screenshotnya.

## Ringkasan

- Hasil reducer **menimpa** state lama; sertakan semua properti.
- **Jangan memutasi** state yang diterima; kembalikan objek/array baru dan salin data bersarang.
- Mutasi mungkin tampak jalan, tetapi memicu bug yang sulit dilacak (nanti Redux Toolkit membantu mengamankan ini).
