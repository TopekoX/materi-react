import { useState, useEffect } from 'react';

import Places from './Places.jsx';
import Error from './Error.jsx';
import { sortPlacesByDistance } from '../loc.js';
import { fetchAvailablePlaces } from '../http.js';
import { useFetch } from '../hooks/useFetch.js';
import { step } from '../flags.js';

async function fetchSortedPlaces() {
  const places = await fetchAvailablePlaces();

  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition((position) => {
      const sortedPlaces = sortPlacesByDistance(
        places,
        position.coords.latitude,
        position.coords.longitude
      );

      resolve(sortedPlaces);
    });
  });
}

function List({ isFetching, error, availablePlaces, onSelectPlace }) {
  if (error) {
    return <Error title="An error occurred!" message={error.message} />;
  }

  return (
    <Places
      title="Available Places"
      places={availablePlaces}
      isLoading={isFetching}
      loadingText="Fetching place data..."
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
}

// Proyek awal: state dan effect ditulis sendiri di komponen
function StartingAvailablePlaces({ onSelectPlace }) {
  const [isFetching, setIsFetching] = useState(false);
  const [availablePlaces, setAvailablePlaces] = useState([]);
  const [error, setError] = useState();

  useEffect(() => {
    async function fetchPlaces() {
      setIsFetching(true);

      try {
        const places = await fetchAvailablePlaces();

        navigator.geolocation.getCurrentPosition((position) => {
          const sortedPlaces = sortPlacesByDistance(
            places,
            position.coords.latitude,
            position.coords.longitude
          );
          setAvailablePlaces(sortedPlaces);
          setIsFetching(false);
        });
      } catch (error) {
        setError({
          message: error.message || 'Could not fetch places, please try again later.',
        });
        setIsFetching(false);
      }
    }

    fetchPlaces();
  }, []);

  return <List {...{ isFetching, error, availablePlaces, onSelectPlace }} />;
}

function HookAvailablePlaces({ onSelectPlace, fetchFn }) {
  const {
    isFetching,
    error,
    fetchedData: availablePlaces,
  } = useFetch(fetchFn, []);

  return <List {...{ isFetching, error, availablePlaces, onSelectPlace }} />;
}

export default function AvailablePlaces({ onSelectPlace }) {
  if (step === 'no-sort') {
    return <HookAvailablePlaces onSelectPlace={onSelectPlace} fetchFn={fetchAvailablePlaces} />;
  }
  if (step === 'final') {
    return <HookAvailablePlaces onSelectPlace={onSelectPlace} fetchFn={fetchSortedPlaces} />;
  }
  return <StartingAvailablePlaces onSelectPlace={onSelectPlace} />;
}
