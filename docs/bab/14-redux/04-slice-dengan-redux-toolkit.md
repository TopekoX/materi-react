# Slice dengan Redux Toolkit

*Slice* adalah potongan state beserta aturan perubahannya. Redux Toolkit membuatnya sangat ringkas dibanding Redux lama.


```js
import { createSlice, configureStore } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { counter: 0, showCounter: true },
  reducers: {
    increment(state) { state.counter++; },
    decrement(state) { state.counter--; },
    increase(state, action) { state.counter += action.payload; },
    toggle(state) { state.showCounter = !state.showCounter; },
  },
});

export const counterActions = counterSlice.actions;
export const store = configureStore({ reducer: { counter: counterSlice.reducer } });
```

**Penjelasan:** RTK memakai **Immer**, jadi di dalam reducer kita boleh menulis gaya "mutasi" (`state.counter++`) — aslinya menghasilkan state baru secara immutable. `createSlice` otomatis membuat action creators.
