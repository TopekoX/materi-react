# Form & Input Pengguna

> **Sesuai video:** Section 17 (Working with Forms & User Input) dan Section 18 (Handling Forms via Form Actions).

## Pengantar

Apa pun aplikasi web yang Anda buat, cepat atau lambat Anda harus menerima masukan dari pengguna: login, pendaftaran, pencarian, kolom komentar. Semua itu adalah **form**. Instruktur menekankan bahwa form tampak sederhana tetapi punya bagian yang licin, terutama **validasi**.

Bab ini mengikuti dua section kursus:

- **Section 17**: menangani submit form dengan `onSubmit`, tiga cara mengambil nilai (state, ref, `FormData`), mengosongkan form, lima strategi validasi, lalu merapikan kode dengan komponen `Input`, fungsi validasi terpisah, dan custom hook `useInput`.
- **Section 18**: cara lain yang baru ada di **React 19**, yaitu **Form Actions** (`action`, `useActionState`, `useFormStatus`, `useOptimistic`).

Instruktur menegaskan bahwa kedua pendekatan sah dipakai dan Anda akan menemui keduanya di proyek nyata. Pendekatan Section 17 juga jalan di React versi lama.

## Cara menjalankan demo bab ini

Demo memakai berkas resmi kursus (`academind/react-complete-guide-course-resources`, folder `17 Forms User Input` dan `17b Form Actions`) pada tiap tahapnya.

```bash
cd source
npm install
npm run dev -- --port 5173 --strictPort
# Section 17:  http://localhost:5173/?demo=bab13&step=<nama>
# Section 18:  http://localhost:5173/?demo=bab13b&step=<nama>
# Khusus demo OpinionBoard (Section 18, step opinion-start s.d. optimistic), jalankan juga:
npm run server:bab13
```

Daftar `step` ada di `source/README.md`.

## Sub-bab

**Section 17: Working with Forms & User Input**

- [Apa Itu Form dan Apa yang Sulit?](01-apa-itu-form.md)
- [Menangani Submit Form](02-menangani-submit.md)
- [Mengambil Nilai: State & Handler Generik](03-nilai-via-state.md)
- [Mengambil Nilai: Ref](04-nilai-via-ref.md)
- [Mengambil Nilai: FormData](05-nilai-via-formdata.md)
- [Mengosongkan Form](06-reset-form.md)
- [Validasi pada Setiap Ketikan](07-validasi-tiap-ketikan.md)
- [Validasi saat Kehilangan Fokus (Blur)](08-validasi-saat-blur.md)
- [Validasi saat Submit](09-validasi-saat-submit.md)
- [Validasi Bawaan Browser](10-validasi-bawaan-browser.md)
- [Komponen `Input` yang Dapat Dipakai Ulang](11-komponen-input.md)
- [Memisahkan Logika Validasi](12-memisahkan-validasi.md)
- [Custom Hook `useInput` & Library Form](13-hook-useinput.md)

**Section 18: Handling Forms via Form Actions**

- [Form Actions: Dasar](14-form-actions-dasar.md)
- [Validasi di Dalam Action](15-validasi-di-action.md)
- [`useActionState`](16-useactionstate.md)
- [Mempertahankan Nilai Input](17-mempertahankan-nilai.md)
- [Proyek OpinionBoard](18-proyek-opinionboard.md)
- [Action Asinkron](19-action-asinkron.md)
- [`useFormStatus`](20-useformstatus.md)
- [Banyak Action dalam Satu Form](21-banyak-action.md)
- [Request HTTP dari Action & `pending`](22-request-http-dan-pending.md)
- [`useOptimistic`](23-useoptimistic.md)
- [Kode Lengkap](24-kode-lengkap.md)
