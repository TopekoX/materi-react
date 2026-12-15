# Jangan Terhubung Langsung ke Database

Sebelum menulis kode, pahami dulu arsitekturnya: kenapa React di browser tidak boleh langsung mengakses database, dan siapa yang menjadi perantaranya.


Kode React berjalan di browser dan **terlihat oleh siapa pun**. Jangan menaruh kredensial database di sana; komunikasi dilakukan lewat **API backend** (HTTP).

```mermaid
flowchart LR
    A[React di Browser] -- HTTP / JSON --> B[Backend API]
    B --> C[(Database)]
```
