import ImagePlaceholder from '../components/ImagePlaceholder';
import { useStore } from '../context/StoreContext';

export default function CartPage({ navigate }) {
  const { cart, cartSubtotal, removeFromCart, updateQuantity, showToast } = useStore();

  const beginCheckout = () => {
    if (!cart.length) {
      showToast('Your cart is empty. Add a hydration device before checking out.', 'error');
      return;
    }
    navigate('/checkout');
  };

  return (
    <main className="content-shell section cart-page">
      <div className="page-heading-row">
        <div>
          <p className="eyebrow">YOUR ORDER</p>
          <h1>Shopping cart</h1>
        </div>
        <button className="text-link" type="button" onClick={() => navigate('/shop')}>
          ← Continue shopping
        </button>
      </div>

      {!cart.length ? (
        <div className="empty-state">
          <h2>Your cart is waiting for a hydration device.</h2>
          <p>Browse the collection and add a bottle when you are ready.</p>
          <button className="button button--dark" type="button" onClick={() => navigate('/shop')}>
            Shop Products
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items" aria-label="Items in cart">
            {cart.map(({ product, quantity }) => (
              <article className="cart-item" key={product.id}>
                <ImagePlaceholder
                  src={product.image}
                  alt={product.imageAlt}
                  label={product.name}
                  fit="contain"
                />
                <div className="cart-item__details">
                  <p className="product-meta">{product.category}</p>
                  <h2>{product.name}</h2>
                  <p>{product.color} · {product.size} · {product.brand}</p>
                  <button className="text-link text-link--danger" type="button" onClick={() => removeFromCart(product.id)}>
                    Remove
                  </button>
                </div>
                <label className="quantity-field">
                  Quantity
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={quantity}
                    onChange={(event) => updateQuantity(product.id, Number(event.target.value))}
                  />
                </label>
                <strong className="cart-item__price">${(product.price * quantity).toFixed(2)}</strong>
              </article>
            ))}
          </div>

          <aside className="order-summary">
            <h2>Order summary</h2>
            <div><span>Subtotal</span><strong>${cartSubtotal.toFixed(2)}</strong></div>
            <div><span>Estimated shipping</span><strong>Free</strong></div>
            <div><span>Estimated tax</span><strong>${(cartSubtotal * 0.13).toFixed(2)}</strong></div>
            <div className="order-total"><span>Total</span><strong>${(cartSubtotal * 1.13).toFixed(2)}</strong></div>
            <p className="helper-text">This is a prototype. No real payment will be processed.</p>
            <button className="button button--blue button--full" type="button" onClick={beginCheckout}>
              Continue to Checkout
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}
