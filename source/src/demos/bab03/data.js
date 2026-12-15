import componentsImg from './assets/components.svg';
import jsxImg from './assets/jsx-ui.svg';
import propsImg from './assets/config.svg';
import stateImg from './assets/state-mgmt.svg';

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
