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
| `bab05-*` | `/?demo=bab05-css` | Bab 5 (scope, css, inline, module, tailwind) |
| `bab06` | `/?demo=bab06&mode=bug` | Bab 6 (mode: bug, fixed; tambah `&strict=1` untuk StrictMode) |
| `bab06-error` | `/?demo=bab06-error` | Bab 6 (pesan error) |
| `bab06-key` | `/?demo=bab06-key&mode=tanpa-key` | Bab 6 (peringatan key) |
| `bab06-strict` | `/?demo=bab06-strict&strict=1` | Bab 6 (StrictMode) |
| `bab07` | `/?demo=bab07` | Bab 7 (Timer Challenge lengkap) |
| `bab07-player` | `/?demo=bab07-player&mode=ref` | Bab 7 (mode: ref, state) |
| `bab07-steps` | `/?demo=bab07-steps&step=timer-bug` | Bab 7 (step: timer-bug, timer-ref, dialog-plain) |
| `bab08` | `/?demo=bab08` | Bab 8 (Toko Mini: Context + useReducer) |
| `bab08-steps` | `/?demo=bab08-steps&step=reducer` | Bab 8 (step: drilling, context-default, provider-state, consume, reducer) |
| `bab09` | `/?demo=bab09` | Bab 9 (Tempat Impian: useEffect). Lokasi disimulasikan |
| `bab09-steps` | `/?demo=bab09-steps&step=deps` | Bab 9 (step: loop, basic, noeffect, deps, cleanup, callback, progress) |
| `bab10` | `/?demo=bab10` | Bab 10 (Counter teroptimasi + penghitung render) |
| `bab10-steps` | `/?demo=bab10-steps&step=memo` | Bab 10 (step: render, profiler, memo, structure-bad, structure-good, usememo, key-tanpa, key-dengan) |
