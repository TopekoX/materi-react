import { useImperativeHandle, useRef } from 'react';
import { createPortal } from 'react-dom';
import Cart from './Cart.jsx';

export default function CartModal({ ref, cartItems, onUpdateCartItemQuantity, title, actions }) {
  const dialog = useRef();

  useImperativeHandle(ref, () => ({
    open() {
      dialog.current.showModal();
    },
  }));

  return createPortal(
    <dialog id="cart-dialog" ref={dialog}>
      <h2>{title}</h2>
      <Cart items={cartItems} onUpdateItemQuantity={onUpdateCartItemQuantity} />
      <form method="dialog" id="modal-actions">
        {actions}
      </form>
    </dialog>,
    document.getElementById('modal')
  );
}
