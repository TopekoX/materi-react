# Fungsi Cleanup

## Pengantar

Banyak efek **meninggalkan sesuatu yang masih hidup**: timer yang masih menghitung, langganan yang masih aktif, listener yang masih terpasang. Jika komponen sudah hilang dari layar tetapi timer-nya masih jalan, kita mendapat bug: aksi terpanggil pada komponen yang sudah tidak ada, kebocoran memori, atau efek ganda.

Karena itu `useEffect` boleh **mengembalikan sebuah fungsi**: **fungsi cleanup** (pembersih). React memanggilnya:

1. **sebelum** efek dijalankan ulang (karena dependensi berubah), dan
2. **saat komponen dilepas** dari layar (*unmount*).

Analoginya: sebelum pindah kamar kos, kamu mematikan lampu dan menutup keran kamar lama.

## Kode

Komponen konfirmasi: setelah 2 detik, otomatis memanggil `onConfirm`, kecuali komponen sudah dihilangkan lebih dulu.

```jsx
function Confirm({ onConfirm }) {
  useEffect(() => {
    log('setup: timer 2 detik dibuat');
    const timer = setTimeout(() => {
      log('timer selesai: onConfirm() dipanggil');
      onConfirm();
    }, 2000);

    return () => {
      log('cleanup: timer dibatalkan');
      clearTimeout(timer);
    };
  }, [onConfirm]);

  return <p>Komponen Confirm sedang tampil (timer berjalan)</p>;
}
```

## Pembahasan per bagian

- **`const timer = setTimeout(...)`.** `setTimeout` mengembalikan ID timer yang kita simpan di variabel **lokal efek**. Di sini variabel biasa aman, karena variabel itu dan fungsi cleanup berada dalam satu lingkup (*closure*) yang sama. (Berbeda dengan Bab 7, di mana ID perlu bertahan antar render.)
- **`return () => {...}`.** Fungsi cleanup. React menyimpannya dan memanggilnya pada waktu yang tepat.
- **`clearTimeout(timer)`.** Membatalkan timer yang belum selesai. Jika timer sudah selesai, memanggilnya tidak berbahaya.
- **`[onConfirm]`.** Efek memakai `onConfirm`, jadi harus masuk dependensi.
- **`log(...)`.** Fungsi demo yang mencatat kejadian di layar dan di console (awalan `[efek]`).

## Output nyata

Skenario demo (`/?demo=bab09-steps&step=cleanup`): komponen tampil → **disembunyikan** (unmount) setelah 0,3 detik → **ditampilkan lagi** → dibiarkan 2 detik.

![Log setup, cleanup, setup, selesai](../../assets/img/bab09-cleanup.png)

```text
setup: timer 2 detik dibuat
cleanup: timer dibatalkan
setup: timer 2 detik dibuat
timer selesai: onConfirm() dipanggil
```

**Membaca log:**

1. `setup`: komponen muncul, timer pertama dibuat.
2. `cleanup`: komponen disembunyikan sebelum 2 detik, jadi timer dibatalkan. **`onConfirm()` tidak pernah dipanggil untuk timer pertama.** Inilah tugas cleanup.
3. `setup`: komponen muncul lagi, timer baru dibuat.
4. `timer selesai`: dibiarkan sampai habis, `onConfirm()` dipanggil.

Tanpa cleanup, baris ke-2 tidak ada, dan timer pertama tetap menembak `onConfirm()` setelah 2 detik walaupun komponennya sudah hilang.

## Alur hidup efek

```mermaid
sequenceDiagram
    participant R as React
    participant E as Efek
    R->>E: mount: jalankan efek (setup)
    Note over E: timer dibuat
    R->>E: dependensi berubah / unmount
    E->>E: cleanup dari efek sebelumnya
    R->>E: (jika masih tampil) setup lagi
```

## Contoh lain yang membutuhkan cleanup

| Setup | Cleanup |
|---|---|
| `setTimeout(...)` | `clearTimeout(id)` |
| `setInterval(...)` | `clearInterval(id)` |
| `addEventListener(...)` | `removeEventListener(...)` |
| `socket.connect()` | `socket.disconnect()` |

## Ringkasan

- Kembalikan fungsi dari efek untuk membereskan sisa pekerjaannya.
- Cleanup berjalan sebelum efek berikutnya dan saat unmount.
- Selalu pasangkan setup dengan cleanup untuk timer, interval, dan listener.
