import Shell from '../../shared/Shell.jsx';
import LogPanel from './LogPanel.jsx';
import './signup.css';
import './opinions.css';

// Berkas tiap tahap diambil dari kode resmi kursus (folder 17b Form Actions).
const modules = import.meta.glob('./{a,o}[0-9]*/**/*.jsx', { eager: true });

const signupSteps = {
  action: ['a02', 'What are Form Actions? · action pertama'],
  validation: ['a03', 'Adding Validation Checks'],
  actionstate: ['a04', 'Managing Form-dependent State with useActionState()'],
  basics: ['a05', 'Using User Input + Moving the Action Function'],
};

const opinionSteps = {
  'opinion-start': ['o06', 'A Demo App: Introduction'],
  practice: ['o07', 'Handling Form Submission (latihan)'],
  async: ['o08', 'Working with Asynchronous Form Actions'],
  status: ['o09', 'Updating the UI with useFormStatus()'],
  multiple: ['o10', 'Registering Multiple Form Actions'],
  pending: ['o11', 'Using the "pending" State'],
  optimistic: ['o12', 'Adding Optimistic Updating'],
};

export default function App() {
  const step = new URLSearchParams(window.location.search).get('step') || 'optimistic';

  if (signupSteps[step]) {
    const [stage, label] = signupSteps[step];
    const Signup = modules[`./${stage}/components/Signup.jsx`].default;
    return (
      <Shell title={`Bab 13 · ${label}`}>
        <div className="fx"><Signup /></div>
        <LogPanel />
      </Shell>
    );
  }

  const [stage, label] = opinionSteps[step] || opinionSteps.optimistic;
  const { OpinionsContextProvider } = modules[`./${stage}/store/opinions-context.jsx`];
  const { NewOpinion } = modules[`./${stage}/components/NewOpinion.jsx`];
  const { Opinions } = modules[`./${stage}/components/Opinions.jsx`];

  return (
    <Shell title={`Bab 13 · ${label}`}>
      <div className="ob">
        <OpinionsContextProvider>
          <NewOpinion />
          <Opinions />
        </OpinionsContextProvider>
      </div>
      <LogPanel />
    </Shell>
  );
}
