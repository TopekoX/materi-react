# Menambahkan Tantangan ke Proyek

> **Sesuai video:** Section 8 · lecture 138 "Adding Challenges to the Demo Project"

## Pengantar

Untuk melihat kegunaan lain ref, aplikasinya perlu tumbuh: tambahkan komponen **`TimerChallenge`** yang bisa dipakai ulang dengan konfigurasi berbeda, lewat prop `title` dan `targetTime`.

```jsx
export default function TimerStatic({ title, targetTime }) {
  return (
    <section className="challenge">
      <h2>{title}</h2>
      <p className="challenge-time">
        {targetTime} second{targetTime > 1 ? 's' : ''}
      </p>
      <p>
        <button>Start Challenge</button>
      </p>
      <p>Timer inactive</p>
    </section>
  );
}
```

- `<section className="challenge">` untuk gaya (CSS bagian proyek awal).
- Huruf `s` pada "seconds" hanya ditambahkan bila `targetTime > 1`.
- Tombol dan status masih statis; nanti dikendalikan state.

Di `App`, empat instance dipasang di dalam `<div id="challenges">`:

```jsx
<TimerChallenge title="Easy" targetTime={1} />
<TimerChallenge title="Not easy" targetTime={5} />
<TimerChallenge title="Getting tough" targetTime={10} />
<TimerChallenge title="Pros only" targetTime={15} />
```

**Output** (`/?demo=bab07&step=static`) tampilannya sama dengan gambar di halaman pengantar, tetapi tombol belum melakukan apa pun.

## Ringkasan

- Satu komponen, empat instance dengan props berbeda.
