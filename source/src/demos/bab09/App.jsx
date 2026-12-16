import './fake-geolocation.js';
import FinalApp from './FinalApp.jsx';
import LoopApp from './steps/LoopApp.jsx';
import RedundantApp from './steps/RedundantApp.jsx';
import makeApp from './steps/makeApp.jsx';
import Modal from './components/Modal.jsx';
import ModalEmptyDeps from './steps/ModalEmptyDeps.jsx';
import ModalInRender from './steps/ModalInRender.jsx';
import ModalNoOnClose from './steps/ModalNoOnClose.jsx';
import ModalOpenProp from './steps/ModalOpenProp.jsx';
import DCCleanup from './steps/DCCleanup.jsx';
import DCDeps from './steps/DCDeps.jsx';
import DCInterval from './steps/DCInterval.jsx';
import DCIntervalNoCleanup from './steps/DCIntervalNoCleanup.jsx';
import DCPlain from './steps/DCPlain.jsx';
import DCTimeout from './steps/DCTimeout.jsx';
import './index.css';

// ?step= menampilkan tahap tertentu di video; tanpa step = versi akhir
const steps = {
  loop: LoopApp,
  redundant: RedundantApp,
  'open-prop': makeApp({ Modal: ModalOpenProp, DeleteConfirmation: DCPlain }),
  'in-render': makeApp({ Modal: ModalInRender, DeleteConfirmation: DCPlain }),
  'empty-deps': makeApp({ Modal: ModalEmptyDeps, DeleteConfirmation: DCPlain }),
  'esc': makeApp({ Modal: ModalNoOnClose, DeleteConfirmation: DCPlain }),
  'no-cleanup': makeApp({ Modal: Modal, DeleteConfirmation: DCTimeout }),
  'cleanup': makeApp({ Modal: Modal, DeleteConfirmation: DCCleanup }),
  'function-deps': makeApp({ Modal: Modal, DeleteConfirmation: DCDeps, keepOpen: true, stable: false }),
  'use-callback': makeApp({ Modal: Modal, DeleteConfirmation: DCDeps, keepOpen: true }),
  'interval-no-cleanup': makeApp({ Modal: Modal, DeleteConfirmation: DCIntervalNoCleanup }),
  'interval': makeApp({ Modal: Modal, DeleteConfirmation: DCInterval }),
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
