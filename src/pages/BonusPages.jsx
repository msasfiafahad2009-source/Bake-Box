import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export function CheckoutPage({ onClearCart }) {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    onClearCart();
    navigate("/thanks");
  }

  return (
    <div>
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Your Name:{" "}
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ padding: "6px", marginRight: "8px" }}
          />
        </label>
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}

export function ThanksPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const id = setTimeout(() => {
      navigate("/");
    }, 3000);

    return () => clearTimeout(id);
  }, [navigate]);

  return (
    <div className="card">
      <h2>Thank you for your order!</h2>
      <p>Returning to the menu in 3 seconds...</p>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="card">
      <h2>About Noor's Bake Box</h2>
      <p>
        Fresh weekend bakes pulled warm from Noor's brick oven every Saturday
        and Sunday at Lantern Tree Courtyard, Karachi.
      </p>
    </div>
  );
}

export function NotFound() {
  return (
    <div>
      <h2>404 - Page Not Found</h2>
      <p>That page does not exist.</p>
      <Link to="/">Go back to Menu</Link>
    </div>
  );
}