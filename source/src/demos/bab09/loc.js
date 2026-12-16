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
