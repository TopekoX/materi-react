// Pengganti Firebase: backend tiruan lokal (source/server/bab14-server.js).
// Tambahkan &fail ke URL agar path salah (/cart tanpa .json) -> 404, meniru video
// saat instruktur sengaja menghapus ".json" untuk menguji status error.
export const API = 'http://localhost:3001';
const fail = new URLSearchParams(location.search).has('fail');
export const CART_URL = API + (fail ? '/cart' : '/cart.json');
