import { useState } from "react";
import { Provider } from "react-redux";
import store from "./store/store";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";
import AboutUs from "./components/AboutUs";
import "./App.css";

function LandingPage({ onGetStarted }) {
  return (
    <div className="landing-container">
      <div className="landing-overlay" />
      <div className="landing-content">
        <div className="landing-left">
          <h1>
            Welcome To
            <br />
            Paradise Nursery
          </h1>
          <div className="landing-divider" />
          <p className="landing-tagline">Where Green Meets Serenity</p>
          <button className="btn-get-started" onClick={onGetStarted}>
            Get Started
          </button>
        </div>
        <div className="landing-right">
          <AboutUs />
        </div>
      </div>
    </div>
  );
}

function App() {
  const [page, setPage] = useState("landing");

  return (
    <Provider store={store}>
      {page === "landing" && (
        <LandingPage onGetStarted={() => setPage("products")} />
      )}
      {page === "products" && (
        <ProductList
          onLogoClick={() => setPage("landing")}
          onCartClick={() => setPage("cart")}
          onHomeClick={() => setPage("landing")}
        />
      )}
      {page === "cart" && (
        <CartItem
          onLogoClick={() => setPage("landing")}
          onCartClick={() => setPage("cart")}
          onContinueShopping={() => setPage("products")}
          onHomeClick={() => setPage("landing")}
          onPlantsClick={() => setPage("products")}
        />
      )}
    </Provider>
  );
}

export default App;
