import { useSelector, useDispatch } from "react-redux";
import { removeItem, increaseQuantity, decreaseQuantity } from "../store/CartSlice";
import "../App.css";

const CATEGORY_COLORS = {
  "Air Purifying": "#e8f5e9",
  "Aromatic": "#fce4ec",
  "Flowering": "#fff3e0",
};

function Navbar({ onLogoClick, onCartClick, onHomeClick, onPlantsClick }) {
  const cartItems = useSelector((state) => state.cart.items);
  const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={onLogoClick} role="button" tabIndex={0}>
        <div className="navbar-logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="#a5d6a7" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7c0 5-4 7-4 7h8s-4-2-4-7z" />
            <path d="M12 21v-7" />
          </svg>
        </div>
        <div className="navbar-title">
          <h2>Paradise Nursery</h2>
          <p>Where Green Meets Serenity</p>
        </div>
      </div>

      <div className="navbar-links">
        <button onClick={onHomeClick}>Home</button>
        <button onClick={onPlantsClick}>Plants</button>
      </div>

      <button
        className="navbar-cart"
        onClick={onCartClick}
        aria-label={`Shopping cart, ${totalQty} items`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 01-8 0" />
        </svg>
        {totalQty > 0 && <span className="cart-badge">{totalQty}</span>}
      </button>
    </nav>
  );
}

function CartItemRow({ item }) {
  const dispatch = useDispatch();
  const itemTotal = item.price * item.quantity;

  return (
    <div className="cart-item">
      <div
        className="cart-item-image"
        style={{ background: CATEGORY_COLORS[item.category] || "#f5f5f5" }}
      >
        <span role="img" aria-label={item.name}>
          {item.emoji}
        </span>
      </div>
      <div className="cart-item-info">
        <h3>{item.name}</h3>
        <p className="unit-price">Unit Price: ${item.price}</p>
        <div className="qty-controls">
          <button
            className="qty-btn"
            onClick={() => dispatch(decreaseQuantity(item.id))}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="qty-num">{item.quantity}</span>
          <button
            className="qty-btn"
            onClick={() => dispatch(increaseQuantity(item.id))}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <p className="subtotal">Total: ${itemTotal}</p>
        <button
          className="btn-delete"
          onClick={() => dispatch(removeItem(item.id))}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

function CartItem({ onLogoClick, onCartClick, onContinueShopping, onHomeClick, onPlantsClick }) {
  const cartItems = useSelector((state) => state.cart.items);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    alert("Coming Soon! 🌿 Thank you for shopping at Paradise Nursery.");
  };

  return (
    <div className="cart-page">
      <Navbar
        onLogoClick={onLogoClick}
        onCartClick={onCartClick}
        onHomeClick={onHomeClick}
        onPlantsClick={onPlantsClick}
      />
      <main className="cart-content">
        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <p className="cart-empty-icon">🛒</p>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any plants yet.</p>
            <button className="btn-continue" onClick={onContinueShopping}>
              Browse Plants
            </button>
          </div>
        ) : (
          <>
            <h2 className="cart-total-header">
              Total Cart Amount: ${cartTotal}
            </h2>
            <div className="cart-items">
              {cartItems.map((item) => (
                <CartItemRow key={item.id} item={item} />
              ))}
            </div>
            <div className="cart-actions">
              <button className="btn-continue" onClick={onContinueShopping}>
                Continue Shopping
              </button>
              <button className="btn-checkout" onClick={handleCheckout}>
                Checkout
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default CartItem;
