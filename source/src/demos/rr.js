// Jembatan tipis (BUKAN kode kursus) untuk demo bab15/bab15b/bab16/bab17/bab18:
// 1) createBrowserRouter diberi basename /<demo>/<tahap> (mis. /bab15/s05), karena semua
//    demo berbagi satu dev server. Kode resmi memanggilnya tanpa basename.
// 2) RouterProvider dibungkus agar tetap tampil bila loader awal sudah selesai sebelum
//    komponen terpasang (demo memuat tahap secara lazy, aplikasi biasa tidak punya jeda ini).
// Selain itu API react-router-dom tidak diubah.
import { createElement, useLayoutEffect, useRef, useState } from 'react';
import {
  createBrowserRouter as rrCreate,
  RouterProvider as RRProvider,
} from 'react-router-dom';
export * from 'react-router-dom';

const m = window.location.pathname.match(/^\/(bab1[5-8]b?)\/(s\d+)/);
const basename = m ? `/${m[1]}/${m[2]}` : '/';

export const createBrowserRouter = (routes, opts = {}) =>
  rrCreate(routes, { basename, ...opts });

export function RouterProvider(props) {
  const first = useRef(props.router.state.initialized);
  const [key, setKey] = useState(0);
  useLayoutEffect(() => {
    if (!first.current && props.router.state.initialized) setKey(1);
  }, []);
  return createElement(RRProvider, { ...props, key });
}
