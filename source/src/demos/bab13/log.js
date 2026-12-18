// Log kecil: meneruskan ke console.log sekaligus menampilkannya di panel "Console" pada kartu demo.
let snapshot = [];
const listeners = new Set();

export function log(...args) {
  const text = args
    .map((a) => (typeof a === 'string' ? a : JSON.stringify(a)))
    .join(' ');
  console.log(...args);
  snapshot = [...snapshot, text];
  listeners.forEach((l) => l());
}

export const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export const getSnapshot = () => snapshot;
