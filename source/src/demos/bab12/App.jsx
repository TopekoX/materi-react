import './fake-geolocation.js';
import { Component, useRef, useState, useCallback, useEffect } from 'react';

import Places from './components/Places.jsx';
import Modal from './components/Modal.jsx';
import DeleteConfirmation from './components/DeleteConfirmation.jsx';
import AvailablePlaces from './components/AvailablePlaces.jsx';
import Error from './components/Error.jsx';
import Panel from './Panel.jsx';
import { step } from './flags.js';
import { fetchUserPlaces, updateUserPlaces } from './http.js';
import { useFetch } from './hooks/useFetch.js';
import './index.css';

function PlacePicker({ userPlaces, setUserPlaces, isFetching, error, editable = true }) {
  const selectedPlace = useRef();
  const [errorUpdatingPlaces, setErrorUpdatingPlaces] = useState();
  const [modalIsOpen, setModalIsOpen] = useState(false);

  function handleStartRemovePlace(place) {
    setModalIsOpen(true);
    selectedPlace.current = place;
  }

  function handleStopRemovePlace() {
    setModalIsOpen(false);
  }

  async function handleSelectPlace(selectedPlace) {
    if (!editable) return; // sebelum lecture 249 fungsi ini masih dikomentari

    setUserPlaces((prevPickedPlaces) => {
      if (!prevPickedPlaces) {
        prevPickedPlaces = [];
      }
      if (prevPickedPlaces.some((place) => place.id === selectedPlace.id)) {
        return prevPickedPlaces;
      }
      return [selectedPlace, ...prevPickedPlaces];
    });

    try {
      await updateUserPlaces([selectedPlace, ...userPlaces]);
    } catch (error) {
      setUserPlaces(userPlaces);
      setErrorUpdatingPlaces({ message: error.message || 'Failed to update places.' });
    }
  }

  const handleRemovePlace = useCallback(
    async function handleRemovePlace() {
      setUserPlaces((prevPickedPlaces) =>
        prevPickedPlaces.filter((place) => place.id !== selectedPlace.current.id)
      );

      try {
        await updateUserPlaces(
          userPlaces.filter((place) => place.id !== selectedPlace.current.id)
        );
      } catch (error) {
        setUserPlaces(userPlaces);
        setErrorUpdatingPlaces({ message: error.message || 'Failed to delete place.' });
      }

      setModalIsOpen(false);
    },
    [userPlaces, setUserPlaces]
  );

  function handleError() {
    setErrorUpdatingPlaces(null);
  }

  return (
    <>
      <Modal open={errorUpdatingPlaces} onClose={handleError}>
        {errorUpdatingPlaces && (
          <Error title="An error occurred!" message={errorUpdatingPlaces.message} onConfirm={handleError} />
        )}
      </Modal>

      <Modal open={modalIsOpen} onClose={handleStopRemovePlace}>
        <DeleteConfirmation onCancel={handleStopRemovePlace} onConfirm={handleRemovePlace} />
      </Modal>

      <header>
        <h1>PlacePicker</h1>
      </header>
      <main>
        {error && <Error title="An error occurred!" message={error.message} />}
        {!error && (
          <Places
            title="I'd like to visit ..."
            fallbackText="Select the places you would like to visit below."
            isLoading={isFetching}
            loadingText="Fetching your places..."
            places={userPlaces}
            onSelectPlace={handleStartRemovePlace}
          />
        )}

        <AvailablePlaces onSelectPlace={handleSelectPlace} />
      </main>
    </>
  );
}

// Proyek awal (lecture 245): tiga state dan satu effect di komponen
function StartingApp() {
  const [userPlaces, setUserPlaces] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState();

  useEffect(() => {
    async function fetchPlaces() {
      setIsFetching(true);
      try {
        const places = await fetchUserPlaces();
        setUserPlaces(places);
      } catch (error) {
        setError({ message: error.message || 'Failed to fetch user places.' });
      }

      setIsFetching(false);
    }

    fetchPlaces();
  }, []);

  return <PlacePicker {...{ userPlaces, setUserPlaces, isFetching, error }} />;
}

// Lecture 247-251: semuanya dari custom hook
function HookApp({ initialValue, editable }) {
  const {
    isFetching,
    error,
    fetchedData: userPlaces,
    setFetchedData: setUserPlaces,
  } = useFetch(fetchUserPlaces, initialValue);

  return <PlacePicker {...{ userPlaces, setUserPlaces, isFetching, error, editable }} />;
}

// TAMBAHAN (bukan dari video): fetchFn dibuat di dalam komponen
function InlineApp() {
  async function loadPlaces() {
    return fetchUserPlaces();
  }

  const { isFetching, error, fetchedData, setFetchedData } = useFetch(loadPlaces, []);

  return (
    <PlacePicker
      userPlaces={fetchedData}
      setUserPlaces={setFetchedData}
      isFetching={isFetching}
      error={error}
    />
  );
}

// Hanya untuk demo: menampilkan pesan crash di halaman
class Catch extends Component {
  state = { message: null };
  static getDerivedStateFromError(error) {
    return { message: `${error.name}: ${error.message}` };
  }
  render() {
    if (this.state.message) return <pre className="error">{this.state.message}</pre>;
    return this.props.children;
  }
}

function CourseApp() {
  switch (step) {
    case 'start':
      return <StartingApp />;
    case 'no-initial': // hook dipanggil tanpa nilai awal
      return <HookApp />;
    case 'hook': // lecture 248: handler masih dikomentari
      return <HookApp initialValue={[]} editable={false} />;
    case 'inline':
      return <InlineApp />;
    default:
      return <HookApp initialValue={[]} />;
  }
}

export default function App() {
  return (
    <div id="wrap">
      <p className="step">step: {step}</p>
      <Catch>
        <CourseApp />
      </Catch>
      <Panel />
    </div>
  );
}
