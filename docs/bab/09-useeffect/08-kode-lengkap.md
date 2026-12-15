# Kode Lengkap

## Pengantar

Halaman ini menyatukan semua kode Bab 9 dalam aplikasi **Tempat Impian**. Pengguna melihat daftar tempat wisata yang diurutkan menurut jarak, memilih yang ingin dikunjungi (tersimpan di `localStorage`), dan bisa menghapusnya lewat dialog konfirmasi yang otomatis menghapus setelah 3 detik.

| Konsep | Dipakai di |
|---|---|
| `useEffect` dengan `[]` (efek asinkron setelah tampil) | `App.jsx` (meminta lokasi) |
| Side effect tanpa `useEffect` | `App.jsx` (baca `localStorage` di luar komponen, simpan di handler) |
| Dependensi `[open]` | `Modal.jsx` |
| Fungsi cleanup | `DeleteConfirmation.jsx`, `ProgressBar.jsx` |
| `useCallback` | `App.jsx` (`handleRemovePlace`) |
| Ref + Portal (Bab 7) | `Modal.jsx` |

Berkas ada di `source/src/demos/bab09` (buka `/?demo=bab09`).

## Struktur berkas

```text
src/demos/bab09/
├── App.jsx
├── data.js
├── index.css
└── components/
    ├── Modal.jsx
    ├── DeleteConfirmation.jsx
    └── ProgressBar.jsx
```

## Output, langkah demi langkah

1. **Saat pertama dibuka:** lokasi belum diterima, daftar menampilkan pesan sementara.

   ![Tampilan awal](../../assets/img/bab09-app-awal.png)

2. **Sesudah lokasi diterima** (efek `[]` selesai): tempat terurut menurut jarak.

   ![Tempat tersedia terurut](../../assets/img/bab09-app-tersedia.png)

3. **Memilih dua tempat** (Borobudur, lalu Kuta). Terlihat di "Tempat Favoritku" dan tersimpan di `localStorage`:

   ```text
   Tempat Favoritku | Pantai Kuta | Candi Borobudur
   localStorage["selectedPlaces"] = ["p2","p1"]
   ```

   ![Dua tempat terpilih](../../assets/img/bab09-app-favorit.png)

4. **Mengklik salah satu favorit** (Pantai Kuta) membuka dialog dengan progress bar yang berkurang:

   ![Dialog konfirmasi](../../assets/img/bab09-app-modal.png)

5. **Dibiarkan 3 detik** tanpa menjawab: timer selesai, `onConfirm` terpanggil, Kuta terhapus dari daftar dan dari penyimpanan:

   ```text
   favorit: Tempat Favoritku | Candi Borobudur
   localStorage["selectedPlaces"] = ["p1"]
   ```

   ![Kuta sudah terhapus](../../assets/img/bab09-app-hapus.png)

## data.js

```js
export const PLACES = [
  { id: 'p1', title: 'Candi Borobudur', lat: -7.6079, lon: 110.2038 },
  { id: 'p2', title: 'Pantai Kuta', lat: -8.7185, lon: 115.1686 },
  { id: 'p3', title: 'Gunung Bromo', lat: -7.9425, lon: 112.953 },
  { id: 'p4', title: 'Danau Toba', lat: 2.6845, lon: 98.8756 },
];

// Jarak (km) antara dua koordinat dengan rumus haversine
export function distanceKm(lat1, lon1, lat2, lon2) {
  const rad = (d) => (d * Math.PI) / 180;
  const a =
    Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lon2 - lon1) / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function sortByDistance(places, lat, lon) {
  return places
    .map((p) => ({ ...p, km: Math.round(distanceKm(lat, lon, p.lat, p.lon)) }))
    .sort((a, b) => a.km - b.km);
}

// SIMULASI navigator.geolocation.getCurrentPosition (asli butuh izin pengguna).
// Posisi pengguna dianggap di Jakarta; hasil datang asinkron setelah 600 ms.
export function fakeGetCurrentPosition(callback) {
  setTimeout(() => callback({ coords: { latitude: -6.2088, longitude: 106.8456 } }), 600);
}
```

Data tempat, rumus haversine untuk jarak, dan **simulasi** `getCurrentPosition` (asli butuh izin browser, jadi di demo posisi dianggap di Jakarta dan datang setelah 600 ms).

## App.jsx

```jsx
import { useCallback, useEffect, useRef, useState } from 'react';
import Modal from './components/Modal.jsx';
import DeleteConfirmation from './components/DeleteConfirmation.jsx';
import { PLACES, fakeGetCurrentPosition, sortByDistance } from './data.js';
import './index.css';

// Dibaca SEKALI saat berkas dimuat, bukan di dalam efek (bukan efek samping yang perlu useEffect)
const storedIds = JSON.parse(localStorage.getItem('selectedPlaces')) || [];
const storedPlaces = storedIds.map((id) => PLACES.find((p) => p.id === id));

export default function App() {
  const selectedPlace = useRef();
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [pickedPlaces, setPickedPlaces] = useState(storedPlaces);
  const [availablePlaces, setAvailablePlaces] = useState([]);

  // Efek samping: meminta lokasi (asinkron) setelah render pertama
  useEffect(() => {
    fakeGetCurrentPosition((position) => {
      const sorted = sortByDistance(PLACES, position.coords.latitude, position.coords.longitude);
      setAvailablePlaces(sorted);
    });
  }, []);

  function handleStartRemovePlace(id) {
    selectedPlace.current = id;
    setModalIsOpen(true);
  }

  function handleStopRemovePlace() {
    setModalIsOpen(false);
  }

  function handleSelectPlace(id) {
    setPickedPlaces((prev) => {
      if (prev.some((p) => p.id === id)) return prev;
      return [PLACES.find((p) => p.id === id), ...prev];
    });

    // Efek samping di event handler: menyimpan ke localStorage (tidak butuh useEffect)
    const ids = JSON.parse(localStorage.getItem('selectedPlaces')) || [];
    if (ids.indexOf(id) === -1) {
      localStorage.setItem('selectedPlaces', JSON.stringify([id, ...ids]));
    }
  }

  // useCallback: fungsi ini jadi dependensi efek di DeleteConfirmation
  const handleRemovePlace = useCallback(function handleRemovePlace() {
    setPickedPlaces((prev) => prev.filter((p) => p.id !== selectedPlace.current));
    setModalIsOpen(false);

    const ids = JSON.parse(localStorage.getItem('selectedPlaces')) || [];
    localStorage.setItem('selectedPlaces', JSON.stringify(ids.filter((id) => id !== selectedPlace.current)));
  }, []);

  return (
    <>
      <Modal open={modalIsOpen} onClose={handleStopRemovePlace}>
        {modalIsOpen && <DeleteConfirmation onCancel={handleStopRemovePlace} onConfirm={handleRemovePlace} />}
      </Modal>

      <header><h1>Tempat Impian</h1><p>Kumpulkan tempat yang ingin kamu kunjungi.</p></header>
      <main>
        <section className="places-category">
          <h2>Tempat Favoritku</h2>
          {pickedPlaces.length === 0 && <p className="fallback">Pilih tempat yang ingin kamu kunjungi.</p>}
          <ul className="places">
            {pickedPlaces.map((p) => (
              <li key={p.id}><button onClick={() => handleStartRemovePlace(p.id)}>{p.title}</button></li>
            ))}
          </ul>
        </section>

        <section className="places-category">
          <h2>Tempat Tersedia</h2>
          {availablePlaces.length === 0 && <p className="fallback">Mengurutkan tempat berdasarkan jarak...</p>}
          <ul className="places">
            {availablePlaces.map((p) => (
              <li key={p.id}><button onClick={() => handleSelectPlace(p.id)}>{p.title} <span>({p.km} km)</span></button></li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
```

**Ringkasan:** tiga jenis efek samping dibedakan: lokasi → `useEffect([])`; baca penyimpanan awal → luar komponen; simpan/hapus → event handler. `handleRemovePlace` dibungkus `useCallback` karena menjadi dependensi efek di `DeleteConfirmation`.

## components/Modal.jsx

```jsx
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export default function Modal({ open, children, onClose }) {
  const dialog = useRef();

  useEffect(() => {
    if (open) {
      dialog.current.showModal();
    } else {
      dialog.current.close();
    }
  }, [open]);

  return createPortal(
    <dialog className="modal" ref={dialog} onClose={onClose}>
      {open ? children : null}
    </dialog>,
    document.getElementById('modal')
  );
}
```

**Ringkasan:** efek dengan dependensi `[open]` memanggil `showModal()` atau `close()` setiap `open` berubah. Isi hanya dirender saat `open`, sehingga `DeleteConfirmation` benar-benar dipasang dan dilepas (efek dan cleanup-nya ikut berjalan).

## components/DeleteConfirmation.jsx

```jsx
import { useEffect } from 'react';
import ProgressBar from './ProgressBar.jsx';

const TIMER = 3000;

export default function DeleteConfirmation({ onConfirm, onCancel }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onConfirm();
    }, TIMER);

    return () => {
      clearTimeout(timer);
    };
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

**Ringkasan:** efek `setTimeout` 3 detik dengan cleanup `clearTimeout`; dependensi `[onConfirm]` aman karena `onConfirm` stabil berkat `useCallback`.

## components/ProgressBar.jsx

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

**Ringkasan:** efek `setInterval` 10 ms dengan cleanup `clearInterval`.

## index.css

```css
body { margin: 0; font-family: system-ui, sans-serif; background: #1d1a27; color: #e4e0ee; }
header { text-align: center; padding: 14px 0 4px; }
header h1 { margin: 0; color: #f6c453; }
header p { margin: 4px 0 0; color: #b9b3c9; }
main { max-width: 640px; margin: 0 auto; padding: 10px 20px 24px; }
.places-category { background: #2a2639; border-radius: 10px; padding: 8px 18px 14px; margin-top: 14px; }
.places-category h2 { font-size: 1.05rem; margin: 6px 0 8px; }
.fallback { color: #a8a2b8; margin: 4px 0; }
.places { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 8px; }
.places button { background: #3b3552; color: #e4e0ee; border: 1px solid #4b4565; border-radius: 6px; padding: .5rem .8rem; cursor: pointer; }
.places button span { color: #f6c453; font-size: .85rem; }
.modal { background: #f3efe9; color: #1d1a27; border: 0; border-radius: 8px; padding: 1rem 2rem 1.4rem; text-align: center; min-width: 320px; }
.modal::backdrop { background: rgba(0,0,0,.7); }
.modal h2 { margin: 0 0 .4rem; }
.modal .actions { display: flex; justify-content: center; gap: 10px; margin: 12px 0; }
.modal button { padding: .45rem 1.1rem; border: 0; border-radius: 4px; background: #f6c453; color: #2a2639; font-weight: 700; cursor: pointer; }
.modal progress { width: 100%; }
```

## Ringkasan bab

- **Side effect** = pekerjaan di luar menggambar JSX; jangan di badan komponen.
- **`useEffect(fn, deps)`** untuk efek yang harus terjadi setelah render atau saat nilai berubah.
- **Tidak semua** side effect butuh efek: handler untuk klik, luar komponen untuk baca sekali.
- **Dependensi** menentukan kapan efek diulang; masukkan semua nilai yang dibaca.
- **Cleanup** membereskan timer, interval, dan listener.
- **`useCallback`** menstabilkan fungsi yang menjadi dependensi.
