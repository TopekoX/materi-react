import { lazy, Suspense } from 'react';

// ?step=s06 memilih tahap (lihat tabel di source/README.md).
const stages = import.meta.glob('./s*/Root.jsx');
const params = new URLSearchParams(location.search);
const step = params.get('step') || 's06';
const loader = stages[`./${step}/Root.jsx`] || stages['./s06/Root.jsx'];
const Root = lazy(loader);

export default function App() {
  return (
    <Suspense fallback={null}>
      <Root />
    </Suspense>
  );
}
