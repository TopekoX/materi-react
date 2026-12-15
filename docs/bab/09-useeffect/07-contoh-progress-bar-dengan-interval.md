# Contoh: Progress Bar dengan Interval

## Pengantar

Saatnya menggabungkan efek, interval, dan cleanup dalam contoh nyata: sebuah **progress bar** yang berkurang otomatis. Di aplikasi *Tempat Impian*, bar ini memberi tahu pengguna **berapa lama lagi** sebelum tempat otomatis dihapus bila ia tidak menjawab "No".

Cara kerjanya: sebuah state `remainingTime` dikurangi tiap 10 milidetik oleh `setInterval`. Elemen HTML `<progress>` menampilkan `value` terhadap `max`.

## Kode

```jsx
import { useEffect, useState } from 'react';

export default function ProgressBar({ timer }) {
  const [remainingTime, setRemainingTime] = useState(timer);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingTime((prev) => prev - 10);
    }, 10);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return <progress value={remainingTime} max={timer} />;
}
```

## Pembahasan per bagian

- **`useState(timer)`.** Sisa waktu dimulai dari total (misalnya 3000 ms).
- **`setInterval(fungsi, 10)`.** Menjalankan fungsi setiap 10 ms. Di dalamnya `setRemainingTime((prev) => prev - 10)` mengurangi sisa waktu. Bentuk fungsi `(prev) => ...` penting karena interval berjalan lama dan harus selalu memakai nilai terbaru, bukan nilai usang dari saat efek dibuat.
- **`[]` sebagai dependensi.** Interval hanya dibuat sekali ketika komponen muncul. Efek tidak membaca `timer` atau `remainingTime` (hanya setter, yang stabil), jadi tidak ada dependensi yang hilang.
- **`return () => clearInterval(interval)`.** Cleanup: saat komponen dilepas, interval dihentikan. Tanpa ini, interval terus memanggil `setRemainingTime` pada komponen yang sudah tidak ada.
- **`<progress value max>`.** Elemen bawaan HTML; bar terisi sebesar `value / max`.

## Output nyata

Demo: `/?demo=bab09-steps&step=progress` (timer 3000 ms). Bar diambil pada tiga waktu berbeda.

Mulai (hampir penuh):

![Progress bar hampir penuh](../../assets/img/bab09-progress-awal.png)

Sekitar 1,5 detik kemudian (mendekati sepertiga tersisa):

![Progress bar tersisa sepertiga](../../assets/img/bab09-progress-tengah.png)

Setelah lebih dari 3 detik (kosong):

![Progress bar habis](../../assets/img/bab09-progress-selesai.png)

Pada akhirnya bar kosong dan `remainingTime` berhenti di sekitar 0.

## Menyatukan dengan konfirmasi hapus

`DeleteConfirmation` memakai **dua** efek yang berjalan bersama: timer 3 detik (menghapus otomatis) dan `ProgressBar` (hanya visual). Karena keduanya memakai 3000 ms, bar kosong tepat saat penghapusan terjadi.

```jsx
const TIMER = 3000;

export default function DeleteConfirmation({ onConfirm, onCancel }) {
  useEffect(() => {
    const timer = setTimeout(() => { onConfirm(); }, TIMER);
    return () => { clearTimeout(timer); };
  }, [onConfirm]);

  return (
    <div id="delete-confirmation">
      <h2>Are you sure?</h2>
      <p>Do you really want to remove this place?</p>
      <div className="actions">
        <button onClick={onCancel}>No</button>
        <button onClick={onConfirm}>Yes</button>
      </div>
      <ProgressBar timer={TIMER} />
    </div>
  );
}
```

Konstanta `TIMER` dipakai di dua tempat agar timer dan bar tidak pernah tidak sinkron. Hasilnya ada di sub-bab berikutnya.

## Catatan akurasi

`setInterval` 10 ms tidak dijamin tepat; browser bisa menunda bila tab sibuk atau berada di latar belakang. Untuk bar visual ini tidak masalah, tetapi untuk perhitungan waktu yang presisi, bandingkan dengan `Date.now()` alih-alih menghitung interval.

## Ringkasan

- Gabungkan `setInterval` di efek dengan `clearInterval` di cleanup.
- Gunakan bentuk fungsi `(prev) => ...` pada setState di dalam interval.
- Satu konstanta bersama menjaga timer dan visual tetap sinkron.
