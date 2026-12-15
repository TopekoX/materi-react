import Shell from '../../shared/Shell.jsx';
import { TOPICS, runTopic, IMPORT_CODE } from './topics.js';
import { format } from './inspect.js';

const id = new URLSearchParams(window.location.search).get('topic') || 'variabel';

export default function App() {
  const code = id === 'import-export' ? IMPORT_CODE : TOPICS[id].code;
  const title = id === 'import-export' ? 'import & export' : TOPICS[id].title;
  const out = runTopic(id).map(format).join('\n');

  return (
    <Shell title={`Bab 2 · ${title}`}>
      <pre className="code">{code}</pre>
      <div className="out-label">OUTPUT (console)</div>
      <pre className="out">{out}</pre>
    </Shell>
  );
}
