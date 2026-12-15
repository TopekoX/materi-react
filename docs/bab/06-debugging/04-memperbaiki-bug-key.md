# Memperbaiki Bug `key`

Peringatan tentang `key` pada daftar adalah salah satu yang paling sering muncul. Sub-bab ini menjelaskan apa itu `key`, kenapa dibutuhkan, dan cara memperbaikinya.


```jsx
// Memicu peringatan di console
{items.map((item) => <li>{item}</li>)}

// Benar
{items.map((item) => <li key={item.id}>{item.name}</li>)}
```

**Tampilan di project** (`source/src/demos/bab06-key`). Versi tanpa `key` (`/?demo=bab06-key&mode=tanpa-key`): daftar tampil normal, tetapi React memberi peringatan. Panel di bawah daftar menampilkan peringatan yang benar-benar ditangkap dari console:

![Daftar tanpa key menghasilkan peringatan](../../assets/img/bab06-key-tanpa.png)

**Output console nyata:**

```text
Each child in a list should have a unique "key" prop.
```

Versi dengan `key` (`/?demo=bab06-key&mode=dengan-key`): tampilan sama, tanpa peringatan:

![Daftar dengan key tanpa peringatan](../../assets/img/bab06-key-dengan.png)

**Pembahasan:** `key` membantu React mengenali item mana yang ditambah, dihapus, atau dipindah. Tanpa `key` yang stabil, state komponen anak bisa tertukar. Gunakan id unik dari datamu; hindari indeks array jika urutan bisa berubah. (Demo di atas memakai indeks hanya karena daftarnya hanya bertambah di akhir.)
