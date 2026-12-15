# Alur Deploy

Gambaran jalur dari kode di komputermu sampai bisa dibuka di internet.


```mermaid
flowchart LR
    A[Kode sumber] --> B["npm run build"]
    B --> C["dist/ (file statis)"]
    C --> D[Hosting statis]
```
