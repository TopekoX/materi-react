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
