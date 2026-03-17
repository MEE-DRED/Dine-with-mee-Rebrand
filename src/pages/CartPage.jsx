import { Link } from "react-router-dom";
import PageHero from "../components/common/PageHero";
import { useCart } from "../context/CartContext";

function CartPage() {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    addToCart,
    removeFromCart,
    removeLineItem,
    clearCart,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="container section-stack">
        <PageHero
          eyebrow="Your Cart"
          title="Your Cart Is Currently Empty"
          description="Add meals or ingredients from the marketplace to build your next African dining experience."
        />
        <div className="empty-cart">
          <Link to="/marketplace" className="btn btn-primary">
            Go to Marketplace
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container section-stack">
      <PageHero
        eyebrow="Your Cart"
        title={`You Have ${cartCount} Item${cartCount > 1 ? "s" : ""}`}
        description="Adjust quantities, remove items, and review subtotal before checkout integration."
      />

      <section className="cart-layout">
        <div className="cart-list">
          {cartItems.map((item) => (
            <article key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div>
                <p className="cart-type">{item.marketplaceType}</p>
                <h3>{item.name}</h3>
                <p>${item.price.toFixed(2)} each</p>
              </div>
              <div className="cart-controls">
                <button type="button" onClick={() => removeFromCart(item.id)}>
                  -
                </button>
                <span>{item.quantity}</span>
                <button type="button" onClick={() => addToCart(item)}>
                  +
                </button>
              </div>
              <button
                type="button"
                className="remove-line"
                onClick={() => removeLineItem(item.id)}
              >
                Remove
              </button>
            </article>
          ))}
        </div>

        <aside className="cart-summary">
          <h3>Order Summary</h3>
          <div>
            <span>Subtotal</span>
            <strong>${cartSubtotal.toFixed(2)}</strong>
          </div>
          <p>Checkout is UI-only in this frontend build.</p>
          <button type="button" className="btn btn-primary full-width">
            Proceed to Checkout
          </button>
          <button type="button" className="btn btn-ghost full-width" onClick={clearCart}>
            Clear Cart
          </button>
        </aside>
      </section>
    </div>
  );
}

export default CartPage;
