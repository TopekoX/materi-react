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
