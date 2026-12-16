import { createPortal } from 'react-dom';

export default function Modal({ open, children }) {

  return createPortal(
    <dialog className="modal" open={open}>
      {open ? children : null}
    </dialog>,
    document.getElementById('modal')
  );
}
