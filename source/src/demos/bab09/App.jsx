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
