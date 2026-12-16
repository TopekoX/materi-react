# Kode Lengkap

> **Sesuai video:** Section 11 · kumpulan lecture 178–193

## Pengantar

Kode utuh versi akhir demo `source/src/demos/bab09`. Varian tiap tahap ada di `steps/`. `index.html` harus memuat `<div id="modal"></div>`. `App.jsx` hanya memilih tahap demo; aplikasi akhirnya di `FinalApp.jsx`.

**`FinalApp.jsx`**

```jsx
import { useCallback, useEffect, useRef, useState } from 'react';
import Places from './components/Places.jsx';
import Modal from './components/Modal.jsx';
import DeleteConfirmation from './components/DeleteConfirmation.jsx';
import { AVAILABLE_PLACES } from './data.js';
import { sortPlacesByDistance } from './loc.js';

const storedIds = JSON.parse(localStorage.getItem('selectedPlaces')) || [];
const storedPlaces = storedIds.map((id) =>
  AVAILABLE_PLACES.find((place) => place.id === id)
);

export default function FinalApp() {
  const selectedPlace = useRef();
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [availablePlaces, setAvailablePlaces] = useState([]);
  const [pickedPlaces, setPickedPlaces] = useState(storedPlaces);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      const sortedPlaces = sortPlacesByDistance(
        AVAILABLE_PLACES,
        position.coords.latitude,
        position.coords.longitude
      );

      setAvailablePlaces(sortedPlaces);
    });
  }, []);

  function handleStartRemovePlace(id) {
    setModalIsOpen(true);
    selectedPlace.current = id;
  }

  function handleStopRemovePlace() {
    setModalIsOpen(false);
  }

  function handleSelectPlace(id) {
    setPickedPlaces((prevPickedPlaces) => {
      if (prevPickedPlaces.some((place) => place.id === id)) {
        return prevPickedPlaces;
      }
      const place = AVAILABLE_PLACES.find((place) => place.id === id);
      return [place, ...prevPickedPlaces];
    });

    const storedIds = JSON.parse(localStorage.getItem('selectedPlaces')) || [];
    if (storedIds.indexOf(id) === -1) {
      localStorage.setItem('selectedPlaces', JSON.stringify([id, ...storedIds]));
    }
  }

  const handleRemovePlace = useCallback(function handleRemovePlace() {
    setPickedPlaces((prevPickedPlaces) =>
      prevPickedPlaces.filter((place) => place.id !== selectedPlace.current)
    );
    setModalIsOpen(false);

    const storedIds = JSON.parse(localStorage.getItem('selectedPlaces')) || [];
    localStorage.setItem(
      'selectedPlaces',
      JSON.stringify(storedIds.filter((id) => id !== selectedPlace.current))
    );
  }, []);

  return (
    <>
      <Modal open={modalIsOpen} onClose={handleStopRemovePlace}>
        <DeleteConfirmation
          onCancel={handleStopRemovePlace}
          onConfirm={handleRemovePlace}
        />
      </Modal>

      <header>
        <h1>PlacePicker</h1>
        <p>Create your personal collection of places you would like to visit.</p>
      </header>
      <main>
        <Places
          title="I'd like to visit ..."
          fallbackText="Select the places you would like to visit below."
          places={pickedPlaces}
          onSelectPlace={handleStartRemovePlace}
        />
        <Places
          title="Available Places"
          places={availablePlaces}
          fallbackText="Sorting places by distance..."
          onSelectPlace={handleSelectPlace}
        />
      </main>
    </>
  );
}
```

**`components/Modal.jsx`**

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

**`components/DeleteConfirmation.jsx`**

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
      <div id="confirmation-actions">
        <button onClick={onCancel} className="button-text">
          No
        </button>
        <button onClick={onConfirm} className="button">
          Yes
        </button>
      </div>
      <ProgressBar timer={TIMER} />
    </div>
  );
}
```

**`components/ProgressBar.jsx`**

```jsx
import { useEffect, useState } from 'react';

export default function ProgressBar({ timer }) {
  const [remainingTime, setRemainingTime] = useState(timer);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingTime((prevTime) => prevTime - 10);
    }, 10);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return <progress value={remainingTime} max={timer} />;
}
```

**`components/Places.jsx`**

```jsx
export default function Places({ title, places, fallbackText, onSelectPlace }) {
  return (
    <section className="places-category">
      <h2>{title}</h2>
      {places.length === 0 && <p className="fallback-text">{fallbackText}</p>}
      {places.length > 0 && (
        <ul className="places">
          {places.map((place) => (
            <li key={place.id} className="place-item">
              <button onClick={() => onSelectPlace(place.id)}>
                <h3>{place.title}</h3>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
```

**`data.js`**

```js
export const AVAILABLE_PLACES = [
  { id: 'p1', title: 'Forest Waterfall', lat: 44.5588, lon: -80.344 },
  { id: 'p2', title: 'Sahara Desert', lat: 25.0, lon: 0.0 },
  { id: 'p3', title: 'Himalayan Peaks', lat: 27.9881, lon: 86.925 },
  { id: 'p4', title: 'Caribbean Beach', lat: 13.1, lon: -59.62 },
  { id: 'p5', title: 'Mount Bromo', lat: -7.9425, lon: 112.953 },
  { id: 'p6', title: 'Northern Lights', lat: 69.6492, lon: 18.9553 },
];
```

**`loc.js`**

```js
function toRad(value) {
  return (value * Math.PI) / 180;
}

// jarak (km) antara dua titik di bumi (rumus haversine)
function calculateDistance(lat1, lng1, lat2, lng2) {
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function sortPlacesByDistance(places, lat, lon) {
  return [...places].sort(
    (a, b) =>
      calculateDistance(a.lat, a.lon, lat, lon) -
      calculateDistance(b.lat, b.lon, lat, lon)
  );
}
```

**`fake-geolocation.js`**

```js
// KHUSUS DEMO: mengganti getCurrentPosition asli dengan lokasi tiruan (Jakarta)
// agar tidak muncul popup izin. Dibatasi 20 panggilan supaya step "loop" berhenti.
// &delay=60000 memperlama respons (untuk melihat teks menunggu).
// Tambahkan &lokasi=asli di URL untuk memakai lokasi asli browser.
let calls = 0;
const params = new URLSearchParams(window.location.search);
const delay = Number(params.get('delay')) || 600;

if (!params.has('lokasi')) {
  navigator.geolocation.getCurrentPosition = (callback) => {
    calls += 1;
    if (calls > 20) return;
    setTimeout(
      () => callback({ coords: { latitude: -6.2088, longitude: 106.8456 } }),
      delay
    );
  };
}
```

**`App.jsx`**

```jsx
import './fake-geolocation.js';
import FinalApp from './FinalApp.jsx';
import LoopApp from './steps/LoopApp.jsx';
import RedundantApp from './steps/RedundantApp.jsx';
import makeApp from './steps/makeApp.jsx';
import Modal from './components/Modal.jsx';
import ModalEmptyDeps from './steps/ModalEmptyDeps.jsx';
import ModalInRender from './steps/ModalInRender.jsx';
import ModalNoOnClose from './steps/ModalNoOnClose.jsx';
import ModalOpenProp from './steps/ModalOpenProp.jsx';
import DCCleanup from './steps/DCCleanup.jsx';
import DCDeps from './steps/DCDeps.jsx';
import DCInterval from './steps/DCInterval.jsx';
import DCIntervalNoCleanup from './steps/DCIntervalNoCleanup.jsx';
import DCPlain from './steps/DCPlain.jsx';
import DCTimeout from './steps/DCTimeout.jsx';
import './index.css';

// ?step= menampilkan tahap tertentu di video; tanpa step = versi akhir
const steps = {
  loop: LoopApp,
  redundant: RedundantApp,
  'open-prop': makeApp({ Modal: ModalOpenProp, DeleteConfirmation: DCPlain }),
  'in-render': makeApp({ Modal: ModalInRender, DeleteConfirmation: DCPlain }),
  'empty-deps': makeApp({ Modal: ModalEmptyDeps, DeleteConfirmation: DCPlain }),
  'esc': makeApp({ Modal: ModalNoOnClose, DeleteConfirmation: DCPlain }),
  'no-cleanup': makeApp({ Modal: Modal, DeleteConfirmation: DCTimeout }),
  'cleanup': makeApp({ Modal: Modal, DeleteConfirmation: DCCleanup }),
  'function-deps': makeApp({ Modal: Modal, DeleteConfirmation: DCDeps, keepOpen: true, stable: false }),
  'use-callback': makeApp({ Modal: Modal, DeleteConfirmation: DCDeps, keepOpen: true }),
  'interval-no-cleanup': makeApp({ Modal: Modal, DeleteConfirmation: DCIntervalNoCleanup }),
  'interval': makeApp({ Modal: Modal, DeleteConfirmation: DCInterval }),
};
const step = new URLSearchParams(window.location.search).get('step');
const View = steps[step] ?? FinalApp;

export default function App() {
  return (
    <div id="wrap">
      <View />
    </div>
  );
}
```

**`index.css`**

```css
body { margin: 0; min-height: 100vh; font-family: system-ui, sans-serif; background: #1d1a16; color: #ece7df; }
#wrap { width: 560px; margin: 0 auto; padding: 10px 0 20px; }
header { text-align: center; }
header h1 { margin: 6px 0 0; color: #f6c453; letter-spacing: .08em; }
header p { margin: 4px 0 8px; color: #bdb4a5; font-size: .9rem; }
.places-category { background: #2c2821; border-radius: 10px; padding: 8px 16px 14px; margin-top: 12px; }
.places-category h2 { font-size: 1.05rem; margin: 6px 0 8px; text-align: center; }
.fallback-text { text-align: center; color: #a89f90; margin: 6px 0; }
.places { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.place-item button { width: 100%; height: 64px; background: #453e31; color: #ece7df; border: 1px solid #62583f; border-radius: 8px; cursor: pointer; }
.place-item h3 { margin: 0; font-size: .9rem; }
.modal { background: #e8e1d3; color: #2c2821; border: 0; border-radius: 8px; padding: 1rem 1.6rem; width: 340px; text-align: center; }
.modal::backdrop { background: rgba(0, 0, 0, .7); }
.modal h2 { margin: 0 0 .4rem; }
#confirmation-actions { display: flex; justify-content: center; gap: 10px; margin: 12px 0; }
.modal button { padding: .45rem 1.1rem; border: 0; border-radius: 4px; cursor: pointer; font-weight: 700; }
.button { background: #f6c453; color: #2c2821; }
.button-text { background: transparent; color: #2c2821; }
.modal progress { width: 100%; }
#render-count { text-align: center; color: #ff9d7a; font-weight: 700; margin: 0; }
```

**Output akhir:**

![Daftar favorit](../../assets/img/bab09-favorit.png)

![Modal konfirmasi](../../assets/img/bab09-modal.png)

## Ringkasan

| Situasi | Perlu `useEffect`? |
|---|---|
| Lokasi (asinkron) lalu set state | Ya |
| Simpan ke `localStorage` saat klik | Tidak |
| Baca `localStorage` saat start | Tidak |
| `showModal()` mengikuti prop | Ya |
| Timer/interval yang harus dibersihkan | Ya, dengan cleanup |
