import { flags, params } from './flags.js';
import { loggedFetch as fetch } from './netlog.js';

const BASE = 'http://localhost:3000';
// &delay=ms memperlambat respons backend (pengganti throttling "Slow 3G")
const delay = params.has('delay') ? `?delay=${params.get('delay')}` : '';

export async function fetchAvailablePlaces() {
  const response = await fetch(BASE + (flags.badGet ? '/placessss' : '/places') + delay);
  const resData = await response.json();

  if (!response.ok) {
    throw new Error('Failed to fetch places');
  }

  return resData.places;
}

export async function fetchUserPlaces() {
  const response = await fetch(BASE + '/user-places' + delay);
  const resData = await response.json();

  if (!response.ok) {
    throw new Error('Failed to fetch user places');
  }

  return resData.places;
}

export async function updateUserPlaces(places) {
  const response = await fetch(BASE + (flags.badPut ? '/user-placesssss' : '/user-places'), {
    method: 'PUT',
    body: JSON.stringify(flags.wrongBody ? places : { places }),
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const resData = await response.json();

  if (!response.ok) {
    throw new Error('Failed to update user data.');
  }

  return resData.message;
}
