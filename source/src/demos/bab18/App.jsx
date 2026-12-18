import { lazy, Suspense } from 'react';

// Tahap dipilih lewat path: /bab18/s11/... (basename diatur di ../rr.js).
const stages = import.meta.glob('./s*/Root.jsx');
const step = window.location.pathname.split('/')[2] || 's11';
const loader = stages[`./${step}/Root.jsx`] || stages['./s11/Root.jsx'];
const Root = lazy(loader);

export default function App() {
  return (
    <Suspense fallback={null}>
      <Root />
    </Suspense>
  );
}
