# Style Inline Dinamis & Bersyarat

> **Sesuai video:** Section 6 · lecture 111 "Dynamic & Conditional Inline Styles"

## Pengantar

Gaya sering harus berubah mengikuti data, misalnya input yang tidak valid. Dengan inline style ini mudah: nilai properti tinggal dihitung dengan **ternary**.

## Langkahnya

Di `AuthInputs`, baris yang menambahkan class `invalid` pada input dikomentari dulu, lalu diganti dengan `style`:

```jsx
          <input
            type="email"
            style={{
              backgroundColor: emailNotValid ? '#fed2d2' : '#d6d3d1',
            }}
            onChange={(event) => handleInputChange('email', event.target.value)}
          />
```

- Kondisinya adalah `emailNotValid`, berisi `true` atau `false`.
- Bila `true`, latar memakai warna kemerahan; bila `false`, warna abu-abu terang bawaan. Nilai bawaan perlu ditulis di cabang *else*.

**Output** setelah *Sign In* ditekan dengan input kosong:

![Hanya latar input email yang memerah](../../assets/img/bab05-inline-invalid.png)

Hanya **latar input email** yang berubah. Label, garis tepi, dan input password tidak, karena tiap elemen harus diberi style sendiri. Instruktur sengaja tidak mengulanginya untuk password: inline style cenderung menimbulkan banyak duplikasi dan memasukkan semua CSS ke dalam JSX. Langkah berikutnya adalah class CSS bersyarat.

!!! note "Latihan"
    Setelah lecture ini ada *Coding Exercise 17: Dynamic Styling with Inline Styles*. Latihan tidak memiliki transkrip sehingga isinya tidak dibahas di sini.

## Ringkasan

- `style={{ prop: kondisi ? a : b }}` membuat gaya inline bersyarat.
- Praktis untuk kasus kecil, tetapi cepat berulang.
