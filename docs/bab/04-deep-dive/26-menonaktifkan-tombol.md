# Menonaktifkan Tombol Secara Kondisional

> **Sesuai video:** Section 4 · lecture 88 "Disabling Buttons Conditionally"

## Pengantar

Kita pastikan tombol yang sama **tidak bisa diklik berkali-kali**, karena itu tidak berguna, membuat log "meledak", dan bukan cara permainan seharusnya bekerja.

## Prop `disabled`

Di `GameBoard`, saat tombol sudah dipilih sebaiknya ia dinonaktifkan. Elemen `button` bawaan mendukung prop **`disabled`**, seperti atribut `disabled` di HTML. Jika hanya ditulis `disabled`, nilainya otomatis `true` dan **semua** tombol nonaktif. Kita ingin dinamis: `true` bila tombol sudah dipilih pemain, `false` bila belum.

Kondisinya ada pada simbol: bila `playerSymbol` adalah `X` atau `O`, tombol sudah diklik; jika `null`, masih aktif.

```jsx
<button onClick={() => onSelectSquare(rowIndex, colIndex)} disabled={playerSymbol !== null}>
  {playerSymbol}
</button>
```

`playerSymbol !== null` bernilai `true` bila sudah dipilih (tombol nonaktif), dan `false` bila `null` (tombol tetap aktif).

## Hasil

Klik tombol pertama dan kedua dan keduanya terisi; klik tombol yang sama lagi, **tidak terjadi apa-apa**: sorotan pemain tidak berganti dan log tidak berubah. Setiap tombol kini hanya bisa dipilih sekali.

## Ringkasan

- `disabled={kondisi}` menonaktifkan elemen secara dinamis.
- Kondisi diturunkan dari data yang sudah ada (`playerSymbol !== null`).
