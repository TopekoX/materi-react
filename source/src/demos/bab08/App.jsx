import FinalApp from './FinalApp.jsx';
import DrillingApp from './steps/DrillingApp.jsx';
import CompositionApp from './steps/CompositionApp.jsx';
import NoValueApp from './steps/NoValueApp.jsx';
import EmptyValueApp from './steps/EmptyValueApp.jsx';
import StateValueApp from './steps/StateValueApp.jsx';
import ConsumerApp from './steps/ConsumerApp.jsx';
import ReducerStubApp from './steps/ReducerStubApp.jsx';
import './index.css';

// ?step= menampilkan tahap tertentu di video; tanpa step = versi akhir
const steps = {
  'drilling': DrillingApp,
  'composition': CompositionApp,
  'no-value': NoValueApp,
  'empty-value': EmptyValueApp,
  'state-value': StateValueApp,
  'consumer': ConsumerApp,
  'reducer-stub': ReducerStubApp,
};
const step = new URLSearchParams(window.location.search).get('step');
const View = steps[step] ?? FinalApp;

export default function App() {
  return (
    <div id="wrap">
      <View />
    </div>
  );
}
