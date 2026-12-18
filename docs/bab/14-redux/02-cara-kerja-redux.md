# Cara Kerja Redux

> **Sesuai video:** Section 20 · lecture 305 (How Redux Works). Lecture 306 (*MUST READ: Redux createStore() is (not) deprecated*) berupa artikel tanpa transkrip, jadi isinya tidak dibahas di sini.

## Pengantar

Sebelum menulis kode, instruktur menjelaskan Redux dengan satu diagram: **store**, **subscription**, **reducer**, dan **action**. Memahami alur ini membuat kode di sub-bab berikutnya terasa masuk akal.

## Empat bagian utama

- **Satu store pusat.** Redux berpusat pada *tepat satu* penyimpanan data (state) untuk seluruh aplikasi: status autentikasi, tema, input yang ingin disimpan, dan seterusnya. Tidak boleh ada lebih dari satu store. Kedengarannya sulit dirawat, tetapi kita tidak mengelola seluruh isi store sekaligus, seperti terlihat nanti.
- **Subscription (membaca data).** Komponen **berlangganan** ke store. Ketika data berubah, store memberi tahu komponen, dan komponen mengambil bagian (*slice*) data yang ia butuhkan lalu memperbarui UI.
- **Reducer (mengubah data).** Aturan terpenting: **komponen tidak pernah langsung memanipulasi data store.** Tidak ada aliran data langsung ke arah itu. Perubahan dilakukan oleh **fungsi reducer**. Ini bukan hook `useReducer`; "reducer" hanyalah konsep umum: fungsi yang menerima masukan lalu menghasilkan keluaran baru (misalnya mereduksi daftar angka menjadi jumlahnya).
- **Action (pemicu).** Komponen **men-*dispatch* action**. Action hanyalah **objek JavaScript biasa** yang *menggambarkan* operasi yang diinginkan. Redux meneruskannya ke reducer, reducer membaca gambaran itu dan melakukan operasinya, lalu menghasilkan **state baru** yang menggantikan state lama di store. Ketika itu terjadi, komponen yang berlangganan diberi tahu dan memperbarui UI.

```mermaid
flowchart LR
    S[(Store<br/>satu-satunya)] -- subscription:<br/>data berubah --> C[Komponen]
    C -- dispatch --> A["Action<br/>{ type: '...' }"]
    A --> R[Reducer]
    R -- state baru<br/>menggantikan yang lama --> S
```

## Ringkasan

- Satu store untuk seluruh state aplikasi; komponen **berlangganan** untuk membaca.
- Komponen tidak mengubah store secara langsung; mereka **men-dispatch action** (objek biasa).
- **Reducer** membaca action dan mengembalikan state baru yang menggantikan state lama; komponen yang berlangganan lalu diperbarui.
