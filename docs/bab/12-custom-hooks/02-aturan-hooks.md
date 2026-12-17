# Aturan Hooks

> **Sesuai video:** Section 16 · lecture 246 (Revisiting the "Rules of Hooks" & Why To Use Hooks), bagian pertama.

## Pengantar

Hook adalah fungsi khusus React yang namanya diawali `use`. React mengenali state dan effect dari **urutan pemanggilannya**, sehingga ada aturan yang wajib dipatuhi. Custom hook juga terikat aturan ini.

## Dua aturan

**1. Hook hanya dipanggil di dalam fungsi komponen, atau di dalam hook lain.**

Bagian "atau di dalam hook lain" penting: inilah yang memungkinkan kita membuat custom hook.

**2. Hook tidak boleh bersarang** di dalam `if`, fungsi lain, atau loop. Panggil di level teratas.

```jsx
function App() {
  const [a, setA] = useState();   // benar: level teratas

  if (a) {
    useState();                   // SALAH: di dalam if
  }

  useEffect(() => {
    useState();                   // SALAH: di dalam fungsi lain
  }, []);
}
```

Cuplikan di atas hanya ilustrasi larangan, jadi tidak dijalankan.

!!! note "Tambahan"
    React 19 punya `use()`, yang boleh dipanggil di dalam `if`. Ia pengecualian dan tidak dibahas di lecture ini.

## Ringkasan

- Hook dipanggil di komponen atau di hook lain.
- Panggil di level teratas, tidak di dalam `if`, loop, atau fungsi bersarang.
