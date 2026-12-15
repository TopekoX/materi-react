# Kode Lengkap

Kode lengkap aplikasi *React Essentials* beserta tampilan akhirnya. Proyeknya bisa dijalankan dari folder `source/src/demos/bab03`.


**`src/data.js`**

```js
import componentsImg from './assets/components.png';
import jsxImg from './assets/jsx-ui.png';
import propsImg from './assets/config.png';
import stateImg from './assets/state-mgmt.png';

export const CORE_CONCEPTS = [
  { image: componentsImg, title: 'Components', description: 'The core UI building block.' },
  { image: jsxImg, title: 'JSX', description: 'Return (potentially) dynamic HTML(ish) code.' },
  { image: propsImg, title: 'Props', description: 'Make components configurable (and reusable).' },
  { image: stateImg, title: 'State', description: 'React-managed data which, when changed, causes the component to re-render.' },
];

export const EXAMPLES = {
  components: {
    title: 'Components',
    description: 'Components are the building blocks of React apps.',
    code: `function Welcome() {\n  return <h1>Hello, World!</h1>;\n}`,
  },
  jsx: {
    title: 'JSX',
    description: 'JSX is a syntax extension that lets you write HTML-like code.',
    code: `<div>\n  <h1>Welcome {name}</h1>\n</div>`,
  },
  props: {
    title: 'Props',
    description: 'Components accept arbitrary inputs called props.',
    code: `<Welcome name="Sarah" />`,
  },
  state: {
    title: 'State',
    description: 'State allows components to change output over time.',
    code: `const [enabled, setEnabled] = useState(false);`,
  },
};
```

**`src/components/Header/Header.jsx`**

```jsx
import reactImg from '../../assets/react-core-concepts.png';
import './Header.css';

const reactDescriptions = ['Fundamental', 'Crucial', 'Core'];

function genRandomInt(max) {
  return Math.floor(Math.random() * (max + 1));
}

export default function Header() {
  const description = reactDescriptions[genRandomInt(2)];

  return (
    <header>
      <img src={reactImg} alt="Stylized atom" />
      <h1>React Essentials</h1>
      <p>{description} React concepts you will need for almost any app you are going to build!</p>
    </header>
  );
}
```

**`src/components/CoreConcept.jsx`**

```jsx
export default function CoreConcept({ image, title, description }) {
  return (
    <li>
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
    </li>
  );
}
```

**`src/components/TabButton.jsx`**

```jsx
export default function TabButton({ children, isSelected, onSelect }) {
  return (
    <li>
      <button className={isSelected ? 'active' : undefined} onClick={onSelect}>
        {children}
      </button>
    </li>
  );
}
```

**`src/App.jsx`**

```jsx
import { useState } from 'react';

import Header from './components/Header/Header.jsx';
import CoreConcept from './components/CoreConcept.jsx';
import TabButton from './components/TabButton.jsx';
import { CORE_CONCEPTS, EXAMPLES } from './data.js';

function App() {
  const [selectedTopic, setSelectedTopic] = useState();

  function handleSelect(selectedButton) {
    setSelectedTopic(selectedButton);
  }

  let tabContent = <p>Please select a topic.</p>;

  if (selectedTopic) {
    tabContent = (
      <div id="tab-content">
        <h3>{EXAMPLES[selectedTopic].title}</h3>
        <p>{EXAMPLES[selectedTopic].description}</p>
        <pre>
          <code>{EXAMPLES[selectedTopic].code}</code>
        </pre>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <main>
        <section id="core-concepts">
          <h2>Core Concepts</h2>
          <ul>
            {CORE_CONCEPTS.map((conceptItem) => (
              <CoreConcept key={conceptItem.title} {...conceptItem} />
            ))}
          </ul>
        </section>

        <section id="examples">
          <h2>Examples</h2>
          <menu>
            <TabButton isSelected={selectedTopic === 'components'} onSelect={() => handleSelect('components')}>Components</TabButton>
            <TabButton isSelected={selectedTopic === 'jsx'} onSelect={() => handleSelect('jsx')}>JSX</TabButton>
            <TabButton isSelected={selectedTopic === 'props'} onSelect={() => handleSelect('props')}>Props</TabButton>
            <TabButton isSelected={selectedTopic === 'state'} onSelect={() => handleSelect('state')}>State</TabButton>
          </menu>
          {tabContent}
        </section>
      </main>
    </div>
  );
}

export default App;
```

**Output akhir (browser), sebelum tombol diklik:**

![React Essentials, tampilan awal](../../assets/img/bab03-awal.png)

**Setelah tombol "JSX" diklik** (tombol aktif menyala kuning dan konten tab muncul):

![React Essentials setelah tab JSX dipilih](../../assets/img/bab03-tab-jsx.png)

Sketsa teks tampilan awal:

```text
        [atom]
     React Essentials
 Core React concepts you will need for almost any app you are going to build!

Core Concepts
  [img] Components  - The core UI building block.
  [img] JSX         - Return (potentially) dynamic HTML(ish) code.
  [img] Props       - Make components configurable (and reusable).
  [img] State       - React-managed data which, when changed, causes the component to re-render.

Examples
  [Components] [JSX] [Props] [State]
  Please select a topic.            <- sebelum ada tombol diklik
```
