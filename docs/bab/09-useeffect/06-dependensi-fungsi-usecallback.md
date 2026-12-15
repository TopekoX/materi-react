# Dependensi Fungsi & `useCallback`

## Pengantar

Di sub-bab sebelumnya efek `Confirm` memakai `onConfirm`, sebuah **fungsi** yang dikirim lewat props. Aturan emas berkata: nilai yang dipakai efek harus masuk dependensi, jadi `onConfirm` masuk ke `[onConfirm]`.

Ada jebakan halus. Di JavaScript, fungsi adalah **objek**, dan setiap kali fungsi komponen berjalan, fungsi yang ditulis di dalamnya **dibuat baru**. Dua fungsi yang isinya sama tetap dianggap **berbeda** karena referensinya berbeda (`(() => {}) === (() => {})` adalah `false`).

Akibatnya: setiap induk dirender ulang, ia membuat `onConfirm` baru, React menganggap dependensi berubah, dan efek anak **dijalankan ulang**: cleanup, setup, timer diulang dari awal. Pada `DeleteConfirmation`, timer 3 detik akan terus mulai dari awal dan tidak pernah selesai!

**`useCallback`** menyelesaikannya dengan mengingat fungsi: selama dependensinya tidak berubah, ia mengembalikan **referensi yang sama**.

## Kode

```jsx
function Child({ label, onTimeout }) {
  useEffect(() => { log(`efek "${label}" dijalankan ulang`); }, [onTimeout]);
  return null;
}

function CallbackDemo() {
  const [n, setN] = useState(0);
  const stable = useCallback(() => {}, []);

  return (
    <>
      <button onClick={() => setN((x) => x + 1)}>Render ulang induk</button>
      <Child label="fungsi biasa" onTimeout={() => {}} />
      <Child label="useCallback" onTimeout={stable} />
    </>
  );
}
```

Dan penerapannya pada aplikasi akhir:

```jsx
const handleRemovePlace = useCallback(function handleRemovePlace() {
  setPickedPlaces((prev) => prev.filter((p) => p.id !== selectedPlace.current));
  setModalIsOpen(false);
  // ...
}, []);
```

## Pembahasan per bagian

- **`Child`.** Efeknya bergantung pada `onTimeout`. Setiap kali efek berjalan ia mencatat log, jadi kita bisa menghitungnya.
- **`<Child onTimeout={() => {}} />`.** Fungsi baru dibuat **di setiap render** `CallbackDemo`. Referensinya selalu berbeda.
- **`const stable = useCallback(() => {}, [])`.** `useCallback(fungsi, dependensi)` mengembalikan fungsi yang **sama** selama `dependensi` tidak berubah. Dengan `[]`, selalu sama.
- **Dua `Child`**, satu pakai fungsi biasa, satu pakai `stable`, supaya terlihat jelas perbandingannya.
- **`handleRemovePlace` di aplikasi akhir.** Cukup `[]` sebagai dependensinya karena ia hanya memakai **setter state** (stabil, dijamin React) dan **ref** (`selectedPlace`, juga stabil). Tidak ada nilai state/props yang dibaca langsung di dalamnya.

## Output nyata

Tombol *Render ulang induk* ditekan 3 kali:

![Log efek: fungsi biasa berulang, useCallback tidak](../../assets/img/bab09-callback.png)

```text
efek "fungsi biasa" dijalankan ulang
efek "useCallback" dijalankan ulang
efek "fungsi biasa" dijalankan ulang
efek "fungsi biasa" dijalankan ulang
efek "fungsi biasa" dijalankan ulang
```

**Hitungan:** "fungsi biasa" berjalan **4 kali** (1 awal + 3 render ulang), "useCallback" hanya **1 kali** (awal).

## Kapan perlu `useCallback`?

- **Perlu** bila fungsi menjadi **dependensi `useEffect`** (seperti `onConfirm` di atas) atau diteruskan ke komponen yang dibungkus `memo` (Bab 10).
- **Tidak perlu** untuk fungsi yang hanya dipakai sebagai `onClick` biasa; membungkus semuanya hanya menambah kerumitan.

> Alternatif lain: memindahkan fungsi ke **dalam** efek jika hanya dipakai di sana, atau ke **luar** komponen jika tidak memakai state/props. Maka ia tidak perlu jadi dependensi.

## Ringkasan

- Fungsi dibuat baru di setiap render, sehingga sebagai dependensi akan memicu efek berulang.
- `useCallback(fn, deps)` menjaga referensi fungsi tetap sama selama `deps` tidak berubah.
- Gunakan hanya bila fungsi menjadi dependensi efek atau diteruskan ke komponen yang dioptimasi.
