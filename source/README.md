# Source Code Belajar React

Kode yang dipakai di materi. Tiap bab punya demo di `src/demos/<nama>/`.

```bash
npm install
npm run dev
```

Buka demo lewat query string `?demo=<nama>`:

| Demo | URL | Dipakai di |
|---|---|---|
| `bab01` | `/?demo=bab01` | Bab 1 (aplikasi tab React) |
| (statis) | `/vanilla/index.html` | Bab 1 (versi JavaScript murni) |
| `bab02` | `/?demo=bab02&topic=variabel` | Bab 2 (topik: import-export, variabel, operator, fungsi, arrow, objek, array, destructuring, spread, control, fungsi-nilai, nested, reference) |
| (statis) | `/bab02/halaman.html`, `/bab02/dom.html` | Bab 2 |
| `bab03` | `/?demo=bab03` | Bab 3 (aplikasi akhir) |
| `bab03-steps` | `/?demo=bab03-steps&step=jsx` | Bab 3 (tiap tahap; step: jsx, header, dynamic, props, children, event, wrong, state, derived, conditional, styling, list) |
| `bab04` | `/?demo=bab04` | Bab 4 (Tic-Tac-Toe akhir) |
| `bab04-steps` | `/?demo=bab04-steps&step=fragment` | Bab 4 (konsep; step: createelement, fragment, props-lost, props-forward, slots, dyntype, default, assets) |
| `bab04-game` | `/?demo=bab04-game&stage=lifting` | Bab 4 (tahap game; stage: isolation, bound, board, lifting) |
| `bab04-investment` | `/?demo=bab04-investment` | Bab 4 (Investment Calculator; `&bug=1` memperlihatkan bug string, `&duration=0` memperlihatkan pesan error) |
| `bab05-css` | `/?demo=bab05-css&step=scope` | Bab 5 (vanilla CSS; step: scope, and) |
| `bab05-inline` | `/?demo=bab05-inline` | Bab 5 (inline style) |
| `bab05-module` | `/?demo=bab05-module` | Bab 5 (CSS Modules) |
| `bab05-styled` | `/?demo=bab05-styled&step=intro` | Bab 5 (Styled Components; step: intro, flexible, builtin, dynamic) |
| `bab05-tailwind` | `/?demo=bab05-tailwind` | Bab 5 (Tailwind) |
| `bab06` | `/?demo=bab06&step=crash` | Bab 6 (Investment Calculator berbug; step: crash, string, global (+`&strict=1`); tanpa step = sudah diperbaiki) |
| `bab07` | `/?demo=bab07&step=name-state` | Bab 7 (Timer Challenge; step: name-state, name-ref, ref-only, ref-crash, static, timeout, let-inside, let-outside, timer-ref, dialog-open, forward; tanpa step = akhir) |
| `bab08` | `/?demo=bab08&step=drilling` | Bab 8 (toko: Context + useReducer; step: drilling, composition, no-value, empty-value, state-value, consumer, reducer-stub; tanpa step = akhir) |
| `bab09` | `/?demo=bab09&step=cleanup` | Bab 9 (PlacePicker: useEffect; step: loop, redundant, open-prop, in-render, empty-deps, esc, no-cleanup, cleanup, function-deps, use-callback, interval-no-cleanup, interval; tanpa step = akhir). Lokasi disimulasikan |
| `bab10` | `/?demo=bab10&step=memo` | Bab 10 (Counter *Behind The Scenes* + panel log/DOM; step: start, memo, structure, memo-button, usecallback, usememo, history-index, history-id, reset-effect, batch-stale, batch-wrong, batch-fn; tanpa step = akhir) |
| `bab11` | `/?demo=bab11&step=get` | Bab 11 (PlacePicker + HTTP; jalankan juga `npm run server:bab11`; step: start, loop, no-image, get, loading (+`&delay=30000`), error, sorted, put-wrong, put, rollback, delete; tanpa step = akhir) |
| `bab12` | `/?demo=bab12` | Bab 12 (custom hook `useFetch`; jalankan juga `npm run server:bab11`; step: start, no-initial, hook, expose, no-sort, error, inline; tanpa step = akhir) |
| `bab13` | `/?demo=bab13&step=useinput` | Bab 13 / Section 17 (Login & Signup; berkas resmi kursus per tahap; step: native, prevent, state, refs, formdata, reset-type, reset-state, reset-target, keystroke, blur, submission, builtin, mixed, input, outsource, useinput; tanpa step = useinput). `reset-*` dan `native` dibuat khusus untuk buku ini |
| `bab13b` | `/?demo=bab13b&step=optimistic` | Bab 13 / Section 18 (Form Actions; step Signup: action, validation, actionstate, basics; step OpinionBoard: opinion-start, practice, async, status, multiple, pending, optimistic (+`&fail=1`); jalankan juga `npm run server:bab13`, opsional `DELAY=4000`; tanpa step = optimistic). Backend tiruan di memori, port 3000 (bentrok dengan `server:bab11`) |
| `bab14` | `/?demo=bab14&step=s12` | Bab 14 / Section 20 (Redux dasar; berkas resmi kursus per tahap; step: s02 providing-store, s03 baca data, s04 dispatch, s05 (`s05c` = versi class + `connect`), s06 payload, s07 banyak properti state, s08 state benar, s09 Redux Toolkit, s10 banyak slice, s11 baca & dispatch, s12 selesai; tanpa step = s12). Panel di bawah halaman adalah tambahan buku ini (state + log dispatch tingkat atas). Contoh Node tanpa React: `node redux-demo/redux-demo-1.cjs`, `-2.cjs`, `-error.cjs` |
| `bab14b` | `/?demo=bab14b&step=s06` | Bab 14 / Section 21 (Advanced Redux; keranjang belanja; step: s02 latihan, s03 useEffect, s04 notifikasi HTTP, s05 thunk, s06 selesai (+`&fail` untuk memutus path, meniru ".json" dihapus), `sz` = contoh suboptimal lecture 333; jalankan juga `npm run server:bab14`, opsional `DELAY=3000`; tanpa step = s06). Pengganti Firebase: server tiruan port 3001 |
| `bab15` | `/bab15/s14/` (path, bukan `?demo=`) | Bab 15 / Section 22 (dasar React Router v6; tahap resmi `21 Routing`: s02 route-setup, s03 alt-route, s04 links, s05 layout, s06 error, s07 navlink, s08 navigate, s09 dynamic, s10 abs/rel, s11 index, s13 latihan, s14 solusi; tanpa tahap = s14). Jalankan `/bab15/<tahap>/products`, dst. `basename` per tahap dipasang oleh `src/demos/rr.js` |
| `bab15b` | `/bab15b/s32/events` | Bab 15 / Section 22 (aplikasi acara; s12 awal, s15–s32: loader, error, dynamic, action, fetcher, defer; tanpa tahap = s32). Jalankan juga `npm run server:bab15` (port 8080; env `DELAY`, `POST_DELAY`, `FAIL`). Patch kecil: s18 (indikator loading diaktifkan), s24/s25 (impor `Form`), s30–s32 (pesan newsletter di halaman, bukan `alert`) |
| `bab16` | `/bab16/s09/events` (path, bukan `?demo=`) | Bab 16 / Section 23 (autentikasi token; tahap resmi `22 Authentication`: s02 setup, s03 query param, s04 signup, s05 token, s06 logout, s07 UI, s08 proteksi route, s09 selesai; tanpa tahap = s09). Jalankan `npm run server:bab16` (port 8080, bentrok dengan `server:bab15`; env `TOKEN_TTL` = umur token server dalam detik). Backend tiruan: JWT dengan `node:crypto`, scrypt, data di memori |
| `bab17` | `/bab17/s02/` (path, bukan `?demo=`) | Bab 17 / Section 24 (blog; s01 tanpa lazy loading, s02 dengan `lazy`/`Suspense`/`import()`; tanpa tahap = s02). Jalankan `npm run server:bab17` (API tiruan port 3002, 10 post contoh buatan buku). Uji hasil build: `node server/spa-server.js <dist> 5180` (biasa) dan `SPA=1 node server/spa-server.js <dist> 5181` (fallback ke index.html); script `npm run serve:dist` |
| `bab18` | `/bab18/s11/events` (path, bukan `?demo=`) | Bab 18 / Section 25 (TanStack Query v5; tahap resmi `24 React Query`: s01 awal, s02 useQuery, s03 config, s04 enabled, s05 useMutation, s06 gambar, s07 onSuccess+invalidate, s08 tantangan, s09 solusi+refetchType, s10 optimistic, s11 selesai (loader/action, useIsFetching); `s99` buatan buku = s09 tanpa `refetchType`; tanpa tahap = s11). Jalankan `npm run server:bab18` (port 3000, bentrok dengan `server:bab11`/`server:bab13`; env `EVENTS_DELAY`, `FAIL_IMAGES=1`; data di memori). Backend Express kursus ditulis ulang tanpa dependensi |
| `bab19` | (proyek Next.js terpisah: `next-demos/bab19`) | Bab 19 / Section 26 lecture 428–436 (dasar Next.js App Router; tahap resmi `04-configuring-dynamic-routes`, Next 15 + React 19). Jalankan `cd next-demos/bab19 && npm install && npm run dev` (port 3100); rute `/`, `/about`, `/blog`, `/blog/<slug>`. Patch: `await params`, `console.log('executing')` |
