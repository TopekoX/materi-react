// Lecture 307 — "Exploring The Core Redux Concepts" (tahap awal).
const redux = require('redux');

const counterReducer = (state = { counter: 0 }, action) => {
  return {
    counter: state.counter + 1,
  };
};

const store = redux.createStore(counterReducer);

const counterSubscriber = () => {
  const latestState = store.getState();
  console.log(latestState);
};

store.subscribe(counterSubscriber);

console.log('Setelah createStore:', store.getState());
store.dispatch({ type: 'increment' });
