# Redux & Redux Toolkit

> **Sesuai video:** Section 20 (Diving into Redux, lecture 302–325) dan Section 21 (Advanced Redux, lecture 326–341).

## Pengantar

Sepanjang kursus, state dikelola dengan `useState`, `useReducer`, dan React Context. Pada aplikasi yang sangat besar, state yang dipakai banyak komponen bisa merepotkan. **Redux** adalah library pihak ketiga untuk mengelola state lintas komponen atau satu aplikasi penuh, dengan menaruhnya di **satu store pusat**. Instruktur menegaskan Redux bukan wajib: kadang React Context sudah cukup, dan memakai Redux berarti menambah satu library ke aplikasi.

Bab ini mengikuti dua section kursus:

- **Section 20**: apa itu Redux dan kenapa dipakai, cara kerjanya (store, reducer, action, subscription), contoh murni Node.js tanpa React, menyambungkannya ke React dengan `react-redux` (`Provider`, `useSelector`, `useDispatch`, `connect` untuk komponen class), payload action, aturan *jangan mutasi state*, lalu **Redux Toolkit** (`createSlice`, `configureStore`, banyak slice).
- **Section 21**: kode asinkron dan *side effect* dengan Redux (HTTP request ke backend, status loading/sukses/galat), dua tempat menaruh logika (komponen dengan `useEffect`, atau *action creator thunk*), dan Redux DevTools.

## Cara menjalankan demo bab ini

Demo memakai berkas resmi kursus (`academind/react-complete-guide-course-resources`, folder `19 Redux Basics` dan `20 Advanced Redux`) pada tiap tahapnya.

```bash
cd source
npm install
npm run dev -- --port 5173 --strictPort
# Section 20:  http://localhost:5173/?demo=bab14&step=<s02..s12>
# Section 21:  http://localhost:5173/?demo=bab14b&step=<s02..s06|sz>
# Section 21 butuh backend tiruan (pengganti Firebase), di terminal lain:
npm run server:bab14
```

Contoh Redux tanpa React (lecture 307–308) dijalankan dengan Node:

```bash
node redux-demo/redux-demo-2.cjs
```

Daftar `step` ada di `source/README.md`.

## Hal yang berbeda dari video (catatan jujur)

- **Versi paket.** Video memakai Redux/React Redux/Redux Toolkit versi lama; demo ini memakai Redux 5, React Redux 9, dan Redux Toolkit 2 dengan React 19. Kode kursus resmi pada tiap tahap tetap dipakai apa adanya; di Redux 5 `createStore` ditandai *deprecated* oleh pustakanya (tetap berfungsi, dan Redux Toolkit disarankan; lecture 306 di kurikulum membahas hal ini, tetapi berupa artikel tanpa transkrip sehingga tidak saya uraikan isinya).
- **Panel di bawah halaman demo** (state Redux dan log action) adalah **tambahan buku ini**, bukan bagian kode kursus. Log hanya mencatat `dispatch` tingkat atas; action yang di-dispatch **di dalam** thunk tidak tercatat, tetapi dampaknya terlihat pada state.
- **Firebase diganti server tiruan lokal** (`npm run server:bab14`), karena URL Firebase milik instruktur tidak dapat dipakai. Tingkah lakunya dibuat meniru Firebase seperlunya (lihat sub-bab Mengambil Data).
- **Redux DevTools** adalah ekstensi browser. Saya tidak menjalankannya, jadi sub-bab itu hanya berdasarkan penjelasan di video, tanpa screenshot.

## Sub-bab

**Section 20: Redux dasar**

- [Kenapa Redux?](01-kenapa-redux.md)
- [Cara Kerja Redux](02-cara-kerja-redux.md)
- [Konsep Inti Redux di Node](03-konsep-inti-di-node.md)
- [Store untuk Aplikasi React](04-store-untuk-react.md)
- [Menyediakan Store](05-menyediakan-store.md)
- [Membaca Data dengan useSelector](06-useselector.md)
- [Dispatch Action dengan useDispatch](07-usedispatch.md)
- [Komponen Class dan connect](08-class-based-connect.md)
- [Payload pada Action](09-payload-action.md)
- [Banyak Properti State](10-banyak-properti-state.md)
- [Memperlakukan State dengan Benar](11-state-secara-benar.md)
- [Masalah Redux dan Pengenalan Redux Toolkit](12-masalah-dan-redux-toolkit.md)
- [createSlice](13-createslice.md)
- [configureStore](14-configurestore.md)
- [Action Creator Otomatis](15-action-creator-otomatis.md)
- [Banyak Slice](16-banyak-slice.md)
- [Membaca dan Dispatch dari Slice Baru](17-membaca-dari-slice-baru.md)
- [Memecah Kode Store dan Ringkasan](18-memecah-kode-store.md)

**Section 21: Advanced Redux**

- [Redux dan Side Effect](19-redux-dan-side-effect.md)
- [Latihan: Slice UI](20-latihan-slice-ui.md)
- [Latihan: Slice Keranjang](21-latihan-slice-keranjang.md)
- [Redux dan Kode Asinkron](22-redux-dan-kode-async.md)
- [Di Mana Menaruh Logika?](23-di-mana-menaruh-logika.md)
- [useEffect dengan Redux](24-useeffect-dengan-redux.md)
- [Status HTTP dan Feedback](25-status-http-dan-feedback.md)
- [Action Creator Thunk](26-action-creator-thunk.md)
- [Mengambil Data](27-mengambil-data.md)
- [Redux DevTools dan Ringkasan](28-redux-devtools.md)
- [Kode Lengkap](29-kode-lengkap.md)
