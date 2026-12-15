import { createContext, use, useReducer, useState } from 'react';
import './steps.css';

const step = new URLSearchParams(window.location.search).get('step') || 'drilling';

// ---------- 1. Prop drilling: addItem diteruskan lewat 3 lapis
function DrillShop({ onAddItem }) { return <DrillList onAddItem={onAddItem} />; }
function DrillList({ onAddItem }) { return <DrillProduct onAddItem={onAddItem} />; }
function DrillProduct({ onAddItem }) {
  return <button onClick={() => onAddItem('Kopi')}>Tambah Kopi</button>;
}
function Drilling() {
  const [items, setItems] = useState([]);
  return (
    <div className="card">
      <p className="path">App → Shop → ProductList → Product  <em>(onAddItem melewati 3 komponen)</em></p>
      <DrillShop onAddItem={(name) => setItems((p) => [...p, name])} />
      <p>Isi keranjang: <strong>{items.length ? items.join(', ') : '(kosong)'}</strong></p>
    </div>
  );
}

// ---------- 2. Context tanpa Provider -> memakai nilai default
const DemoContext = createContext({ items: [], note: 'nilai default dari createContext' });
function ReadDefault() {
  const value = use(DemoContext);
  return <pre className="out">{JSON.stringify(value, null, 2)}</pre>;
}
function ContextDefault() {
  return (
    <div className="card">
      <p>Komponen ini membaca context <strong>tanpa</strong> Provider:</p>
      <ReadDefault />
    </div>
  );
}

// ---------- 3. Provider + state: dua cabang yang berjauhan berbagi data
const CartCtx = createContext({ items: [], add: () => {} });
function Provider({ children }) {
  const [items, setItems] = useState([]);
  return <CartCtx value={{ items, add: (name) => setItems((p) => [...p, name]) }}>{children}</CartCtx>;
}
function HeaderBadge() {
  const { items } = use(CartCtx);
  return <span className="badge">Keranjang ({items.length})</span>;
}
function DeepButton() {
  const { add } = use(CartCtx);
  return <button onClick={() => add('Kopi')}>Tambah Kopi</button>;
}
function ProviderState() {
  return (
    <Provider>
      <div className="card">
        <header className="bar"><strong>Header</strong><HeaderBadge /></header>
        <main className="deep"><div><div><DeepButton /></div></div></main>
      </div>
    </Provider>
  );
}

// ---------- 4. Konsumsi context: dua cara (use & useContext)
function ReadCount() {
  const { items } = use(CartCtx);
  return <p>Jumlah item dibaca dengan <code>use(CartCtx)</code>: <strong>{items.length}</strong></p>;
}
function ConsumeDemo() {
  return (
    <Provider>
      <div className="card">
        <ReadCount />
        <DeepButton />
      </div>
    </Provider>
  );
}

// ---------- 5. useReducer: aksi dicatat
function counterReducer(state, action) {
  switch (action.type) {
    case 'INCREMENT': return { count: state.count + action.amount };
    case 'RESET': return { count: 0 };
    default: return state;
  }
}
function ReducerDemo() {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });
  const [log, setLog] = useState([]);
  function send(action) {
    setLog((l) => [...l, JSON.stringify(action)]);
    dispatch(action);
  }
  return (
    <div className="card">
      <p>count = <strong id="count">{state.count}</strong></p>
      <div className="row">
        <button onClick={() => send({ type: 'INCREMENT', amount: 1 })}>+1</button>
        <button onClick={() => send({ type: 'INCREMENT', amount: 5 })}>+5</button>
        <button onClick={() => send({ type: 'RESET' })}>Reset</button>
      </div>
      <div className="out-label">AKSI YANG DIKIRIM (dispatch)</div>
      <pre className="out" id="log">{log.length ? log.join('\n') : '(belum ada)'}</pre>
    </div>
  );
}

const STEPS = { drilling: Drilling, 'context-default': ContextDefault, 'provider-state': ProviderState, consume: ConsumeDemo, reducer: ReducerDemo };

export default function App() {
  const View = STEPS[step] || Drilling;
  return <main className="stage"><View /></main>;
}
