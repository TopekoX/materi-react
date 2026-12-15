# Hindari State yang Beririsan!

> **Sesuai video:** Section 4 · lecture 83 "Avoid Intersecting States!"

## Pengantar

Sebelum mengerjakan kondisi menang atau mencegah tombol yang sama diklik berkali-kali, kita kerjakan **log** di bawah papan. Mengerjakannya juga memungkinkan kita memperbaiki struktur kode, karena kita sebenarnya **sedang di tepi menulis kode React yang kurang optimal**, apalagi bila akan menambah fitur.

## Komponen `Log`

Buat `Log.jsx` dengan komponen `Log` yang menampilkan `ol#log` berisi informasi giliran yang sudah dimainkan. Itu berarti kita butuh **array giliran dinamis** yang bertambah di setiap klik tombol. Informasi tombol mana yang diklik dibuat di `GameBoard`, jadi state harus **diangkat lagi ke `App`**, yang memiliki akses ke `GameBoard` maupun `Log` (impor `Log` dari `./components/Log.jsx`).

Pendekatan pertama yang tampak wajar: tambah state `gameTurns` di `App` dan di `handleSelectSquare` panggil `setGameTurns`.

## Berhenti sejenak

Apakah pendekatan itu masuk akal? Kita sebenarnya **sudah menyimpan informasi tentang giliran yang telah terjadi**, yaitu di state `gameBoard` di komponen `GameBoard`: kita memperbarui papan di setiap klik, jadi papan sudah mencerminkan giliran-giliran itu (kita tahu kotak mana diklik dan oleh pemain mana), hanya tidak tahu urutannya. Menambah state baru yang menyimpan **informasi yang hampir sama** dengan sedikit data tambahan adalah sesuatu yang **sebaiknya dihindari** developer React.

Itu tidak mudah dan perlu latihan, dan bukan akhir dunia bila kamu mengelola data sama di beberapa state, tetapi sebaiknya dihindari, dan di sini kita akan menghindarinya.

## Solusi: satu state, nilai lain diturunkan

Daripada punya state `gameBoard` di `GameBoard` **dan** `gameTurns`, lebih masuk akal **mengangkat state yang mengelola progres permainan** dari `GameBoard` ke `App`. Tapi yang diangkat bukan state papan, karena state itu tidak punya informasi **urutan klik** yang dibutuhkan log. Maka kita pakai state `gameTurns`, dan dari array giliran itu kita **turunkan** (derive) informasi yang dibutuhkan **log** maupun **papan**.

```mermaid
flowchart LR
    T["gameTurns (satu-satunya state)"] --> B[gameBoard turunan]
    T --> L[Log]
    T --> A[activePlayer turunan]
    T --> W[winner turunan]
```

Kode `GameBoard` lama (state `gameBoard`) dikomentari/dihapus; `activePlayerSymbol` tidak lagi dikirim dan `onSelectSquare` langsung dipakai sebagai `onClick`. Langkah berikutnya menyusun `gameTurns`.

## Ringkasan

- Jangan menyimpan data yang sama (atau hampir sama) di beberapa state.
- Pilih satu state yang cukup lengkap (di sini daftar giliran) dan turunkan sisanya.
