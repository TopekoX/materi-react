# Cara Kerja Redux

Redux punya tiga bagian utama: store, action, dan reducer. Alurnya dijelaskan sederhana dengan diagram.


```mermaid
flowchart LR
    C[Komponen] -- dispatch(action) --> R[Reducer]
    R -- state baru --> S[(Store)]
    S -- subscribe / useSelector --> C
```

Tiga konsep: **store** (data), **action** (deskripsi perubahan), **reducer** (fungsi murni penghitung state baru).
