// ?step= memilih tahap sesuai urutan video. Tanpa step = kode akhir.
export const params = new URLSearchParams(window.location.search);
export const step = params.get('step') || 'final';
