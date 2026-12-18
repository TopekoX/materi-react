# Tantangan: Halaman Detail dan Hapus

> **Sesuai video:** Section 25 · lecture 419 (*A Challenge! The Problem*) dan 420 (*A Challenge! The Solution*).

## Pengantar

Tombol *View Details* membuka halaman detail, tetapi belum memuat data. Tantangan dari instruktur: (1) muat data detail dengan `useQuery` memakai `fetchEvent`, tampilkan judul, gambar, lokasi, tanggal, waktu, deskripsi; (2) buat tombol **Delete** bekerja dengan `useMutation` memakai `deleteEvent`. Berkas `http.js` terbaru berisi kedua fungsi itu. Tahap `s08` adalah soalnya (halaman masih kerangka: "EVENT TITLE"), `s09` solusinya.

## Bagian 1: memuat detail

```jsx
const params = useParams();

const { data, isPending, isError, error } = useQuery({
  queryKey: ['events', params.id],
  queryFn: ({ signal }) => fetchEvent({ signal, id: params.id }),
});
```

- `fetchEvent` meminta `{ signal, id }`; `id` didapat dari `useParams` (rute `:id`).
- Key `['events', params.id]` dibuat berbeda untuk tiap acara agar cache tidak tertukar. (Bisa juga dibungkus objek; terserah.)

Tampilan disusun dengan variabel `content`:

```jsx
let content;
if (isPending) {
  content = <div id="event-details-content" className="center"><p>Fetching event data...</p></div>;
}
if (isError) {
  content = (
    <div id="event-details-content" className="center">
      <ErrorBlock title="Failed to load event"
        message={error.info?.message || 'Failed to fetch event data, please try again later.'} />
    </div>
  );
}
if (data) {
  const formattedDate = new Date(data.date).toLocaleDateString('en-US', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
  content = (
    <>
      <header>
        <h1>{data.title}</h1>
        {/* tombol Delete dan Edit */}
      </header>
      <div id="event-details-content">
        <img src={`http://localhost:3000/${data.image}`} alt={data.title} />
        {/* lokasi, `${formattedDate} @ ${data.time}`, deskripsi */}
      </div>
    </>
  );
}
```

Backend sengaja menunda respons 1 detik, jadi teks "Fetching event data..." terlihat dulu. Format tanggal dengan `toLocaleDateString` bersifat opsional.

![Memuat detail](../../assets/img/bab18-s09-detail-loading.png)

![Detail tampil](../../assets/img/bab18-s09-detail.png)

## Bagian 2: tombol Delete

Menghapus adalah mutasi, bukan pengambilan data:

```jsx
const navigate = useNavigate();

const { mutate } = useMutation({
  mutationFn: deleteEvent,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['events'] });
    navigate('/events');
  },
});

function handleDelete() {
  mutate({ id: params.id });
}
```

Tombol memakai `onClick={handleDelete}`. Sebelum `onSuccess` ditambahkan, menekan Delete tampak tidak terjadi apa-apa, padahal acara terhapus (jumlah acara berkurang). Dengan `onSuccess`, pengguna diarahkan ke `/events` dan semua query `events` diinvalidasi. Setelah itu muncul satu request yang menghasilkan **404**, dibahas di halaman berikutnya.

## Ringkasan

- Detail: `useQuery` dengan key `['events', id]` dan fungsi anonim yang meneruskan `signal` + `id`.
- Hapus: `useMutation` + `deleteEvent`, lalu `onSuccess` untuk navigasi dan invalidasi.
- Tiap keadaan (pending, error, data) ditangani lewat variabel `content`.
