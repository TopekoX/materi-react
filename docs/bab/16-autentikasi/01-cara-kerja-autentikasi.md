# Cara Kerja Autentikasi

Pahami dulu alurnya: apa itu token dan bagaimana server dan aplikasi bekerja sama membuktikan siapa pengguna.


Backend memverifikasi kredensial lalu mengembalikan **token** (mis. JWT). Frontend menyimpan token dan mengirimnya di setiap request yang dilindungi.

```mermaid
sequenceDiagram
    participant U as User
    participant F as React
    participant B as Backend
    U->>F: isi email & password
    F->>B: POST /login
    B-->>F: token (JWT)
    F->>F: simpan token (localStorage)
    F->>B: GET /data + Authorization: Bearer token
    B-->>F: data (jika token valid)
```
