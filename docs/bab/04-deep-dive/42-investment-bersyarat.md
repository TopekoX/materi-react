# Menampilkan Konten Secara Kondisional (Investment Calculator)

> **Sesuai video:** Section 5 · lecture 105 "Outputting Content Conditionally"

## Pengantar

Aplikasi hampir selesai, tetapi masih ada kekurangan. Bila kita memasukkan **durasi negatif**, atau durasi **0**, aplikasi **crash** dengan pesan error. (Investasi negatif bisa diterima karena bisa dipakai menghitung perubahan kewajiban, tetapi crash tidak.) Lebih baik tampil pesan error di bawah area input agar pengguna mudah mengubah inputnya.

## Tampilkan `Results` hanya bila input valid

Hasil hanya boleh tampil jika input valid. Di `App`, turunkan informasi validitas dari state, tepat di bawah state agar nilai-nilai terkait berdekatan:

```jsx
const inputIsValid = userInput.duration >= 1;
```

`inputIsValid` bernilai `true` bila durasi minimal 1; 0 dan negatif tidak valid. Hanya durasi yang diwajibkan positif; nilai lain boleh negatif (kamu bisa menambah validasi untuk input lain bila mau).

Lalu tampilkan secara kondisional memakai operator `&&`:

```jsx
return (
  <>
    <Header />
    <UserInput userInput={userInput} onChange={handleChange} />
    {!inputIsValid && <p className="center">Please enter a duration greater than zero.</p>}
    {inputIsValid && <Results input={userInput} />}
  </>
);
```

Paragraf memakai kelas `center` (didefinisikan di `index.css`) supaya tampil rapi. (Bisa juga memakai ternary.)

**Hasil:** tabel tetap tampil dan dihitung ulang dinamis saat input diubah; durasi 1 masih berfungsi; durasi 0 atau negatif **menampilkan pesan error** bukan crash; kembali ke angka positif, tabel muncul lagi. Itulah aplikasi yang selesai.

## Output

Durasi 0 (`/?demo=bab04-investment&duration=0`):

![Pesan error untuk durasi 0](../../assets/img/bab04-inv-error.png)

## Ringkasan

- Turunkan `inputIsValid` dari state dan pakai untuk merender bersyarat.
- Tampilkan pesan bila tidak valid, tabel bila valid.
