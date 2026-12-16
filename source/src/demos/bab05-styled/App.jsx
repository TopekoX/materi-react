import { lazy, Suspense } from 'react';
import Header from './components/Header.jsx';
import AuthInputs from './components/AuthInputs.jsx';
import './index.css';

// ?step=intro (114), flexible (115), builtin (116: prop "invalid" tanpa $), dynamic (116)
const Intro = lazy(() => import('./steps/Intro.jsx'));
const Flexible = lazy(() => import('./steps/Flexible.jsx'));
const BuiltinProp = lazy(() => import('./steps/BuiltinProp.jsx'));
const Dynamic = lazy(() => import('./steps/Dynamic.jsx'));

const steps = {
  intro: Intro,
  flexible: Flexible,
  builtin: BuiltinProp,
  dynamic: Dynamic,
};
const step = new URLSearchParams(window.location.search).get('step');
const Form = step in steps ? steps[step] : AuthInputs;

export default function App() {
  return (
    <div id="wrap">
      <Header />
      <main>
        <Suspense>
          <Form />
        </Suspense>
      </main>
    </div>
  );
}
