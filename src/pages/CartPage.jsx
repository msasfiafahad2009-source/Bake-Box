import { useNavigate, Link } from "react-router-dom";

export default function CartPage({ products, cartIds, onToggleCart }) {
  const navigate = useNavigate();

  const cartItems = products.filter((p) => cartIds.includes(p.id));
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h2>Your cart</h2>

      {cartItems.length === 0 ? (
        <div className="card">
          <p style={{ margin: "0 0 8px 0" }}>
            Your box is running on 0% sugar right now—even the crumbs are lonely! 🍪
          </p>
          <Link to="/" style={{ color: "#7b1e22", fontWeight: "bold" }}>
            Rescue a warm brownie from the menu →
          </Link>
        </div>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="card"
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
            >
              <span>
                {item.name} - Rs {item.price}
              </span>
              <button onClick={() => onToggleCart(item.id)}>Remove</button>
            </div>
          ))}

          <h3>Total: Rs {total}</h3>
          <Link to="/checkout">
            <button style={{ marginRight: "8px" }}>Proceed to Checkout</button>
          </Link>
        </>
      )}

      <button onClick={() => navigate(-1)} style={{ marginTop: "1rem" }}>
        Back
      </button>
    </div>
  );
}