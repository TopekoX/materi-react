# Memigrasikan Aplikasi ke Tailwind

> **Sesuai video:** Section 6 · lecture 124 "Migrating The Demo App to Tailwind CSS"

## Pengantar

Tahap akhir: `AuthInputs.jsx` juga dipindahkan ke Tailwind. `ControlContainer` dihapus dan kembali menjadi `<div>`.

```jsx
    <div id="auth-inputs" className="w-full max-w-sm p-8 mx-auto rounded shadow-md bg-gradient-to-b from-stone-700 to-stone-800">
      <div className="flex flex-col gap-2 mb-6">
        <Input
          label="Email"
          type="email"
          invalid={emailNotValid}
          onChange={(event) => handleInputChange('email', event.target.value)}
        />
        <Input
          label="Password"
          type="password"
          invalid={passwordNotValid}
          onChange={(event) => handleInputChange('password', event.target.value)}
        />
      </div>
      <div className="flex justify-end gap-4">
        <button type="button" className="text-amber-400 hover:text-amber-500">
          Create a new account
        </button>
        <Button onClick={handleLogin}>Sign In</Button>
      </div>
    </div>
  );
```

| Class | Fungsi |
|---|---|
| `w-full max-w-sm mx-auto` | selebar mungkin, maksimal 24rem, di tengah |
| `p-8 rounded shadow-md` | padding 2rem, sudut membulat, bayangan |
| `bg-gradient-to-b from-stone-700 to-stone-800` | gradasi dari atas ke bawah |
| `flex flex-col gap-2 mb-6` | input tersusun vertikal dengan jarak |
| `flex justify-end gap-4` | tombol berjajar di kanan |
| `text-amber-400 hover:text-amber-500` | warna tombol teks dan saat disorot |

**Output** (`/?demo=bab05-tailwind`):

![Aplikasi selesai dimigrasikan ke Tailwind](../../assets/img/bab05-tailwind.png)

Ini aplikasi jadi dengan Tailwind, menggantikan vanilla CSS dan Styled Components.

## Ringkasan

- Seluruh gaya sekarang berupa class utilitas di JSX.
