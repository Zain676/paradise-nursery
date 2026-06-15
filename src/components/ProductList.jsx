import { useSelector, useDispatch } from "react-redux";
import { addItem } from "../store/CartSlice";
import "../App.css";

const plantsData = [
  // ── Air Purifying ──────────────────────────────────────────
  { id: 1, name: "Snake Plant", price: 15, category: "Air Purifying", emoji: "🌿", description: "Produces oxygen at night, improving air quality." },
  { id: 2, name: "Spider Plant", price: 12, category: "Air Purifying", emoji: "🪴", description: "Filters formaldehyde and xylene from the air." },
  { id: 3, name: "Peace Lily", price: 18, category: "Air Purifying", emoji: "🌸", description: "Removes mold spores and purifies the air." },
  { id: 4, name: "Boston Fern", price: 14, category: "Air Purifying", emoji: "🌱", description: "Adds humidity and removes toxins naturally." },
  { id: 5, name: "Rubber Plant", price: 16, category: "Air Purifying", emoji: "🍃", description: "Absorbs airborne chemicals effectively." },
  { id: 6, name: "Aloe Vera", price: 10, category: "Air Purifying", emoji: "🌵", description: "Clears benzene and formaldehyde from the air." },
  // ── Aromatic ───────────────────────────────────────────────
  { id: 7, name: "Lavender", price: 12, category: "Aromatic", emoji: "💜", description: "Calming scent that reduces stress and anxiety." },
  { id: 8, name: "Jasmine", price: 15, category: "Aromatic", emoji: "🌼", description: "Sweet fragrance that improves sleep quality." },
  { id: 9, name: "Rosemary", price: 15, category: "Aromatic", emoji: "🌿", description: "Invigorating herb that boosts memory and focus." },
  { id: 10, name: "Mint", price: 8, category: "Aromatic", emoji: "🍀", description: "Fresh scent that repels pests and aids digestion." },
  { id: 11, name: "Gardenia", price: 20, category: "Aromatic", emoji: "🌺", description: "Rich floral fragrance beloved by all." },
  { id: 12, name: "Eucalyptus", price: 13, category: "Aromatic", emoji: "🌿", description: "Clean, refreshing scent with medicinal benefits." },
  // ── Flowering ──────────────────────────────────────────────
  { id: 13, name: "Orchid", price: 25, category: "Flowering", emoji: "🌸", description: "Elegant blooms that last for months indoors." },
  { id: 14, name: "African Violet", price: 11, category: "Flowering", emoji: "💜", description: "Compact plant with vivid purple blossoms." },
  { id: 15, name: "Kalanchoe", price: 9, category: "Flowering", emoji: "🌻", description: "Cheerful clusters of long-lasting flowers." },
  { id: 16, name: "Anthurium", price: 22, category: "Flowering", emoji: "❤️", description: "Glossy heart-shaped blooms that brighten rooms." },
  { id: 17, name: "Bromeliad", price: 17, category: "Flowering", emoji: "🧡", description: "Tropical plant with vivid, long-lasting color." },
  { id: 18, name: "Cyclamen", price: 14, category: "Flowering", emoji: "🩷", description: "Cool-season bloomer with swept-back petals." },
];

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

function PlantCard({ plant }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const inCart = cartItems.some((item) => item.id === plant.id);

  return (
    <div className="plant-card">
      <span className="sale-badge">SALE</span>
      <div
        className="plant-image"
        style={{ background: CATEGORY_COLORS[plant.category] || "#f5f5f5" }}
      >
        <span role="img" aria-label={plant.name}>
          {plant.emoji}
        </span>
      </div>
      <div className="plant-card-body">
        <h3 className="plant-name">{plant.name}</h3>
        <p className="plant-price">${plant.price}</p>
        <p className="plant-desc">{plant.description}</p>
        <button
          className={`btn-add-to-cart ${inCart ? "added" : ""}`}
          onClick={() => !inCart && dispatch(addItem(plant))}
          disabled={inCart}
        >
          {inCart ? "Added to Cart ✓" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

function ProductList({ onLogoClick, onCartClick, onHomeClick, onPlantsClick }) {
  const categories = [...new Set(plantsData.map((p) => p.category))];

  return (
    <div className="product-page">
      <Navbar
        onLogoClick={onLogoClick}
        onCartClick={onCartClick}
        onHomeClick={onHomeClick}
        onPlantsClick={onPlantsClick}
      />
      <main className="product-content">
        {categories.map((category) => (
          <section key={category}>
            <h2 className="category-title">{category} Plants</h2>
            <div className="plant-grid">
              {plantsData
                .filter((p) => p.category === category)
                .map((plant) => (
                  <PlantCard key={plant.id} plant={plant} />
                ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default ProductList;
