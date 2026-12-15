import { Profiler, memo, useCallback, useMemo, useState } from 'react';
import { RenderCounts, bump } from '../bab10/counts.jsx';
import './steps.css';

const step = new URLSearchParams(window.location.search).get('step') || 'render';

// ---------- 1. Cara React merender: anak ikut render saat induk berubah
function Child({ name }) {
  bump(name);
  return <span className="chip">{name}</span>;
}
function RenderDemo() {
  const [n, setN] = useState(0);
  bump('Induk');
  return (
    <div className="card">
      <p>State induk: <strong>{n}</strong> (anak tidak menerima props apa pun)</p>
      <div className="row"><button id="go" onClick={() => setN((x) => x + 1)}>Ubah state induk</button></div>
      <div className="row"><Child name="Anak A" /><Child name="Anak B" /></div>
      <RenderCounts />
    </div>
  );
}

// ---------- 2. Profiler bawaan React (API <Profiler>), bukan tab DevTools
const profLog = [];
function SlowList({ n }) {
  const items = [];
  for (let i = 0; i < 4000; i++) items.push(<li key={i}>baris {i}</li>);
  return <ul className="slow">{items.slice(0, 3)}<li>... ({4000} baris dibuat, {n} dirender)</li></ul>;
}
function ProfilerDemo() {
  const [n, setN] = useState(0);
  const [lines, setLines] = useState([]);
  function onRender(id, phase, actualDuration, baseDuration) {
    profLog.push(`${id} · fase: ${phase} · actualDuration: ${actualDuration.toFixed(1)} ms`);
  }
  return (
    <div className="card">
      <div className="row">
        <button id="go" onClick={() => setN((x) => x + 1)}>Render ulang</button>
        <button id="show" onClick={() => setLines([...profLog])}>Tampilkan hasil ukur</button>
      </div>
      <Profiler id="SlowList" onRender={onRender}><SlowList n={n} /></Profiler>
      <div className="out-label">HASIL PROFILER (onRender)</div>
      <pre className="out" id="prof">{lines.length ? lines.join('\n') : '(klik "Tampilkan hasil ukur")'}</pre>
    </div>
  );
}

// ---------- 3. memo
function Plain() { bump('Plain'); return <span className="chip">Plain</span>; }
const Memoized = memo(function Memoized() { bump('Memoized'); return <span className="chip">memo</span>; });
const MemoWithFn = memo(function MemoWithFn({ onClick, label }) { bump(label); return <span className="chip" onClick={onClick}>{label}</span>; });
function MemoDemo() {
  const [n, setN] = useState(0);
  bump('Induk');
  const stable = useCallback(() => {}, []);
  return (
    <div className="card">
      <p>State induk: <strong>{n}</strong></p>
      <div className="row"><button id="go" onClick={() => setN((x) => x + 1)}>Ubah state induk</button></div>
      <div className="row">
        <Plain />
        <Memoized />
        <MemoWithFn label="memo+fungsi baru" onClick={() => {}} />
        <MemoWithFn label="memo+useCallback" onClick={stable} />
      </div>
      <RenderCounts />
    </div>
  );
}

// ---------- 4. struktur cerdas
function HeavyList() { bump('HeavyList'); return <p className="chip">HeavyList (komponen mahal)</p>; }
function StructureBad() {
  const [value, setValue] = useState('');
  bump('App');
  return (
    <div className="card">
      <p className="tag bad">State input di App</p>
      <input id="inp" value={value} onChange={(e) => setValue(e.target.value)} />
      <div className="row"><HeavyList /></div>
      <RenderCounts />
    </div>
  );
}
function InputBox() {
  const [value, setValue] = useState('');
  bump('InputBox');
  return <input id="inp" value={value} onChange={(e) => setValue(e.target.value)} />;
}
function StructureGood() {
  bump('App');
  return (
    <div className="card">
      <p className="tag good">State input dipindah ke InputBox</p>
      <InputBox />
      <div className="row"><HeavyList /></div>
      <RenderCounts />
    </div>
  );
}

// ---------- 5. useMemo
let calcNoMemo = 0, calcMemo = 0;
function isPrime(n, counterName) {
  if (counterName === 'a') calcNoMemo += 1; else calcMemo += 1;
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) if (n % i === 0) return false;
  return true;
}
function UseMemoDemo() {
  const [n, setN] = useState(0);
  const a = isPrime(1000003, 'a');                              // dihitung ulang tiap render
  const b = useMemo(() => isPrime(1000003, 'b'), []);           // dihitung sekali
  return (
    <div className="card">
      <p>1000003 prima? <strong>{String(a)}</strong> / <strong>{String(b)}</strong> &nbsp; (state induk tak terkait: {n})</p>
      <div className="row"><button id="go" onClick={() => setN((x) => x + 1)}>Ubah state tak terkait</button></div>
      <pre className="out" id="prime">{`tanpa useMemo : dihitung ${calcNoMemo} kali\ndengan useMemo: dihitung ${calcMemo} kali`}</pre>
    </div>
  );
}

// ---------- 6. key untuk reset
function CounterWithState({ initialCount }) {
  const [count, setCount] = useState(initialCount);
  return (
    <p>initialCount = <strong>{initialCount}</strong> · state count = <strong id="cnt">{count}</strong>{' '}
      <button id="inc" onClick={() => setCount((c) => c + 1)}>+1</button></p>
  );
}
function KeyDemo({ useKey }) {
  const [initial, setInitial] = useState(5);
  return (
    <div className="card">
      <p className={`tag ${useKey ? 'good' : 'bad'}`}>{useKey ? 'Dengan key={initialCount}' : 'Tanpa key'}</p>
      {useKey ? <CounterWithState key={initial} initialCount={initial} /> : <CounterWithState initialCount={initial} />}
      <div className="row"><button id="set" onClick={() => setInitial(10)}>Ubah initialCount menjadi 10</button></div>
    </div>
  );
}

const STEPS = {
  render: RenderDemo, profiler: ProfilerDemo, memo: MemoDemo,
  'structure-bad': StructureBad, 'structure-good': StructureGood,
  usememo: UseMemoDemo, 'key-tanpa': () => <KeyDemo useKey={false} />, 'key-dengan': () => <KeyDemo useKey />,
};
export default function App() {
  const View = STEPS[step] || RenderDemo;
  return <main className="stage"><View /></main>;
}
