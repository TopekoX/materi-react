import { useState, useEffect } from 'react';

import Places from './Places.jsx';
import Error from './Error.jsx';
import { flags } from '../flags.js';
import { sortPlacesByDistance } from '../loc.js';
import { fetchAvailablePlaces } from '../http.js';
import { loggedFetch } from '../netlog.js';

export default function AvailablePlaces({ onSelectPlace }) {
  const [isFetching, setIsFetching] = useState(false);
  const [availablePlaces, setAvailablePlaces] = useState([]);
  const [error, setError] = useState();

  // step "loop": sengaja salah, fetch langsung di badan komponen
  if (flags.loop) {
    loggedFetch('http://localhost:3000/places')
      .then((response) => response.json())
      .then((resData) => setAvailablePlaces(resData.places));
  }

  useEffect(() => {
    if (!flags.fetching) return;

    async function fetchPlaces() {
      if (flags.loading) setIsFetching(true);

      try {
        const places = await fetchAvailablePlaces();

        if (flags.sort) {
          navigator.geolocation.getCurrentPosition((position) => {
            const sortedPlaces = sortPlacesByDistance(
              places,
              position.coords.latitude,
              position.coords.longitude
            );
            setAvailablePlaces(sortedPlaces);
            setIsFetching(false);
          });
        } else {
          setAvailablePlaces(places);
          setIsFetching(false);
        }
      } catch (error) {
        if (!flags.errors) throw error;
        setError({ message: error.message || 'Could not fetch places, please try again later.' });
        setIsFetching(false);
      }
    }

    fetchPlaces();
  }, []);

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
