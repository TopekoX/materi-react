import { Component } from 'react';
import Shell from '../../shared/Shell.jsx';

// Error Boundary: menangkap error render dan menampilkannya di halaman
class ErrorBoundary extends Component {
  state = { error: null, componentStack: '' };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    this.setState({ componentStack: info.componentStack });
  }

  render() {
    const { error, componentStack } = this.state;
    if (!error) return this.props.children;

    const stackLines = (error.stack || '').split('\n').slice(0, 3).map((l) => l.replace(/http:\/\/localhost:\d+/g, '').replace(/\?t=\d+/g, ''));
    return (
      <Shell title="Bab 6 · Pesan error">
        <div id="error-box">
          <p className="err-title">{error.name}: {error.message}</p>
          <div className="out-label">STACK TRACE (3 baris pertama)</div>
          <pre className="out">{stackLines.join('\n')}</pre>
          <div className="out-label">COMPONENT STACK</div>
          <pre className="out">{componentStack.trim().split('\n').slice(0, 3).join('\n')}</pre>
        </div>
      </Shell>
    );
  }
}

function Header() {
  // BUG: variabel `nama` tidak pernah dideklarasikan
  return <h1>Halo, {nama}</h1>;
}

export default function App() {
  return (
    <ErrorBoundary>
      <Header />
    </ErrorBoundary>
  );
}
