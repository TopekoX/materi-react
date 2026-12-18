// Backend tiruan (server/bab13-server.js) berjalan di port 3000, sama seperti backend kursus.
export const API = 'http://localhost:3000';
// Tambahkan &fail=1 pada URL demo agar endpoint upvote selalu membalas 500 (lecture "Adding Optimistic Updating").
export const FAIL = new URLSearchParams(window.location.search).has('fail') ? '?fail=1' : '';
