import Header from './components/Header.jsx';
import AuthInputs from './components/AuthInputs.jsx';
import './index.css';

export default function App() {
  return (
    <div id="wrap">
      <Header />
      <main>
        <AuthInputs />
      </main>
    </div>
  );
}
