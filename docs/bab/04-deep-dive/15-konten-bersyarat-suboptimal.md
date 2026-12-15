# Konten Bersyarat & Cara yang Kurang Optimal Memperbarui State

> **Sesuai video:** Section 4 · lecture 77 "Conditional Content & A Suboptimal Way Of Updating State"

## Pengantar

Setelah input bisa tampil, tujuan berikutnya: **mengisi input dengan nama pemain saat ini**, menghilangkan input dan menampilkan lagi nama saat Edit (Save) ditekan, dan membuat tombol menjadi **Save** selama mengedit.

## Teks tombol dinamis

Ganti teks tombol yang di-hard-code dengan nilai dinamis. Bisa lewat variabel (`btnCaption`, awalnya "Edit" dan diganti "Save" saat mengedit) atau ekspresi ternary langsung. Instruktur memilih ternary (kedua cara berfungsi):

```jsx
<button onClick={handleEditClick}>{isEditing ? 'Save' : 'Edit'}</button>
```

Bila `isEditing` benar (*truthy*) tombol berbunyi "Save", jika tidak "Edit".

## Mengisi input dengan nama saat ini

Pada elemen `input`, prop **`value`** menetapkan nilai yang ditampilkan di kolom input. Kita isi dengan nama dari props:

```jsx
playerName = <input type="text" required value={name} />;
```

Sekarang klik Edit membuat input berisi nama pemain, dengan styling dari CSS yang disediakan. Catatan: pada tahap ini kamu belum bisa mengubah isinya, dan itu dibahas di sub-bab "User Input & Two-Way Binding".

## Beralih buka-tutup: cara yang kurang optimal

Tombol saat ini selalu mengubah `isEditing` menjadi `true`. Yang diinginkan: **kebalikan dari nilai saat ini**. Cara pertama:

```jsx
function handleEditClick() {
  setIsEditing(isEditing ? false : true);
}
```

Berfungsi (mode edit bisa dibuka dan ditutup), tetapi ada beberapa kekurangan. Pertama, **terlalu rumit**: di JavaScript, kebalikan nilai boolean cukup dengan tanda seru:

```jsx
setIsEditing(!isEditing);
```

Hasilnya sama dan lebih ringkas, tetapi masih belum sempurna. Alasannya dijelaskan di sub-bab berikutnya.

## Ringkasan

- Ternary untuk teks tombol; `value` untuk mengisi input.
- `!isEditing` membalik boolean, tetapi masih belum cara terbaik memperbarui state berdasarkan state lama.
