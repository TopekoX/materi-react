import Header from './components/Header.jsx';
import AuthInputs from './components/AuthInputs.jsx';
import './index.css';

export default function App() {
  return (
    <div id="wrap" className="w-[560px] mx-auto pt-2 pb-6">
      <Header />
      <main>
        <AuthInputs />
      </main>
    </div>
  );
}
