import { Provider } from 'react-redux';
import './index.css';
import App from './App';
import store from './store/index';
import StatePanel, { ensurePatched } from '../StatePanel';
ensurePatched(store); // pasang log SEBELUM komponen memanggil useDispatch
export default function Root() {
  return (
    <>
      <Provider store={store}>
        <App />
      </Provider>
      <StatePanel store={store} />
    </>
  );
}
