import { useState } from "react";

function ProductCard({ name, price, inStock, left, image, description }) {
  const [qty, setQty] = useState(1);
  const [soldOut, setSoldOut] = useState(!inStock);
  const [showDetails, setShowDetails] = useState(false);
  const [liked, setLiked] = useState(false);

  const lineTotal = price * qty;

  return (
    <div className={`bake-card ${soldOut ? "bake-card--soldout" : ""}`}>
      <div>
        {image && (
          <img
            src={image}
            alt={name}
            style={{
              width: "100%",
              height: "180px",
              objectFit: "cover",
              marginBottom: "0.75rem",
            }}
          />
        )}

        <div className="badge-row">
          {soldOut && <span className="tag-pill tag-soldout">Sold out</span>}
          {!soldOut && left < 5 && (
            <span className="tag-pill tag-low">Only {left} left!</span>
          )}
        </div>

        <h3>
          {name}{" "}
          <button onClick={() => setLiked(!liked)}>
            {liked ? "♥" : "♡"}
          </button>
        </h3>
        <p className="bake-price">Rs {price}</p>

        {!soldOut && (
          <div style={{ marginBottom: "0.75rem" }}>
            <button onClick={() => { if (qty > 1) setQty(qty - 1); }}>-</button>
            <span style={{ fontWeight: 700, margin: "0 0.5rem" }}>{qty}</span>
            <button onClick={() => setQty(qty + 1)}>+</button>
            <p style={{ marginTop: "0.4rem", fontWeight: 700 }}>
              Line total: Rs {lineTotal}
            </p>
          </div>
        )}

        <button onClick={() => setShowDetails(!showDetails)}>
          {showDetails ? "Hide details" : "Show details"}
        </button>
        {showDetails && <p style={{ marginTop: "0.5rem" }}>{description}</p>}

        <div style={{ marginTop: "0.5rem" }}>
          <button onClick={() => setSoldOut(!soldOut)}>
            {soldOut ? "Back in stock" : "Mark as sold out"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;