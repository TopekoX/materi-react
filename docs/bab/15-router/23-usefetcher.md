# useFetcher

> **Sesuai video:** Section 22 · lecture 379 (Behind-the-Scenes Work with useFetcher()).

## Pengantar

Nyaris selesai, tetapi ada fitur penting lagi. Instruktur menambah (lampiran lecture 379): tautan baru di navigasi utama, komponen **`NewsletterSignup`** (form dengan satu input email), halaman `Newsletter` (dengan `PageContent`) berisi action dummy yang membaca email, dan route `newsletter` sejajar dengan Home (dengan `newsletterAction`).

Masalahnya: form pendaftaran newsletter ada di **setiap halaman**, karena komponennya bagian dari navigasi utama. Kita ingin memicu `newsletterAction` setiap kali form dikirim. Jika memakai `Form` biasa, action yang terpicu adalah milik route aktif; kita harus menambahkan action ke semua route (duplikasi kode dan bentrok dengan action lain). Ini kasus yang umum, dan ada solusinya: **`useFetcher`**.

## Fetcher

```jsx
import { useFetcher } from 'react-router-dom';

function NewsletterSignup() {
  const fetcher = useFetcher();
  const { data, state } = fetcher;

  useEffect(() => {
    if (state === 'idle' && data && data.message) {
      window.alert(data.message);
    }
  }, [data, state]);

  return (
    <fetcher.Form method='post' action='/newsletter' className={classes.newsletter}>
      <input type='email' placeholder='Sign up for newsletter...' aria-label='Sign up for newsletter' />
      <button>Sign up</button>
    </fetcher.Form>
  );
}
```

Penjelasan:

- `useFetcher()` mengembalikan objek berisi banyak properti dan method, di antaranya **komponen `Form` berbeda** (`fetcher.Form`) dan fungsi `submit` yang berbeda dari milik `useSubmit`.
- **`fetcher.Form` tetap memicu sebuah action, tetapi tidak memulai transisi route.** Fetcher dipakai bila Anda ingin memicu action, atau loader lewat method `load`, **tanpa berpindah** ke halaman milik action/loader itu.
- Prop **`action='/newsletter'`** menunjuk action route newsletter, tetapi komponen halaman route itu tidak dimuat.
- Perbedaannya didemonstrasikan: dengan `Form` biasa, dari halaman Events, mengirim email membawa kita ke halaman Newsletter. Dengan `fetcher.Form`, kita tetap di Events.
- Karena tidak ada transisi, tidak ada umpan balik otomatis. Objek fetcher menyediakan:
  - **`data`**: data yang dikembalikan action/loader yang dipicu (action newsletter mengembalikan objek dengan `message`),
  - **`state`**: `idle`, `loading`, atau `submitting`, seperti `useNavigation`, tetapi mencerminkan pekerjaan fetcher di belakang layar, bukan transisi route.
- Di sini `useEffect` memantau `data` dan `state`: bila `state` sudah `idle` dan ada `data.message`, tampilkan pesan lewat `window.alert` (instruktur menyebut `data.message` boleh juga langsung ditampilkan di UI).

Hasilnya: mengirim email dari halaman mana pun memicu action newsletter dan menampilkan pesan, tanpa berpindah halaman. `useFetcher` cocok untuk komponen yang dipakai bersama atau berulang di satu halaman dan hanya perlu mengirim/mengambil data di belakang layar.

### Output nyata

Dari halaman Events, email dikirim lewat `fetcher.Form`; URL tetap `/events` dan pesan dari action ditampilkan:

![useFetcher tanpa berpindah halaman](../../assets/img/bab15b-fetcher.png)

> Demo: `/bab15b/s30/events`. Di demo pesan ditampilkan di halaman (bukan `alert`) supaya bisa difoto; kode resmi tahap `s30` memakai `window.alert`. Tahap `s29` memuat kode newsletter yang disiapkan instruktur dengan `Form` biasa.

## Ringkasan

- `useFetcher` memicu action atau loader tanpa transisi route.
- `fetcher.Form` + `action="/path"` menunjuk action route lain; `fetcher.data` dan `fetcher.state` melaporkan hasilnya.
- Cocok untuk form yang muncul di banyak halaman, seperti pendaftaran newsletter.
