import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <section className="page">
        <div className="page__header">
          <h2>Your Cart</h2>
          <p>Your cart is empty.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="page__header">
        <h2>Your Cart</h2>
        <p>Review your selected items.</p>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item._id} className="cart-item">
              <div>
                <h3>{item.name}</h3>
                <p>₹{Number(item.price).toLocaleString()}</p>
              </div>

              <div className="cart-item__controls">
                <button
                  type="button"
                  onClick={() => decreaseQuantity(item._id)}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => increaseQuantity(item._id)}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="cart-item__remove"
                onClick={() => removeFromCart(item._id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h3>Order Summary</h3>
          <div className="cart-summary__row">
            <span>Items</span>
            <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
          </div>
          <div className="cart-summary__row cart-summary__row--total">
            <span>Total</span>
            <span>₹{total.toLocaleString()}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Cart;