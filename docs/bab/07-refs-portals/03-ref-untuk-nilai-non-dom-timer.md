# Ref untuk Nilai Non-DOM (Timer)

## Pengantar

Ref bukan hanya untuk elemen HTML. Pada dasarnya ref adalah **kotak kecil yang bertahan antar render**. Kita bebas menaruh apa saja di dalamnya, misalnya ID sebuah timer.

Kasus yang akan kita kerjakan adalah *Timer Challenge*: pemain menekan **Start**, lalu harus menekan **Stop** sebelum waktu target habis. Agar bisa menghentikan timer, kita harus menyimpan ID yang dikembalikan `setTimeout`. Pertanyaannya: **disimpan di mana?** Di sub-bab ini kita coba dua tempat, dan lihat sendiri hasilnya, satu salah dan satu benar. Kode ada di `source/src/demos/bab07-steps`.

## Percobaan 1: variabel biasa (salah)

```jsx
function TimerChallenge({ title, targetTime }) {
  const [timerStarted, setTimerStarted] = useState(false);
  const [timerExpired, setTimerExpired] = useState(false);
  let timer; // variabel biasa

  function handleStart() {
    timer = setTimeout(() => setTimerExpired(true), targetTime * 1000);
    setTimerStarted(true);
  }
  function handleStop() {
    clearTimeout(timer);
  }
  // ... JSX tombol Start/Stop
}
```

**Pembahasan.**

- `let timer;` dibuat **ulang di setiap render** sebagai `undefined`.
- `handleStart` mengisi `timer`, lalu `setTimerStarted(true)` memicu render baru. Fungsi komponen berjalan lagi dari awal, jadi `timer` yang baru kembali `undefined`.
- Tombol berubah jadi *Stop*, dan `handleStop` (milik render baru) memanggil `clearTimeout(undefined)`, yang tidak menghentikan apa pun.

### Output nyata

Kita klik *Start*, lalu *Stop* setelah 0,3 detik, lalu menunggu. Timer 1 detik tetap berjalan dan menang:

![Pesan You lost muncul walau Stop sudah ditekan](../../assets/img/bab07-timer-bug.png)

Console (demo menambahkan awalan `[bug]`):

```text
[bug] clearTimeout dipanggil dengan nilai: 
```

Nilai yang kosong (`undefined`) itulah bukti bahwa ID timer hilang.

## Percobaan 2: variabel lain di luar komponen (kurang tepat)

Sekilas bisa terpikir memindah `let timer;` ke luar fungsi komponen. Ini bekerja untuk **satu** komponen, tetapi variabel itu **dipakai bersama semua instance**. Karena Timer Challenge dipakai empat kali (Easy, Not easy, ...), satu timer akan menimpa timer yang lain. Kita butuh penyimpanan **per instance**.

## Percobaan 3: ref (benar)

```jsx
function TimerChallenge({ title, targetTime }) {
  const timer = useRef();
  const [timerStarted, setTimerStarted] = useState(false);
  const [timerExpired, setTimerExpired] = useState(false);

  function handleStart() {
    timer.current = setTimeout(() => {
      setTimerExpired(true);
      setTimerStarted(false);
    }, targetTime * 1000);
    setTimerStarted(true);
  }

  function handleStop() {
    clearTimeout(timer.current);
    setTimerStarted(false);
  }
  // ...
}
```

**Pembahasan.**

- `useRef()` memberi kotak yang **bertahan antar render** dan **terpisah untuk setiap instance** komponen.
- `timer.current = setTimeout(...)` menaruh ID timer di kotak. Perubahan ini tidak memicu render, sesuai kebutuhan: ID timer tidak ditampilkan.
- `handleStop` membaca `timer.current`, yaitu ID yang sama, sehingga `clearTimeout` benar-benar menghentikan timer.
- `setTimerStarted(false)` ada **di state**, karena tombol dan teks status harus berubah di layar.

Pembagian tugasnya: **state untuk hal yang terlihat, ref untuk hal yang tersembunyi.**

### Output nyata

Setelah *Start* (teks "Time is running..." dan tombol *Stop*):

![Timer berjalan](../../assets/img/bab07-timer-ref-jalan.png)

Setelah *Stop* ditekan dan ditunggu 1,5 detik (melewati batas 1 detik), tidak ada *You lost!* dan statusnya kembali normal:

![Timer berhenti dengan benar](../../assets/img/bab07-timer-ref-stop.png)

```text
setelah stop+1.5s: EASY | 1 second | Start Challenge | Timer inactive
```

## Diagram: kenapa variabel biasa gagal

```mermaid
flowchart LR
    subgraph R1[Render 1]
      A["let timer"] --> B["handleStart: timer = 7"]
    end
    subgraph R2[Render 2 setelah setState]
      C["let timer = undefined"] --> D["handleStop: clearTimeout(undefined)"]
    end
    R1 -- setState memicu render --> R2
    subgraph REF[Dengan useRef]
      E["timer.current = 7 (bertahan)"]
    end
```

## Ringkasan

- Ref adalah tempat menyimpan nilai yang harus bertahan antar render tanpa memicu render.
- Variabel biasa direset tiap render; variabel di luar komponen dipakai bersama semua instance.
- Simpan ID `setTimeout` / `setInterval` di ref.
