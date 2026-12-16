import { CartContext } from '../../store/shopping-cart-context.jsx';

export default function ConsumerCart({ onUpdateItemQuantity }) {
  return (
    <CartContext.Consumer>
      {(cartCtx) => {
        const totalPrice = cartCtx.items.reduce(
          (acc, item) => acc + item.price * item.quantity,
          0
        );

        return (
          <div id="cart">
            {cartCtx.items.length === 0 && <p>No items in cart!</p>}
            {cartCtx.items.length > 0 && (
              <ul id="cart-items">
                {cartCtx.items.map((item) => (
                  <li key={item.id}>
                    <div>
                      <span>{item.name}</span>
                      <span> (${item.price.toFixed(2)})</span>
                    </div>
                    <div className="cart-item-actions">
                      <button onClick={() => onUpdateItemQuantity(item.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => onUpdateItemQuantity(item.id, 1)}>+</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <p id="cart-total-price">
              Cart Total: <strong>${totalPrice.toFixed(2)}</strong>
            </p>
          </div>
        );
      }}
    </CartContext.Consumer>
  );
}
