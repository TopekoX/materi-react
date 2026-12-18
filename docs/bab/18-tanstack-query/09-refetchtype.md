# Mematikan Refetch Otomatis: `refetchType`

> **Sesuai video:** Section 25 · lecture 421 (*Disabling Automatic Refetching After Invalidation*).

## Pengantar

Setelah menghapus acara, tab Network menunjukkan request ke `/events/<id>` yang menghasilkan 404. Kenapa halaman detail meminta data acara yang baru saja dihapus?

## Penyebab

Saat `onSuccess` berjalan, komponen detail **masih tampil**. `invalidateQueries({ queryKey: ['events'] })` menandai *semua* query `events` basi, termasuk query detail acara yang sedang aktif, dan langsung me-*refetch*-nya, padahal acaranya sudah dihapus.

## Solusi: `refetchType: 'none'`

```jsx
queryClient.invalidateQueries({
  queryKey: ['events'],
  refetchType: 'none',
});
navigate('/events');
```

Query hanya **ditandai basi**; tidak langsung dijalankan ulang. Mereka baru berjalan lagi saat dibutuhkan, misalnya di halaman daftar yang dirender setelah navigasi. Query di halaman asal (detail) tidak ikut di-refetch.

## Output nyata: `s99` (tanpa `refetchType`) vs `s09`

Dengan pembungkus `fetch` yang mencatat tiap request saat tombol Delete ditekan:

```text
s99 (tanpa refetchType): DELETE /events/6205 -> 200 ; GET /events/6205 -> AbortError ; GET /events -> 200
s09 (refetchType 'none') : DELETE /events/8099 -> 200 ; GET /events -> 200
```

**Catatan jujur:** di video request itu berakhir 404. Dengan TanStack Query v5 rilis stabil yang dipakai buku, request refetch tetap dikirim, tetapi langsung **dibatalkan** (`AbortError`) karena komponen sudah ditinggalkan dan `signal` dipakai; jadi 404 tidak terlihat. Penyebab dan solusinya sama; hanya gejalanya lebih halus. Dengan `refetchType: 'none'` request itu tidak dikirim sama sekali.

## Ringkasan

- `invalidateQueries` juga me-refetch query aktif di halaman yang sedang tampil, termasuk yang datanya sudah tidak ada.
- `refetchType: 'none'` hanya menandai basi tanpa refetch langsung.
