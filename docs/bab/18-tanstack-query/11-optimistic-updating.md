# Optimistic Updating

> **Sesuai video:** Section 25 · lecture 425 (*Optimistic Updating*).

## Pengantar

Solusi biasa untuk halaman edit adalah `invalidateQueries` setelah mutasi selesai, sambil menahan navigasi dan menampilkan spinner. Alternatifnya, **optimistic updating**: UI diperbarui **seketika**, tanpa menunggu respons backend; bila backend ternyata gagal, perubahan **digulung balik**.

## Kode (`EditEvent.jsx`, tahap `s10`)

```jsx
const { mutate } = useMutation({
  mutationFn: updateEvent,
  onMutate: async (data) => {
    const newEvent = data.event;

    await queryClient.cancelQueries({ queryKey: ['events', params.id] });
    const previousEvent = queryClient.getQueryData(['events', params.id]);

    queryClient.setQueryData(['events', params.id], newEvent);

    return { previousEvent };
  },
  onError: (error, data, context) => {
    queryClient.setQueryData(['events', params.id], context.previousEvent);
  },
  onSettled: () => {
    queryClient.invalidateQueries({ queryKey: ['events', params.id] });
  },
});
```

- **`onMutate`**: berjalan *saat `mutate` dipanggil*, sebelum respons. Menerima data yang dikirim ke `mutate` (`{ id, event }`).
  - `cancelQueries` membatalkan query aktif dengan key itu supaya respons lama tidak menimpa data optimistis (mutasinya sendiri tidak dibatalkan; fungsi ini `async` karena mengembalikan promise).
  - `getQueryData` mengambil data lama **sebelum** diubah.
  - `setQueryData(key, data)` menimpa data cache; UI yang memakai key itu langsung ikut berubah.
  - Objek yang di-`return` menjadi **`context`**, di sini berisi `previousEvent`.
- **`onError(error, data, context)`**: bila mutasi gagal, `setQueryData` mengembalikan data lama dari `context.previousEvent` (rollback).
- **`onSettled`**: dipanggil baik sukses maupun gagal; `invalidateQueries` memastikan data front end sama dengan backend.

## Output nyata

Mengukur judul di halaman detail setelah menyimpan perubahan (backend butuh 1000 ms untuk `PUT`):

```text
sukses : 62 ms  → judul sudah "City Hunt OPTIMIS"   (sebelum PUT selesai)
         1762 ms → server menyimpan "City Hunt OPTIMIS"
gagal  : judul dikosongkan: 5 ms → ""  ;  15 ms → kembali ke "City Hunt OPTIMIS"
```

Untuk kasus gagal (judul kosong), backend menolak dengan 400 hampir seketika, sehingga judul kosong hanya terlihat sesaat sebelum digulung balik; instruktur juga menyebut hampir mustahil terlihat tanpa throttling.

## Ringkasan

- `onMutate` (cancelQueries, getQueryData, setQueryData, return context) → `onError` (rollback) → `onSettled` (invalidate).
- UI terasa instan; konsistensi dengan backend dijaga oleh `onSettled`.
