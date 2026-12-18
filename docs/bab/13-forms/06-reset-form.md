# Mengosongkan Form

> **Sesuai video:** Section 17 · lecture 258 (Resetting Forms).

## Pengantar

Setelah pengguna selesai, atau saat ingin mulai dari awal, kita perlu mengosongkan form. Ada tiga cara, dan yang terbaik tergantung cara Anda mengambil nilai.

## Cara 1: `type="reset"`

Tombol Reset di form kursus memakai atribut `type="reset"`. Tipe tombol yang tersedia: `submit` (bawaan, men-submit form), `button` (tidak melakukan apa-apa) dan `reset` (mengosongkan form).

```jsx
<button type="reset" className="button button-flat">Reset</button>
```

Bila Anda mengisi input lalu menekan tombol ini, semua isian dikembalikan ke nilai awal.

## Cara 2: reset lewat state

Bila input dikelola dengan state, cukup kembalikan state ke objek awal. Nilai itu otomatis tercermin di input karena sudah dipasang pada prop `value`.

```jsx
const initial = { email: '', password: '' };
const [enteredValues, setEnteredValues] = useState(initial);

function handleReset() {
  setEnteredValues(initial);
}
```

## Cara 3: `event.target.reset()` (untuk ref atau FormData)

Bila memakai ref, menyetel `value` tiap input ke string kosong memang bisa, tetapi **tidak dianjurkan**: itu perubahan imperatif pada DOM, padahal sebaiknya React yang memperbarui DOM. Cara yang lebih baik: karena `event.target` pada submit adalah elemen form, dan form punya metode `reset()`:

```jsx
function handleSubmit(event) {
  event.preventDefault();
  console.log({ email: email.current.value, password: password.current.value });
  event.target.reset();
}
```

Ini sama dengan yang dilakukan tombol `type="reset"`. Instruktur mengakui ini juga kode imperatif, tetapi jauh lebih singkat daripada mengosongkan setiap ref satu per satu. Pada contoh `Signup`, instruktur menyebut Anda dapat memanggilnya setelah submit, tetapi di kursus ia tidak melakukannya karena memang tidak ingin form dikosongkan.

### Output nyata

Demo `reset-target`: setelah submit, nilai dicatat lalu kedua input kosong lagi.

![Setelah submit, nilai ditampilkan di log dan input dikosongkan oleh event.target.reset()](../../assets/img/bab13-reset-target.png)

> Demo: `/?demo=bab13&step=reset-type`, `reset-state`, dan `reset-target` (ketiganya khusus dibuat untuk bab ini; lecture-nya hanya menjelaskan dengan menunjuk kode yang sudah ada).

## Ringkasan

- `type="reset"` adalah cara termudah.
- Dengan state: kembalikan state ke nilai awal.
- Dengan ref atau `FormData`: panggil `event.target.reset()` alih-alih mengosongkan ref satu per satu.
