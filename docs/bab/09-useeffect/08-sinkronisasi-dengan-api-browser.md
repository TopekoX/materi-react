# Sinkronisasi dengan API Browser

> **Sesuai video:** Section 11 · lecture 185 "Using useEffect for Syncing With Browser APIs"

## Pengantar

Kita ingin nilai prop `open` menentukan pemanggilan `showModal()` atau `close()`.

## Percobaan tanpa `useEffect`

```jsx
  const dialog = useRef();

  if (open) {
    dialog.current.showModal();
  } else {
    dialog.current.close();
  }
```

**Output** (`/?demo=bab09&step=in-render`): halaman kosong. Console, hasil nyata:

```text
TypeError: Cannot read properties of undefined (reading 'close')
    at Modal (.../steps/ModalInRender.jsx:26:20)
```

Pada eksekusi pertama, JSX belum diproses sehingga `dialog.current` belum terhubung ke elemen `<dialog>`.

## Solusi: `useEffect`

Efek berjalan **setelah** komponen selesai, saat ref sudah terhubung:

```jsx
  useEffect(() => {
    if (open) {
      dialog.current.showModal();
    } else {
      dialog.current.close();
    }
  }, [open]);
```

Di sini `useEffect` dipakai untuk **menyinkronkan** nilai prop/state ke API DOM. Editor memberi peringatan bila `open` belum ditulis di array dependensi; itu dibahas berikutnya.

## Ringkasan

- Gunakan efek untuk memanggil method DOM yang mengikuti nilai prop atau state.
