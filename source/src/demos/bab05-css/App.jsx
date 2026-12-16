import { lazy, Suspense } from 'react';
import Header from './components/Header.jsx';
import AuthInputs from './components/AuthInputs.jsx';
import './index.css';

// ?step=scope (lecture 109), ?step=and (peringatan className={false}, lecture 112)
const ScopeDemo = lazy(() => import('./ScopeDemo.jsx'));
const AuthInputsAnd = lazy(() => import('./components/AuthInputsAnd.jsx'));

const steps = {
  scope: ScopeDemo,
  and: AuthInputsAnd,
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
