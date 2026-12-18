import { useEffect, useState, useSyncExternalStore } from 'react';

// Panel bantu (BUKAN bagian kode kursus): menampilkan state Redux terkini
// dan log action yang di-dispatch dari level atas.
const logs = new WeakMap();
export function ensurePatched(store) {
  if (logs.has(store)) return logs.get(store);
  const entry = { items: [], subs: new Set() };
  logs.set(store, entry);
  const orig = store.dispatch;
  store.dispatch = (action) => {
    const label =
      typeof action === 'function'
        ? '[thunk] ' + (action.name || 'fungsi')
        : JSON.stringify(action);
    entry.items = [...entry.items, label].slice(-6);
    entry.subs.forEach((f) => f());
    return orig(action);
  };
  return entry;
}

export default function StatePanel({ store }) {
  const entry = ensurePatched(store);
  const state = useSyncExternalStore(store.subscribe, store.getState);
  const [, force] = useState(0);
  useEffect(() => {
    const f = () => force((n) => n + 1);
    entry.subs.add(f);
    return () => entry.subs.delete(f);
  }, [entry]);
  const box = { background: '#fff', color: '#222', font: '12px/1.5 monospace', padding: '10px 14px', margin: '12px auto', maxWidth: '40rem', borderRadius: 6, whiteSpace: 'pre-wrap', wordBreak: 'break-all' };
  return (
    <div id="statepanel">
      <div style={box}><b>State Redux (store.getState())</b>{'\n'}{JSON.stringify(state)}</div>
      <div style={box}><b>Action yang di-dispatch (terbaru di bawah)</b>{'\n'}{entry.items.length ? entry.items.join('\n') : '(belum ada)'}</div>
    </div>
  );
}
