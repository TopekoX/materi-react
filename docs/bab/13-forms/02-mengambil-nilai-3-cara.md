# Mengambil Nilai: 3 Cara

Ada tiga cara mengambil isi input: lewat state, ref, atau `FormData`. Masing-masing punya situasi yang paling cocok.


**a) State (setiap ketikan)**

```jsx
const [values, setValues] = useState({ email: '', password: '' });

function handleChange(identifier, value) {
  setValues((prev) => ({ ...prev, [identifier]: value }));
}

<input value={values.email} onChange={(e) => handleChange('email', e.target.value)} />
```

**b) Ref (saat submit)**

```jsx
const email = useRef();
<input ref={email} />
// email.current.value
```

**c) FormData (paling ringkas)**

```jsx
function handleSubmit(event) {
  event.preventDefault();
  const fd = new FormData(event.target);
  const data = Object.fromEntries(fd.entries());
  const hobbies = fd.getAll('hobbies'); // untuk checkbox ganda
}
```

**Penjelasan:** FormData membaca semua input ber-`name`. Nyaman untuk form besar tanpa banyak state.

| Cara | Cocok untuk |
|---|---|
| State | validasi tiap ketikan |
| Ref | form kecil |
| FormData | form besar, submit sekali |
