// Lecture 307 — error "Cannot read properties of undefined" bila state tanpa nilai default.
const redux = require('redux');

const counterReducer = (state, action) => {
  return {
    counter: state.counter + 1,
  };
};

const store = redux.createStore(counterReducer);
