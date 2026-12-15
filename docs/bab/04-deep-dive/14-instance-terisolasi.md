# Instance Komponen Bekerja Terisolasi

> **Sesuai video:** Section 4 · lecture 76 "Component Instances Work In Isolation!"

## Pengantar

Sebelum melanjutkan komponen `Player`, ada satu hal penting yang perlu ditunjukkan. Muat ulang aplikasi lalu klik **Edit** pada pemain pertama: input tampil di sana, tetapi komponen `Player` yang **lain tidak berubah**, tetap menampilkan nama.

## Apa yang terjadi?

Kita memakai komponen `Player` yang sama dua kali. Tetapi setiap kali kamu memakai atau memakai ulang sebuah komponen, **React membuat sebuah instance baru yang terisolasi**. Walau kedua pemain memakai komponen yang sama, mereka bekerja **sepenuhnya terpisah**. Jika state di instance pertama berubah, instance kedua **tidak peduli dan bahkan tidak tahu**. Ada logika yang sama dipakai bersama, tetapi setiap instance menjalankannya sendiri-sendiri, dengan state-nya sendiri.

Ini fitur React yang sangat penting dan salah satu yang paling kuat. Isolasi memungkinkan kita membuat komponen reusable yang kompleks tanpa saling mengganggu. Bayangkan klik Edit di satu pemain malah mengedit pemain kedua: konsep komponen jadi tidak berguna. Untungnya, React tidak berperilaku seperti itu.

```mermaid
flowchart LR
    A["Komponen Player (satu definisi)"] --> B["Instance 1: isEditing = true"]
    A --> C["Instance 2: isEditing = false"]
```

## Output

Pemain 1 sedang diedit (input tampil), sedangkan pemain 2 tetap menampilkan nama (`/?demo=bab04-game&stage=isolation`, setelah menekan Edit pada pemain pertama):

![Hanya satu instance yang berubah](../../assets/img/bab04-g-edit.png)

## Ringkasan

- Setiap penggunaan komponen membuat instance terpisah dengan state sendiri.
- Isolasi inilah yang membuat komponen reusable aman dipakai berkali-kali.
