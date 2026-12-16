import { useCallback, useEffect, useRef, useState } from 'react';
import Places from '../components/Places.jsx';
import { AVAILABLE_PLACES } from '../data.js';
import { sortPlacesByDistance } from '../loc.js';

// keepOpen: setModalIsOpen(false) di handleRemovePlace dimatikan (lecture 190)
// stable: handleRemovePlace dibungkus useCallback (lecture 191)
export default function makeApp({ Modal, DeleteConfirmation, keepOpen = false, stable = true }) {
  return function StepApp() {
    const selectedPlace = useRef();
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [availablePlaces, setAvailablePlaces] = useState([]);
    const [pickedPlaces, setPickedPlaces] = useState(() =>
      (JSON.parse(localStorage.getItem('selectedPlaces')) || []).map((id) =>
        AVAILABLE_PLACES.find((place) => place.id === id)
      )
    );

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

    function removePlace() {
      setPickedPlaces((prevPickedPlaces) =>
        prevPickedPlaces.filter((place) => place.id !== selectedPlace.current)
      );
      if (!keepOpen) setModalIsOpen(false);

      const storedIds = JSON.parse(localStorage.getItem('selectedPlaces')) || [];
      localStorage.setItem(
        'selectedPlaces',
        JSON.stringify(storedIds.filter((id) => id !== selectedPlace.current))
      );
    }
    const memoized = useCallback(removePlace, []);
    const handleRemovePlace = stable ? memoized : removePlace;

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
  };
}
