# Membuat Proyek React

Untuk menulis React kamu butuh sebuah **proyek**, yaitu folder berisi file-file dasar dan alat bantu yang sudah dikonfigurasi. Ibaratnya seperti dapur siap pakai: kamu tinggal memasak. Ada dua cara membuatnya: lewat browser (tanpa instalasi) atau di komputermu sendiri (lebih fleksibel). Di sini dijelaskan keduanya, termasuk arti setiap perintah yang diketik.


Untuk menulis kode React kamu butuh sebuah **proyek**. Ada dua cara umum.

## Cara 1: CodeSandbox (tanpa instalasi)

Ketik **`react.new`** di address bar browser lalu tekan Enter. Workspace React baru dibuat di **CodeSandbox**: editor kode dan preview yang berjalan sepenuhnya di browser.

- Kelebihan: cepat, tanpa instalasi, cocok jika komputermu tidak mengizinkan install software (mis. komputer kantor tanpa hak administrator).
- Semua sudah dikonfigurasi, jadi tidak perlu `npm install` atau `npm run dev`.

## Cara 2: Proyek lokal dengan Vite

Keuntungannya: kamu bisa mengatur proyek sesuai kebutuhan dan memakai editor favorit.

**Kebutuhan:**

- **Node.js** dari nodejs.org (versi LTS atau terbaru). Kamu tidak akan menulis kode Node.js, tetapi tool seperti Vite berjalan di atasnya.
- Editor kode, mis. **Visual Studio Code** (gratis, tersedia untuk semua sistem operasi). Kamu bisa menambah ekstensi untuk mempermudah pekerjaan.

**Langkah 1 — Buat proyek**

```bash
npm create vite@latest
```

**Pembahasan:**

- `npm` adalah package manager yang ikut terpasang bersama Node.js.
- `create vite@latest` menjalankan *generator proyek* Vite versi terbaru.
- Terminal akan mengajukan pertanyaan (nama proyek, framework, varian bahasa). Pilih **React**. Hasilnya adalah folder proyek yang bisa dibuka di VS Code.
- Alternatif lama untuk tujuan yang sama adalah *Create React App*.

**Langkah 2 — Pasang dependensi**

```bash
cd nama-proyek
npm install
```

**Pembahasan:**

- `cd nama-proyek` masuk ke folder proyek.
- `npm install` membaca daftar paket di `package.json` lalu mengunduhnya ke folder `node_modules`, termasuk library React. Perintah ini dijalankan **sekali** setelah proyek dibuat (atau setelah menambah paket).

**Langkah 3 — Jalankan development server**

```bash
npm run dev
```

**Output (terminal)**, hasil nyata saat menjalankan `npm run dev` di folder `source/`:

```text
> belajar-react-source@1.0.0 dev
> vite --port 5173 --strictPort
  VITE v6.4.6  ready in 161 ms
  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
8:54:47 PM [vite] (client) page reload public/bab02/halaman.html
8:54:47 PM [vite] (client) page reload public/vanilla/index.html
8:54:47 PM [vite] (client) page reload public/bab02/dom.html
```

**Pembahasan:**

- Menjalankan **server pengembangan** dan memberi alamat lokal (biasanya `http://localhost:5173`) untuk membuka preview.
- Server memantau file kodemu. Tiap kali kamu menyimpan perubahan, preview **diperbarui otomatis**.
- Biarkan proses ini berjalan selama bekerja. Setelah selesai, hentikan dengan `Ctrl + C`, lalu jalankan lagi saat ingin melanjutkan.

```mermaid
flowchart TD
    A{Mau pakai apa?} -->|Cepat, tanpa instal| B[react.new / CodeSandbox]
    A -->|Kontrol penuh| C[Install Node.js + VS Code]
    C --> D["npm create vite@latest"]
    D --> E[npm install]
    E --> F[npm run dev]
    F --> G[Buka preview di browser]
    B --> G
```
