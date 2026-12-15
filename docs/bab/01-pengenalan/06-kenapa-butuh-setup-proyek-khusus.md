# Kenapa Butuh Setup Proyek Khusus?

Pertanyaan yang wajar muncul: *kenapa tidak cukup membuat satu file HTML dan satu file JavaScript saja?* Jawabannya terkait cara kode React ditulis. Memahami hal ini membantu kamu mengerti apa fungsi tool seperti Vite yang bekerja di belakang layar.


Pertanyaan wajar: kenapa tidak cukup membuat satu file HTML dan satu file JS berisi kode React, lalu menghubungkannya dengan `<script>`?

Jawabannya: kode React memakai **JSX** (HTML di dalam JavaScript, seperti `return <div>...</div>`), dan **browser tidak mengerti JSX**. Ia akan menganggapnya error. Maka kode harus **diubah (ditransformasi)** menjadi JavaScript biasa sebelum dijalankan.

Alasan kedua: kode juga **dioptimasi**, misalnya nama variabel dipersingkat dan file diperkecil, sehingga yang diunduh pengunjung seminimal mungkin dan situs lebih cepat.

```mermaid
flowchart LR
    A["Kode yang kamu tulis (JSX)"] --> B["Tool build (Vite)"]
    B --> C["JavaScript biasa + optimasi"]
    C --> D[Browser menjalankan]
```

Yang melakukan transformasi itu adalah tool seperti Vite (atau lingkungan CodeSandbox). Di kursus asli, setiap section menyediakan proyek awal siap pakai, sehingga kamu bisa langsung fokus belajar menulis kode React.

Buktinya bisa dilihat langsung. Saat dev server berjalan, buka `http://localhost:5173/src/demos/bab01/App.jsx` di browser. Yang diterima browser **bukan** JSX yang kamu tulis, melainkan JavaScript biasa. Cuplikan hasil nyata (bagian `return` komponen):

**Kode yang kamu tulis (JSX):**

```jsx
return (
  <div id="tabs">
    <menu>
      <button className={...} onClick={...}>Why React?</button>
```

**Kode yang diterima browser (hasil transformasi Vite):**

```js
  const [activeContentIndex, setActiveContentIndex] = useState(0);
  return /* @__PURE__ */ jsxDEV("div", { id: "tabs", children: [
    /* @__PURE__ */ jsxDEV("menu", { children: [
      /* @__PURE__ */ jsxDEV("button", { className: activeContentIndex === 0 ? "active" : "", onClick: () => setActiveContentIndex(0), children: "Why React?" }, void 0, false, {
        fileName: "/home/ucup/Workspace/blog/materi-react/mkdocs-template/source/src/demos/bab01/App.jsx",
        lineNumber: 36,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("button", { className: activeContentIndex === 1 ? "active" : "", onClick: () => setActiveContentIndex(1), children: "Core Features" }, void 0, false, {
```

**Pembahasan:** tag JSX (`<div>`, `<menu>`, `<button>`) berubah menjadi pemanggilan fungsi (`jsxDEV("div", {...})`). Itulah yang bisa dimengerti browser. Tanpa tool build, tulisan `<div>` di dalam JavaScript akan dianggap error.
