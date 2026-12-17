import { useEffect, useState } from 'react';
import { lines } from './netlog.js';

export default function Panel() {
  const [, tick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => tick((n) => n + 1), 200);
    return () => clearInterval(interval);
  }, []);

  const shown = lines.length > 6 ? [...lines.slice(0, 5), `... total ${lines.length} request`] : lines;

  return (
    <aside id="panel">
      <h3>REQUEST HTTP</h3>
      <pre id="net">{shown.join('\n') || '(belum ada)'}</pre>
    </aside>
  );
}
