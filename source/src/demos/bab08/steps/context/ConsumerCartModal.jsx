import { useImperativeHandle, useRef } from 'react';
import { createPortal } from 'react-dom';
import ConsumerCart from './ConsumerCart.jsx';

export default function ConsumerCartModal({ ref, onUpdateCartItemQuantity, title, actions }) {
  const dialog = useRef();

  useImperativeHandle(ref, () => ({
    open() {
      dialog.current.showModal();
    },
  }));

  return createPortal(
    <dialog id="cart-dialog" ref={dialog}>
      <h2>{title}</h2>
      <ConsumerCart onUpdateItemQuantity={onUpdateCartItemQuantity} />
      <form method="dialog" id="modal-actions">
        {actions}
      </form>
    </dialog>,
    document.getElementById('modal')
  );
}
