// Tiap ?step= menyalakan teknik sesuai urutan video. Tanpa step = kode akhir.
const off = {
  configure: false, memoCounter: false, memoButton: false, callback: false, useMemo: false,
  history: false, reset: false, second: false, batch: false,
};
const memo = { ...off, memoCounter: true };
const structure = { ...memo, configure: true };
const memoButton = { ...structure, memoButton: true };
const callback = { ...memoButton, callback: true };
const useMemoStep = { ...callback, useMemo: true };
const historyId = { ...useMemoStep, history: 'id' };

const STEPS = {
  start: off,
  memo,
  structure,
  'memo-button': memoButton,
  usecallback: callback,
  usememo: useMemoStep,
  'history-index': { ...useMemoStep, history: 'index' },
  'history-id': historyId,
  'reset-effect': { ...historyId, reset: 'effect' },
  'batch-stale': { ...historyId, reset: 'key', batch: 'stale' },
  'batch-wrong': { ...historyId, reset: 'key', batch: 'wrong' },
  'batch-fn': { ...historyId, reset: 'key', batch: 'fn' },
  final: { ...historyId, reset: 'key', second: true },
};

export const step = new URLSearchParams(window.location.search).get('step') || 'final';
export const flags = STEPS[step] ?? STEPS.final;
