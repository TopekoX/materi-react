import { Component, useCallback, useEffect, useRef, useState } from 'react';
import { PLACES, fakeGetCurrentPosition, sortByDistance } from '../bab09/data.js';
import ProgressBar from '../bab09/components/ProgressBar.jsx';
import './steps.css';

const step = new URLSearchParams(window.location.search).get('step') || 'basic';

// ---------- log sederhana: dikumpulkan di array, ditampilkan oleh LogView (polling)
const logLines = [];
const log = (msg) => { logLines.push(msg); console.log('[efek] ' + msg); };
function LogView({ title = 'URUTAN KEJADIAN' }) {
  const [, tick] = useState(0);
  useEffect(() => { const i = setInterval(() => tick((n) => n + 1), 100); return () => clearInterval(i); }, []);
  return (<><div className="out-label">{title}</div><pre className="out">{logLines.length ? logLines.join('\n') : '(kosong)'}</pre></>);
}

// ---------- 1. side effect di badan komponen => loop tak berujung (ditangkap Error Boundary)
class Boundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  render() {
    if (!this.state.error) return this.props.children;
    return (<div className="card"><p className="err-title">{this.state.error.message}</p></div>);
  }
}
function LoopBug() {
  const [places, setPlaces] = useState([]);
  // SALAH: menyetel state langsung saat render => render lagi => menyetel lagi => ...
  setPlaces(sortByDistance(PLACES, -6.2, 106.8));
  return <p>{places.length} tempat</p>;
}
function LoopDemo() { return <Boundary><LoopBug /></Boundary>; }

// ---------- 2. dasar useEffect: urutan render dan efek
let renderNo = 0;
function BasicPlaces() {
  const [places, setPlaces] = useState([]);
  renderNo += 1;
  log(`render #${renderNo}, places.length = ${places.length}`);

  useEffect(() => {
    log('efek berjalan: meminta lokasi');
    fakeGetCurrentPosition((pos) => {
      log('lokasi diterima, setPlaces(...)');
      setPlaces(sortByDistance(PLACES, pos.coords.latitude, pos.coords.longitude));
    });
  }, []);

  return (
    <div className="card">
      <ul id="list">{places.length === 0 ? <li>Mengurutkan tempat berdasarkan jarak...</li> : places.map((p) => <li key={p.id}>{p.title} ({p.km} km)</li>)}</ul>
    </div>
  );
}
function BasicDemo() { return (<><BasicPlaces /><LogView /></>); }

// ---------- 3. tidak semua side effect butuh useEffect
const KEY = 'demo-selected';
const initial = JSON.parse(localStorage.getItem(KEY)) || []; // dibaca sekali saat berkas dimuat
function NoEffectDemo() {
  const [picked, setPicked] = useState(initial);
  const [stored, setStored] = useState(localStorage.getItem(KEY));
  function pick(title) {
    setPicked((p) => (p.includes(title) ? p : [title, ...p]));
    const ids = JSON.parse(localStorage.getItem(KEY)) || [];
    if (!ids.includes(title)) localStorage.setItem(KEY, JSON.stringify([title, ...ids])); // di event handler
    setStored(localStorage.getItem(KEY));
  }
  function clearAll() { localStorage.removeItem(KEY); setPicked([]); setStored(localStorage.getItem(KEY)); }
  return (
    <div className="card">
      <div className="row">
        <button onClick={() => pick('Borobudur')}>Pilih Borobudur</button>
        <button onClick={() => pick('Kuta')}>Pilih Kuta</button>
        <button onClick={clearAll}>Hapus semua</button>
      </div>
      <p>State <code>picked</code>: <strong id="picked">{picked.length ? picked.join(', ') : '(kosong)'}</strong></p>
      <div className="out-label">ISI localStorage["{KEY}"]</div>
      <pre className="out" id="stored">{stored ?? 'null'}</pre>
    </div>
  );
}

// ---------- 4. dependensi
const runs = { tanpa: 0, kosong: 0, count: 0 };
// Tampilan hitungan dipisah ke komponen sendiri supaya polling-nya tidak ikut merender DepsDemo
function RunsView() {
  const [, tick] = useState(0);
  useEffect(() => { const i = setInterval(() => tick((n) => n + 1), 100); return () => clearInterval(i); }, []);
  return (
    <>
      <div className="out-label">BERAPA KALI EFEK BERJALAN</div>
      <pre className="out" id="runs">{`tanpa array   : ${runs.tanpa}\n[]            : ${runs.kosong}\n[count]       : ${runs.count}`}</pre>
    </>
  );
}
function DepsDemo() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);
  useEffect(() => { runs.tanpa += 1; });          // tanpa array
  useEffect(() => { runs.kosong += 1; }, []);     // []
  useEffect(() => { runs.count += 1; }, [count]); // [count]
  return (
    <div className="card">
      <p>count = <strong>{count}</strong>, other = <strong>{other}</strong></p>
      <div className="row">
        <button id="b-count" onClick={() => setCount((c) => c + 1)}>count + 1</button>
        <button id="b-other" onClick={() => setOther((o) => o + 1)}>other + 1</button>
      </div>
      <RunsView />
    </div>
  );
}

// ---------- 5. cleanup
function Confirm({ onConfirm }) {
  useEffect(() => {
    log('setup: timer 2 detik dibuat');
    const timer = setTimeout(() => { log('timer selesai: onConfirm() dipanggil'); onConfirm(); }, 2000);
    return () => { log('cleanup: timer dibatalkan'); clearTimeout(timer); };
  }, [onConfirm]);
  return <p className="warn">Komponen Confirm sedang tampil (timer berjalan)</p>;
}
function CleanupDemo() {
  const [show, setShow] = useState(true);
  const onConfirm = useCallback(() => {}, []);
  return (
    <div className="card">
      <div className="row"><button id="toggle" onClick={() => setShow((s) => !s)}>{show ? 'Sembunyikan (unmount)' : 'Tampilkan lagi (mount)'}</button></div>
      {show && <Confirm onConfirm={onConfirm} />}
      <LogView />
    </div>
  );
}

// ---------- 6. useCallback
function Child({ label, onTimeout }) {
  useEffect(() => { log(`efek "${label}" dijalankan ulang`); }, [onTimeout]);
  return null;
}
function CallbackDemo() {
  const [n, setN] = useState(0);
  const stable = useCallback(() => {}, []);
  return (
    <div className="card">
      <p>Induk dirender ulang: <strong>{n}</strong> kali</p>
      <div className="row"><button id="rerender" onClick={() => setN((x) => x + 1)}>Render ulang induk</button></div>
      <Child label="fungsi biasa" onTimeout={() => {}} />
      <Child label="useCallback" onTimeout={stable} />
      <LogView />
    </div>
  );
}

// ---------- 7. progress bar
function ProgressDemo() {
  return (
    <div className="card">
      <p>Hitung mundur 3 detik dengan <code>setInterval</code> + cleanup:</p>
      <ProgressBar timer={3000} />
    </div>
  );
}

const STEPS = { loop: LoopDemo, basic: BasicDemo, noeffect: NoEffectDemo, deps: DepsDemo, cleanup: CleanupDemo, callback: CallbackDemo, progress: ProgressDemo };
export default function App() {
  const View = STEPS[step] || BasicDemo;
  return <main className="stage"><View /></main>;
}
