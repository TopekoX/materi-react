import Shell from '../../shared/Shell.jsx';
import LogPanel from './LogPanel.jsx';
import Native from './custom/Native.jsx';
import { ResetType, ResetState, ResetTarget } from './custom/ResetDemos.jsx';
import './index.css';

// Setiap step memakai berkas resmi kursus (folder 17 Forms User Input) pada tahap yang sesuai.
const modules = import.meta.glob('./s*/components/*.jsx', { eager: true });

const steps = {
  prevent: ['s02', 'Login', 'Lecture 254 · onSubmit + preventDefault'],
  state: ['s03', 'Login', 'Lecture 255 · state + handler generik'],
  refs: ['s04', 'Login', 'Lecture 256 · ref'],
  formdata: ['s05', 'Signup', 'Lecture 257 · FormData'],
  keystroke: ['s06', 'StateLogin', 'Lecture 259 · validasi tiap ketikan'],
  blur: ['s07', 'StateLogin', 'Lecture 260 · validasi saat blur'],
  submission: ['s08', 'Login', 'Lecture 261 · validasi saat submit'],
  builtin: ['s09', 'Signup', 'Lecture 262-263 · validasi bawaan browser'],
  mixed: ['s10', 'Signup', 'Lecture 263 · bawaan browser + logika sendiri'],
  input: ['s10', 'StateLogin', 'Lecture 264 · komponen Input'],
  outsource: ['s11', 'StateLogin', 'Lecture 265 · validasi dipisah'],
  useinput: ['s12', 'StateLogin', 'Lecture 266 · hook useInput'],
};

export default function App() {
  const step = new URLSearchParams(window.location.search).get('step') || 'useinput';
  let content;
  let title;

  if (step === 'native') {
    content = <Native />;
    title = 'Lecture 254 · onClick di dalam form';
  } else if (step === 'reset-type') {
    content = <ResetType />;
    title = 'Lecture 258 · reset';
  } else if (step === 'reset-state') {
    content = <ResetState />;
    title = 'Lecture 258 · reset';
  } else if (step === 'reset-target') {
    content = <ResetTarget />;
    title = 'Lecture 258 · reset';
  } else {
    const [stage, name, label] = steps[step] || steps.useinput;
    const Component = modules[`./${stage}/components/${name}.jsx`].default;
    content = <Component />;
    title = label;
  }

  return (
    <Shell title={`Bab 13 · ${title}`}>
      <div className="fx">{content}</div>
      <LogPanel />
    </Shell>
  );
}
