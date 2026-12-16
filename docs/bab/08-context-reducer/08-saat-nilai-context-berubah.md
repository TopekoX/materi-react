# Apa yang Terjadi Saat Nilai Context Berubah?

> **Sesuai video:** Section 10 · lecture 173 "What Happens When Context Values Change?"

## Pengantar

Penting diketahui sebelum memakai context lebih jauh.

## Komponen dirender ulang

Jika komponen mengakses context (`useContext`) dan nilainya berubah, React **menjalankan ulang** fungsi komponen itu, sama seperti saat state internalnya berubah atau induknya dirender ulang. Tanpa itu UI tidak akan diperbarui.

| Pemicu render ulang |
|---|
| State internal diperbarui |
| Induk dijalankan ulang |
| Nilai context yang dipakai berubah |

**Output** (`/?demo=bab08`): dua *Add to Cart* pada Batik Jacket dan satu pada Rattan Bag memperbarui tombol header dan isi modal:

![Keranjang berisi dua produk](../../assets/img/bab08-keranjang.png)

## Ringkasan

- Konsumen context ikut dirender ulang saat nilainya berubah.
