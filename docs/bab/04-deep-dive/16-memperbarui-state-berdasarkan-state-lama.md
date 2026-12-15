# Praktik Terbaik: Memperbarui State Berdasarkan State Sebelumnya

> **Sesuai video:** Section 4 · lecture 78 "Best Practice: Updating State Based On Old State Correctly"

## Pengantar

Di React, **jika kamu memperbarui state berdasarkan nilai sebelumnya dari state itu, jangan melakukannya seperti `setIsEditing(!isEditing)`**. Sebagai gantinya, **operkan sebuah fungsi** ke fungsi pembaru state. Ini rekomendasi kuat dari tim React, praktik terbaik di dunia React, dan sesuatu yang sebaiknya kamu hafalkan.

## Bentuk fungsi

```jsx
function handleEditClick() {
  setIsEditing((editing) => !editing);
}
```

Fungsi yang kamu operkan **dipanggil oleh React** dan secara otomatis menerima **nilai state saat ini** (nilai sebelum pembaruan ini) sebagai masukan. Di sini parameternya `editing` (nama bebas), bernilai `true` atau `false` seperti `isEditing`. Fungsi itu harus **mengembalikan state baru**, memakai trik tanda seru lagi. Aplikasi tetap berjalan seperti sebelumnya, tetapi kodenya tampak lebih rumit. Kenapa tidak cukup `setIsEditing(!isEditing)`?

## Kenapa? React menjadwalkan pembaruan state

React **menjadwalkan** pembaruan yang dipicu fungsi pembaru state seperti `setIsEditing`. Pembaruan **tidak terjadi seketika**, tetapi dijadwalkan untuk dilakukan di masa depan (mungkin satu atau dua milidetik, sangat cepat, tetapi tidak instan). Ini penting untuk dipahami, dan menjelaskan hasil yang mungkin mengejutkan bila kita menyalin baris pembaru dan menempelkannya langsung di bawahnya:

```jsx
function handleEditClick() {
  setIsEditing(!isEditing);   // baris 7
  setIsEditing(!isEditing);   // baris 8 (hanya untuk demo)
}
```

Kamu mungkin berharap: baris 7 menyetel `isEditing` menjadi kebalikan (dari `false` menjadi `true`), baris 8 menyetelnya kembali menjadi `false`, sehingga klik tidak melakukan apa-apa. Nyatanya input **tetap muncul** saat diklik dan hilang saat diklik lagi, sama seperti dengan satu baris.

Sebabnya: kedua baris berbasis **nilai `isEditing` saat fungsi komponen dijalankan**, yaitu `false`. Fungsi di dalam komponen dibuat sebagai bagian dari eksekusi komponen sehingga `isEditing` bernilai itu. Memanggil `setIsEditing(!isEditing)` menjadwalkan pembaruan menjadi `true` tetapi **belum mengubah** state; baris berikutnya masih melihat `isEditing` lama (`false`), sehingga menjadwalkan pembaruan yang sama menjadi `true`. Dua pembaruan terjadwal itu lalu dijalankan berurutan.

## Dengan bentuk fungsi

Jika kedua baris memakai bentuk fungsi:

```jsx
setIsEditing((editing) => !editing);
setIsEditing((editing) => !editing);
```

klik tidak melakukan apa-apa, sesuai harapan. Pembaruan terjadwal pertama menerima **nilai terbaru** dari React saat ia dijalankan (`false`), menghasilkan `true`. Pembaruan kedua dijalankan setelahnya dan React memberinya nilai yang sudah diperbarui (`true`), menghasilkan `false`.

Itulah alasan bentuk fungsi jadi praktik baik: **kamu dijamin oleh React selalu bekerja dengan nilai state terbaru yang tersedia**. Walau di contoh sederhana ini tidak diperlukan, ingat: bila memperbarui state berdasarkan nilai sebelumnya, pakai bentuk fungsi.

```mermaid
sequenceDiagram
    participant H as handleEditClick
    participant R as React (antrean)
    H->>R: jadwalkan (editing) => !editing
    H->>R: jadwalkan (editing) => !editing
    R->>R: jalankan #1 dengan false, hasil true
    R->>R: jalankan #2 dengan true, hasil false
```

## Output

Klik Edit lalu Save: input muncul dan hilang, dan teks tombol berganti (`/?demo=bab04-game&stage=bound`):

![Mode edit dan simpan](../../assets/img/bab04-g-simpan.png)

## Ringkasan

- Pembaruan state dijadwalkan, tidak instan.
- Untuk state berbasis nilai lama, pakai `setX((lama) => baru)`; React memberi nilai terbaru.
