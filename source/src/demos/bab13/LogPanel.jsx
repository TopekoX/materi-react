import { useSyncExternalStore } from 'react';
import { subscribe, getSnapshot } from './log.js';

export default function LogPanel() {
  const lines = useSyncExternalStore(subscribe, getSnapshot);
  return (
    <>
      <div className="out-label">CONSOLE</div>
      <pre className="out" id="console-out">{lines.join('\n') || '(belum ada log)'}</pre>
    </>
  );
}
