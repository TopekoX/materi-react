# Komponen Class dan connect

> **Sesuai video:** Section 20 · lecture 314 (Redux with Class-based Components).

## Pengantar

Hook seperti `useSelector` dan `useDispatch` tidak bisa dipakai di komponen berbasis class. Instruktur menegaskan ini bukan fokus kursus (komponen fungsi adalah standar sekarang), tetapi masih banyak proyek yang memakai class, jadi Anda perlu tahu cara menyambungkannya ke Redux: dengan fungsi **`connect`**.

## Counter versi class

```jsx
import { Component } from 'react';
import { connect } from 'react-redux';

class Counter extends Component {
  incrementHandler() {
    this.props.increment();
  }

  decrementHandler() {
    this.props.decrement();
  }

  toggleCounterHandler() {}

  render() {
    return (
      <main className={classes.counter}>
        <h1>Redux Counter</h1>
        <div className={classes.value}>{this.props.counter}</div>
        <div>
          <button onClick={this.incrementHandler.bind(this)}>Increment</button>
          <button onClick={this.decrementHandler.bind(this)}>Decrement</button>
        </div>
        <button onClick={this.toggleCounterHandler}>Toggle Counter</button>
      </main>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    counter: state.counter,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    increment: () => dispatch({ type: 'increment' }),
    decrement: () => dispatch({ type: 'decrement' }),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Counter);
```

Penjelasan:

- Kelas `Counter extends Component`; method `render` mengembalikan JSX yang sama. Handler menjadi method kelas.
- **`connect` adalah *higher order component***: `connect(...)` mengembalikan fungsi baru, lalu fungsi itu dipanggil lagi dengan komponen kita sebagai argumen. Karena itu terlihat aneh: `connect(a, b)(Counter)`.
- **`mapStateToProps`** (nama konvensi): menerima state Redux dan mengembalikan objek yang **kuncinya menjadi props** komponen. Di sini prop `counter` bernilai `state.counter`. Ini padanan dari `useSelector`.
- **`mapDispatchToProps`** (nama konvensi): menerima `dispatch` dan mengembalikan objek berisi **fungsi** yang menjadi props. Di sini `increment` dan `decrement` men-dispatch action. Ini padanan dari `useDispatch`. Keduanya hanya *dipasang* ke `connect`, tidak dipanggil sendiri; React Redux yang memanggilnya.
- Di komponen: `this.props.increment()`, `this.props.decrement()`, dan `this.props.counter`.
- **`.bind(this)`** pada handler diperlukan agar `this` di dalam method merujuk ke kelas (perilaku standar JavaScript).
- React Redux tetap membuat dan mengelola langganan; `connect` hanya alternatif dari hook. `connect` juga bisa dipakai di komponen fungsi, tetapi hook lebih nyaman.

Hasilnya berjalan sama dengan versi fungsi. Setelah mencobanya, instruktur **meng-comment kode class itu** dan mengembalikan komponen fungsi (kodenya tetap tersimpan sebagai referensi). Di demo buku ini versi class dibuat aktif sebagai tahap tersendiri.

### Output nyata

Increment dipencet dua kali pada versi class:

![Counter Redux versi class dengan connect](../../assets/img/bab14-class.png)

> Demo: `/?demo=bab14&step=s05c` (versi class). Tahap `s05` memuat komponen fungsi dengan kode class dalam komentar, seperti di berkas resmi.

## Ringkasan

- Komponen class tidak bisa memakai hook; gunakan `connect(mapStateToProps, mapDispatchToProps)(Komponen)`.
- `mapStateToProps` ≈ `useSelector`; `mapDispatchToProps` ≈ `useDispatch`.
- Kursus tetap memakai komponen fungsi, tetapi pola class masih banyak di proyek lama.
