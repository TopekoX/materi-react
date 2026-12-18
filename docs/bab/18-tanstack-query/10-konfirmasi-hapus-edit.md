# Konfirmasi Hapus dan Formulir Edit

> **Sesuai video:** Section 25 · lecture 422 (*Enhancing the Demo App & Repeating Mutation Concepts*), 423 (*React Query Advantages In Action*), 424 (*Updating Data with Mutations*).

## Pengantar

Tiga penyempurnaan: modal konfirmasi sebelum menghapus (React biasa), formulir edit yang terisi data acara (memakai cache), dan mutasi untuk menyimpan perubahan. Bagian ini mengulang konsep mutasi pada kasus baru.

## Modal konfirmasi hapus (422)

Tidak butuh fitur React Query baru; cukup `useState`:

```jsx
const [isDeleting, setIsDeleting] = useState(false);

function handleStartDelete() { setIsDeleting(true); }
function handleStopDelete()  { setIsDeleting(false); }
```

Tombol Delete memanggil `handleStartDelete`; `Modal` (komponen bawaan proyek, dengan prop `onClose`) tampil bila `isDeleting` benar:

```jsx
{isDeleting && (
  <Modal onClose={handleStopDelete}>
    <h2>Are you sure?</h2>
    <p>Do you really want to delete this event? This action cannot be undone.</p>
    <div className="form-actions">
      {isPendingDeletion && <p>Deleting, please wait...</p>}
      {!isPendingDeletion && (
        <>
          <button onClick={handleStopDelete} className="button-text">Cancel</button>
          <button onClick={handleDelete} className="button">Delete</button>
        </>
      )}
    </div>
    {isErrorDeleting && (
      <ErrorBlock title="Failed to delete event"
        message={deleteError.info?.message || 'Failed to delete event, please try again later.'} />
    )}
  </Modal>
)}
```

Karena `useQuery` sudah memakai nama `isPending`/`isError`/`error`, hasil `useMutation` diberi **alias** lewat destrukturisasi JavaScript:

```jsx
const { mutate, isPending: isPendingDeletion, isError: isErrorDeleting, error: deleteError } =
  useMutation({ ... });
```

![Modal konfirmasi hapus](../../assets/img/bab18-s10-modal-hapus.png)

## Formulir edit memakai cache (423)

`EditEvent.jsx` memuat data acara dengan query dan key yang **sama** dengan halaman detail:

```jsx
const params = useParams();
const { data, isPending, isError, error } = useQuery({
  queryKey: ['events', params.id],
  queryFn: ({ signal }) => fetchEvent({ signal, id: params.id }),
});
```

`EventForm` menerima prop `inputData={data}` untuk mengisi nilai awal. Untuk tiap keadaan: pending menampilkan `LoadingIndicator` dalam `div.center`; error menampilkan `ErrorBlock` ("Failed to load event") plus `Link` "Okay" untuk menutup modal; data menampilkan `EventForm`.

Dua pengamatan instruktur: untuk ID tak valid, query sempat mencoba ulang sebelum menampilkan error; dan karena key-nya sama dengan halaman detail, **membuka Edit dari halaman detail tampil instan** (cache dipakai), sedangkan memuat ulang halaman Edit menampilkan spinner dulu.

![Formulir edit terisi data](../../assets/img/bab18-s11-edit.jpg)

## Menyimpan perubahan (424)

```jsx
const { mutate } = useMutation({ mutationFn: updateEvent });

function handleSubmit(formData) {
  mutate({ id: params.id, event: formData });
  navigate('../');
}
```

`updateEvent({ id, event })` mengirim `PUT`. Navigasi sengaja ditaruh di `handleSubmit`, bukan `onSuccess` (alasannya di sub-bab berikutnya). Masalahnya: data tersimpan, tetapi halaman detail **tidak menampilkan perubahan** sampai dimuat ulang, karena `invalidateQueries` belum dipanggil.

## Ringkasan

- Modal konfirmasi hanyalah state React biasa; alias destrukturisasi mencegah bentrok nama.
- Query yang sama (`['events', id]`) dipakai ulang antar komponen lewat cache.
- `updateEvent` + `mutate({ id, event })` menyimpan perubahan; tanpa invalidasi/pembaruan cache, tampilan lama tetap tampil.
