import { useRef } from 'react';
import CartModal from './ConsumerCartModal.jsx';

export default function ConsumerHeader({ cart, onUpdateCartItemQuantity }) {
  const modal = useRef();

  const cartQuantity = cart.items.length;

  function handleOpenCartClick() {
    modal.current.open();
  }

  let modalActions = <button>Close</button>;

  if (cartQuantity > 0) {
    modalActions = (
      <>
        <button>Close</button>
        <button>Checkout</button>
      </>
    );
  }

  return (
    <>
      <CartModal ref={modal}
        onUpdateCartItemQuantity={onUpdateCartItemQuantity}
        title="Your Cart" actions={modalActions} />
      <header id="main-header">
        <h1>Toko Elegan</h1>
        <p>
          <button onClick={handleOpenCartClick}>Cart ({cartQuantity})</button>
        </p>
      </header>
    </>
  );
}
