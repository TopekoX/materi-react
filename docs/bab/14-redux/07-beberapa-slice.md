# Beberapa Slice

Aplikasi besar biasanya punya beberapa slice, masing-masing mengurus satu bagian data.


```js
export const store = configureStore({
  reducer: { counter: counterSlice.reducer, auth: authSlice.reducer },
});
```
