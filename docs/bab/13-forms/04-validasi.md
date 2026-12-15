# Validasi

Validasi memastikan data yang masuk benar sebelum diproses. Kita bahas kapan sebaiknya memeriksanya agar pengguna tidak merasa terganggu.


```jsx
const emailInvalid = touched.email && !values.email.includes('@');
{emailInvalid && <p className="error">Email tidak valid</p>}
```

Validasi bisa pada: tiap ketikan, saat *blur* (kehilangan fokus), atau saat submit. Kombinasi blur + ketikan setelah disentuh memberi UX terbaik.
