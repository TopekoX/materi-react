# Cara React Merender

## Pengantar

Sebelum mengoptimalkan, kita harus paham **bagaimana React menggambar layar**. Banyak pemula mengira: *"Kalau state berubah, hanya bagian yang berubah yang digambar ulang."* Kenyataannya sedikit berbeda, dan perbedaan itu menjadi dasar semua teknik optimasi di bab ini.

Dua istilah yang sering tertukar:

- **Render** (di React): React **memanggil fungsi komponen** untuk mendapatkan JSX terbaru.
- **Update DOM**: React benar-benar mengubah elemen di halaman browser.

Render murah dan sering; update DOM mahal, dan React hanya melakukannya bila ada perbedaan. Optimasi yang kita bahas mengurangi render yang **tidak perlu**.

## Alur merender

1. State atau props sebuah komponen berubah.
2. React memanggil fungsi komponen itu → mendapat JSX baru.
3. React membangun **Virtual DOM** (gambaran ringan dari DOM dalam bentuk objek JavaScript).
4. Membandingkannya (*diffing*) dengan Virtual DOM sebelumnya.
5. **Hanya perbedaan** diterapkan ke DOM asli.

```mermaid
flowchart LR
    S[State / props berubah] --> F[Panggil fungsi komponen]
    F --> V[Virtual DOM baru]
    V --> D{Bandingkan dengan yang lama}
    D -->|beda| R[Update DOM asli]
    D -->|sama| N[DOM tidak disentuh]
```

## Aturan penting: anak ikut dirender

Ketika sebuah komponen dirender, **semua komponen anaknya ikut dirender**, walaupun props anak itu tidak berubah. Inilah perilaku bawaan React.

## Kode (bukti)

```jsx
function Child({ name }) {
  bump(name);               // mencatat: komponen ini dirender sekali lagi
  return <span className="chip">{name}</span>;
}

function RenderDemo() {
  const [n, setN] = useState(0);
  bump('Induk');
  return (
    <>
      <button onClick={() => setN((x) => x + 1)}>Ubah state induk</button>
      <Child name="Anak A" />
      <Child name="Anak B" />
    </>
  );
}
```

## Pembahasan

- **`bump(nama)`.** Fungsi bantu demo (`source/src/demos/bab10/counts.jsx`) yang menambah penghitung di sebuah objek **di luar React**, sehingga pencatatan tidak memicu render.
- **`bump` dipanggil di badan komponen.** Badan fungsi komponen berjalan setiap kali komponen dirender, jadi jumlah panggilan = jumlah render.
- **`Child` tidak menerima state induk.** Satu-satunya props-nya adalah `name` yang selalu sama ("Anak A", "Anak B"). Harapan naif: tidak ada alasan untuk dirender ulang.
- **`setN`.** Mengubah state **induk** saja.

## Output nyata

Tombol *Ubah state induk* ditekan 3 kali (`/?demo=bab10-steps&step=render`):

![Induk dan kedua anak sama-sama 4 render](../../assets/img/bab10-render.png)

```text
Induk   : 4
Anak A  : 4
Anak B  : 4
```

Induk dirender 4 kali (1 awal + 3 perubahan), dan **kedua anak juga 4 kali**, padahal props mereka tidak berubah satu pun. Hasil akhir di DOM tetap sama (tidak ada perbedaan untuk diterapkan), tetapi fungsi komponen sudah dijalankan.

## Apakah ini masalah?

Biasanya **bukan**. Render itu cepat, dan React cukup efisien. Masalah muncul hanya jika komponen anak:

- **berat** (banyak perhitungan atau ribuan elemen), atau
- **sangat banyak** dan dirender sangat sering (misalnya setiap ketukan keyboard).

Prinsipnya: **ukur dulu, optimasi kemudian.** Itulah isi sub-bab selanjutnya.

## Ringkasan

- Render = memanggil fungsi komponen; Update DOM = mengubah halaman nyata.
- Render induk otomatis merender semua anaknya.
- Render yang berlebih hanya jadi masalah bila komponen berat atau sangat banyak.
