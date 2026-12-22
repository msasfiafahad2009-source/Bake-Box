const API = import.meta.env.VITE_API_URL || "";
fetch(`${API}/api/products`)
  .then((res) => res.json())
  .then((data) => setProducts(data));
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./pages/Layout";
import MenuPage from "./pages/MenuPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import {
  CheckoutPage,
  ThanksPage,
  AboutPage,
  NotFound,
} from "./pages/BonusPages";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [tries, setTries] = useState(0);

  // Cart stays in App with lazy localStorage initialization
  const [cartIds, setCartIds] = useState(() => {
    const saved = localStorage.getItem("cartIds");
    return saved ? JSON.parse(saved) : [];
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cartIds", JSON.stringify(cartIds));
  }, [cartIds]);

  // Update browser tab title
  useEffect(() => {
    document.title =
      cartIds.length > 0 ? `Bake Box (${cartIds.length})` : "Bake Box";
  }, [cartIds]);

  // Load products from server
  useEffect(() => {
    setLoading(true);
    setError("");

    let url = "/api/products";
    if (search !== "") {
      url += `?search=${encodeURIComponent(search)}`;
    }

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Server said " + res.status);
        return res.json();
      })
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [search, tries]);

  function handleToggleCart(id) {
    setCartIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleClearCart() {
    setCartIds([]);
  }

  return (
    <Routes>
      <Route path="/" element={<Layout cartCount={cartIds.length} />}>
        <Route
          index
          element={
            <MenuPage
              products={products}
              loading={loading}
              error={error}
              search={search}
              setSearch={setSearch}
              onRetry={() => setTries((t) => t + 1)}
              cartIds={cartIds}
              onToggleCart={handleToggleCart}
            />
          }
        />
        <Route
          path="cart"
          element={
            <CartPage
              products={products}
              cartIds={cartIds}
              onToggleCart={handleToggleCart}
            />
          }
        />
        <Route
          path="product/:id"
          element={
            <ProductPage
              cartIds={cartIds}
              onToggleCart={handleToggleCart}
            />
          }
        />
        <Route
          path="checkout"
          element={<CheckoutPage onClearCart={handleClearCart} />}
        />
        <Route path="thanks" element={<ThanksPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}