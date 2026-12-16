# Contoh Cleanup Lain: Progress Bar

> **Sesuai video:** Section 11 · lecture 192 "useEffect's Cleanup Function: Another Example"

## Pengantar

Pengguna tidak tahu ada timer. Kita tambahkan `<progress>` yang menyusut selama 3 detik.

## State dan `setInterval`

Konstanta `TIMER` dipakai agar angka 3000 tidak diulang:

```jsx
const TIMER = 3000;

const [remainingTime, setRemainingTime] = useState(TIMER);
// ...
<progress value={remainingTime} max={TIMER} />
```

`setInterval` menjalankan fungsi berulang (di sini tiap 10 ms). Kalau ditulis langsung di badan komponen, setiap perubahan state membuat interval baru (loop). Jadi ia dimasukkan ke `useEffect`:

```jsx
  useEffect(() => {
    setInterval(() => {
      console.log('INTERVAL');
      setRemainingTime((prevTime) => prevTime - 10);
    }, 10);
  }, []);
```

**Output** (`/?demo=bab09&step=interval-no-cleanup`): dialog sudah tertutup, tetapi `INTERVAL` terus tercatat: 400 kali setelah 4 detik, 600 kali setelah 6 detik.

## Tambahkan cleanup

```jsx
  useEffect(() => {
    const interval = setInterval(() => {
      console.log('INTERVAL');
      setRemainingTime((prevTime) => prevTime - 10);
    }, 10);

    return () => {
      clearInterval(interval);
    };
  }, []);
```

**Output** (`/?demo=bab09&step=interval`): 300 kali setelah 4 detik, dan tetap 300 setelah 6 detik.

`prevTime` dipakai karena nilai baru bergantung pada nilai sebelumnya.

## Ringkasan

- Interval, seperti timeout, harus dibersihkan.
