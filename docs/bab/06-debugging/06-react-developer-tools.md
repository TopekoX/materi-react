# React Developer Tools

React Developer Tools adalah ekstensi browser yang membuatmu bisa melihat komponen, props, dan state secara langsung, seperti membuka kap mesin mobil.


Pasang ekstensi **React Developer Tools** (Chrome/Firefox). Setelah terpasang, DevTools browser mendapat dua tab baru:

- **Components:** menampilkan pohon komponen. Klik sebuah komponen untuk melihat **props**, **state**, dan hooks-nya; state bisa diedit langsung untuk bereksperimen.
- **Profiler:** merekam render. Tekan rekam, lakukan interaksi, lalu lihat komponen mana yang dirender dan berapa lama.

Contoh cara memakainya pada demo di atas:

1. Buka `/?demo=bab06&mode=fixed`.
2. Buka DevTools → tab **Components** → pilih `ShoppingList`.
3. Pada panel kanan, hook `State` menampilkan `["Apel"]`. Klik tombol "Tambah Jeruk" dan lihat nilainya berubah menjadi `["Apel","Jeruk"]`.
4. Pada versi bug, nilai di panel akan **berubah** (karena array dimutasi) padahal layar tidak: petunjuk bahwa render tidak terjadi.
