import { useState } from 'react';
import reactImg from '../bab03/assets/react-core-concepts.svg';
import Header from '../bab03/components/Header/Header.jsx';
import CoreConcept from '../bab03/components/CoreConcept.jsx';
import TabButton from '../bab03/components/TabButton.jsx';
import { CORE_CONCEPTS, EXAMPLES } from '../bab03/data.js';
import '../bab03/index.css';
import './steps.css';

const step = new URLSearchParams(window.location.search).get('step') || 'jsx';

// Sub-bab "JSX & Komponen React"
function StepJsx() {
  return (
    <div>
      <h2>Time to get started!</h2>
    </div>
  );
}

// Sub-bab "Membuat & Memakai Komponen Kustom" (belum ada CSS komponen)
function PlainHeader() {
  return (
    <header className="plain">
      <img src={reactImg} alt="Stylized atom" width="64" />
      <h1>React Essentials</h1>
      <p>Fundamental React concepts you will need for almost any app you are going to build!</p>
    </header>
  );
}
function StepHeaderPlain() {
  return (
    <div>
      <PlainHeader />
      <main>
        <h2>Time to get started!</h2>
      </main>
    </div>
  );
}

// Sub-bab "Props": dua CoreConcept manual
function StepProps() {
  return (
    <ul className="plainlist">
      <CoreConcept title="Components" description="The core UI building block." image={CORE_CONCEPTS[0].image} />
      <CoreConcept title="JSX" description="Return (potentially) dynamic HTML(ish) code." image={CORE_CONCEPTS[1].image} />
    </ul>
  );
}

// Sub-bab "Komposisi children": TabButton tanpa gaya aktif
function StepChildren() {
  return (
    <menu>
      <TabButton>Components</TabButton>
      <TabButton>JSX</TabButton>
      <TabButton>Props</TabButton>
      <TabButton>State</TabButton>
    </menu>
  );
}

// Sub-bab "Event" / "Fungsi sebagai props"
function StepEvent() {
  function handleSelect(selectedButton) {
    console.log('[event]', selectedButton);
  }
  return (
    <div>
      <menu>
        <TabButton onSelect={() => handleSelect('components')}>Components</TabButton>
        <TabButton onSelect={() => handleSelect('jsx')}>JSX</TabButton>
      </menu>
      <p className="hint">Buka console browser lalu klik tombol.</p>
    </div>
  );
}

// Sub-bab "Cara yang SALAH": variabel biasa
function StepWrong() {
  let tabContent = 'Please click a button';
  function handleSelect(selectedButton) {
    tabContent = selectedButton;
    console.log('[salah] tabContent sekarang =', tabContent);
  }
  return (
    <div>
      <menu>
        <TabButton onSelect={() => handleSelect('components')}>Components</TabButton>
        <TabButton onSelect={() => handleSelect('jsx')}>JSX</TabButton>
      </menu>
      <p className="result">{tabContent}</p>
    </div>
  );
}

// Sub-bab "State & Hooks"
function StepState() {
  const [selectedTopic, setSelectedTopic] = useState('Please click a button');
  return (
    <div>
      <menu>
        <TabButton onSelect={() => setSelectedTopic('components')}>Components</TabButton>
        <TabButton onSelect={() => setSelectedTopic('jsx')}>JSX</TabButton>
      </menu>
      <p className="result">{selectedTopic}</p>
    </div>
  );
}

// Sub-bab "Menurunkan data dari state"
function StepDerived() {
  const [selectedTopic, setSelectedTopic] = useState('components');
  return (
    <div>
      <menu>
        <TabButton onSelect={() => setSelectedTopic('components')}>Components</TabButton>
        <TabButton onSelect={() => setSelectedTopic('jsx')}>JSX</TabButton>
        <TabButton onSelect={() => setSelectedTopic('props')}>Props</TabButton>
        <TabButton onSelect={() => setSelectedTopic('state')}>State</TabButton>
      </menu>
      <div id="tab-content">
        <h3>{EXAMPLES[selectedTopic].title}</h3>
        <p>{EXAMPLES[selectedTopic].description}</p>
        <pre><code>{EXAMPLES[selectedTopic].code}</code></pre>
      </div>
    </div>
  );
}

// Sub-bab "Konten bersyarat"
function StepConditional() {
  const [selectedTopic, setSelectedTopic] = useState();
  let tabContent = <p>Please select a topic.</p>;
  if (selectedTopic) {
    tabContent = (
      <div id="tab-content">
        <h3>{EXAMPLES[selectedTopic].title}</h3>
      </div>
    );
  }
  return (
    <div>
      <menu>
        <TabButton onSelect={() => setSelectedTopic('components')}>Components</TabButton>
        <TabButton onSelect={() => setSelectedTopic('jsx')}>JSX</TabButton>
      </menu>
      {tabContent}
    </div>
  );
}

// Sub-bab "Styling dinamis"
function StepStyling() {
  const [selectedTopic, setSelectedTopic] = useState('components');
  return (
    <menu>
      {['components', 'jsx', 'props', 'state'].map((t) => (
        <TabButton key={t} isSelected={selectedTopic === t} onSelect={() => setSelectedTopic(t)}>
          {EXAMPLES[t].title}
        </TabButton>
      ))}
    </menu>
  );
}

// Sub-bab "List dinamis"
function StepList() {
  return (
    <section id="core-concepts">
      <h2>Core Concepts</h2>
      <ul>
        {CORE_CONCEPTS.map((conceptItem) => (
          <CoreConcept key={conceptItem.title} {...conceptItem} />
        ))}
      </ul>
    </section>
  );
}

const STEPS = {
  jsx: StepJsx,
  header: StepHeaderPlain,
  dynamic: Header,
  props: StepProps,
  children: StepChildren,
  event: StepEvent,
  wrong: StepWrong,
  state: StepState,
  derived: StepDerived,
  conditional: StepConditional,
  styling: StepStyling,
  list: StepList,
};

export default function App() {
  const Step = STEPS[step] || StepJsx;
  return (
    <div className="step">
      <Step />
    </div>
  );
}
