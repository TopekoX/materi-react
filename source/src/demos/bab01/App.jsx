import { useState } from 'react';
import './index.css';

const contents = [
  ['Fast & smooth UI', 'Reusable components', 'Large ecosystem'],
  ['Components', 'JSX', 'State'],
  ['Official docs', 'Community', 'Tutorials'],
  ['Declarative', 'Less manual DOM code', 'Easier to extend'],
];

export default function App() {
  const [activeContentIndex, setActiveContentIndex] = useState(0);

  return (
    <div id="tabs">
      <menu>
        <button className={activeContentIndex === 0 ? 'active' : ''} onClick={() => setActiveContentIndex(0)}>
          Why React?
        </button>
        <button className={activeContentIndex === 1 ? 'active' : ''} onClick={() => setActiveContentIndex(1)}>
          Core Features
        </button>
        <button className={activeContentIndex === 2 ? 'active' : ''} onClick={() => setActiveContentIndex(2)}>
          Related Resources
        </button>
        <button className={activeContentIndex === 3 ? 'active' : ''} onClick={() => setActiveContentIndex(3)}>
          React vs JS
        </button>
      </menu>
      <div id="tab-content">
        <ul>
          {contents[activeContentIndex].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
