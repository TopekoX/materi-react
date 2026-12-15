import { createElement, Fragment, useEffect, useRef, useState } from 'react';
import Shell from '../../shared/Shell.jsx';
import assetImg from './assets-img.svg';
import './steps.css';

const step = new URLSearchParams(window.location.search).get('step') || 'createelement';

// Menampilkan DOM hasil render yang sebenarnya (innerHTML dari wadah)
function pretty(html) {
  let depth = 0;
  return html
    .replace(/></g, '>\n<')
    .split('\n')
    .map((line) => {
      if (/^<\//.test(line)) depth = Math.max(0, depth - 1);
      const out = '  '.repeat(depth) + line;
      if (/^<[^/!][^>]*[^/]>$/.test(line) && !/<\/.+>$/.test(line)) depth += 1;
      return out;
    })
    .join('\n');
}

function Preview({ children }) {
  const ref = useRef();
  const [html, setHtml] = useState('');
  useEffect(() => {
    setHtml(pretty(ref.current.innerHTML));
  });
  return (
    <>
      <div className="preview" ref={ref}>{children}</div>
      <div className="out-label">DOM HASIL RENDER</div>
      <pre className="out">{html}</pre>
    </>
  );
}

// --- Sub-bab: tanpa JSX
function CreateElementDemo() {
  return createElement(
    'div',
    { id: 'content' },
    createElement('h1', null, 'Halo'),
    createElement('p', null, 'Ditulis tanpa JSX')
  );
}

// --- Sub-bab: Fragment
function Info() {
  return (
    <>
      <h2>Judul</h2>
      <p>Paragraf</p>
    </>
  );
}

// --- Sub-bab: props tidak diteruskan / diteruskan
function SectionLost({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
function SectionForward({ title, children, ...props }) {
  return (
    <section {...props}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

// --- Sub-bab: slot, tipe dinamis, default
function Tabs({ children, buttons, ButtonsContainer = 'menu' }) {
  return (
    <>
      <ButtonsContainer>{buttons}</ButtonsContainer>
      {children}
    </>
  );
}

// --- Sub-bab: public vs assets
function Assets() {
  return (
    <div className="imgs">
      <img src={assetImg} alt="dari src/assets" width="64" />
      <img src="/logo-public.svg" alt="dari public" width="64" />
    </div>
  );
}

const STEPS = {
  createelement: ['createElement tanpa JSX', () => <Preview><CreateElementDemo /></Preview>],
  fragment: ['Fragment', () => <Preview><Info /></Preview>],
  'props-lost': ['Props tidak diteruskan', () => (
    <Preview>
      <SectionLost title="Examples" id="examples" className="box"><p>Isi section</p></SectionLost>
    </Preview>
  )],
  'props-forward': ['Props diteruskan dengan ...props', () => (
    <Preview>
      <SectionForward title="Examples" id="examples" className="box"><p>Isi section</p></SectionForward>
    </Preview>
  )],
  slots: ['Beberapa slot JSX', () => (
    <Preview>
      <Tabs buttons={<><button>Components</button><button>JSX</button></>}>
        <p>Isi tab</p>
      </Tabs>
    </Preview>
  )],
  dyntype: ['Tipe komponen dinamis', () => (
    <Preview>
      <Tabs ButtonsContainer="ul" buttons={<><li>Components</li><li>JSX</li></>}>
        <p>Isi tab</p>
      </Tabs>
    </Preview>
  )],
  default: ['Nilai default props (tanpa ButtonsContainer)', () => (
    <Preview>
      <Tabs buttons={<><button>Components</button><button>JSX</button></>}>
        <p>Isi tab</p>
      </Tabs>
    </Preview>
  )],
  assets: ['src/assets vs public', () => <Preview><Assets /></Preview>],
};

export default function App() {
  const [title, View] = STEPS[step] || STEPS.createelement;
  return (
    <Shell title={`Bab 4 · ${title}`}>
      <View />
    </Shell>
  );
}
