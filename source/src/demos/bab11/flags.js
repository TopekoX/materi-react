// Tiap ?step= menyalakan kode sesuai urutan video. Tanpa step = kode akhir.
const off = {
  fetching: false, loop: false, imageHost: false, loading: false, errors: false, badGet: false,
  sort: false, send: false, wrongBody: false, rollback: false, badPut: false, remove: false, userFetch: false,
};
const effect = { ...off, fetching: true };
const get = { ...effect, imageHost: true };
const loading = { ...get, loading: true };
const errors = { ...loading, errors: true };
const sorted = { ...errors, sort: true };
const send = { ...sorted, send: true };
const rollback = { ...send, rollback: true };
const remove = { ...rollback, remove: true };

const STEPS = {
  start: off,
  loop: { ...off, loop: true },
  'no-image': effect,
  get,
  loading,
  error: { ...errors, badGet: true },
  sorted,
  'put-wrong': { ...send, wrongBody: true },
  put: send,
  rollback: { ...rollback, badPut: true },
  delete: remove,
  final: { ...remove, userFetch: true },
};

export const params = new URLSearchParams(window.location.search);
export const step = params.get('step') || 'final';
export const flags = STEPS[step] ?? STEPS.final;
