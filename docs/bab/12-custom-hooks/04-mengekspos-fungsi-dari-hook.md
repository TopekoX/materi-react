# Mengekspos Fungsi dari Hook

Custom hook juga bisa mengembalikan fungsi, bukan hanya data, agar komponen dapat mengubah data yang dikelola hook.


`setData` ikut dikembalikan agar komponen bisa memodifikasi data (mis. optimistic update).

```mermaid
flowchart TD
    A[Komponen A] --> H1["useFetch → state sendiri"]
    B[Komponen B] --> H2["useFetch → state sendiri"]
```
