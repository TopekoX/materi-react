# Menyiapkan Masalah Timer

> **Sesuai video:** Section 11 · lecture 188 "Preparing Another Problem That Can Be Fixed with useEffect"

## Pengantar

Fitur baru: modal otomatis mengonfirmasi penghapusan setelah 3 detik.

## `setTimeout` di komponen

```jsx
  console.log('TIMER SET');
  setTimeout(() => {
    onConfirm();
  }, 3000);
```

**Masalah 1:** `DeleteConfirmation` selalu ada di DOM walau dialog tersembunyi, sehingga timer mulai saat `App` pertama dirender. Solusinya, `Modal` hanya merender `children` saat terbuka:

```jsx
{open ? children : null}
```

(Bisa juga di `App`: `{modalIsOpen && <DeleteConfirmation />}`; di `Modal` lebih rapi.)

**Masalah 2:** timer tidak dihentikan saat komponen hilang. **Output** (`/?demo=bab09&step=no-cleanup`): buka modal untuk Mount Bromo, klik **No**; sekitar 3 detik kemudian tempat itu **tetap terhapus**:

![Tempat terhapus walau memilih No](../../assets/img/bab09-tanpa-cleanup.png)

## Ringkasan

- Timer terus berjalan walau komponennya sudah tidak dirender.
