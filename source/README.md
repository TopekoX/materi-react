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
