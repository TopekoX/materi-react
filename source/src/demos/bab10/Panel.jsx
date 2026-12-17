import { useEffect, useState } from 'react';
import { lines } from './log.js';

const dom = [];

function describe(node) {
  const el = node.nodeType === 3 ? node.parentElement : node;
  const name = el.tagName.toLowerCase() + (el.classList[0] ? '.' + el.classList[0] : '');
  return `<${name}> "${node.textContent}"`;
}

// Panel ini sengaja tidak memanggil log(), jadi tidak ikut terhitung
export default function Panel() {
  const [, tick] = useState(0);

  useEffect(() => {
    // Mencatat perubahan DOM asli, pengganti kedipan di tab Elements
    const observer = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === 'characterData') dom.push('teks diubah : ' + describe(r.target));
        r.addedNodes.forEach((n) => dom.push('node dibuat : ' + describe(n)));
        r.removedNodes.forEach((n) => dom.push('node dihapus: "' + n.textContent + '"'));
      }
    });
    observer.observe(document.getElementById('app-area'), { subtree: true, childList: true, characterData: true });
    const interval = setInterval(() => tick((n) => n + 1), 100);
    return () => { observer.disconnect(); clearInterval(interval); };
  }, []);

  function clear() {
    lines.length = 0;
    dom.length = 0;
  }

  return (
    <aside id="panel">
      <button id="clear" onClick={clear}>Bersihkan log</button>
      <h3>KONSOL</h3>
      <pre id="console">{lines.join('\n') || '(kosong)'}</pre>
      <h3>PERUBAHAN DOM ASLI</h3>
      <pre id="dom">{dom.join('\n') || '(tidak ada)'}</pre>
    </aside>
  );
}
