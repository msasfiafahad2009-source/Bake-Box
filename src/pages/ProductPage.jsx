import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function ProductPage({ cartIds, onToggleCart }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);

    fetch(`/api/products/${id}`)
      .then((res) => {
        if (res.status === 404) {
          setNotFound(true);
          return null;
        }
        if (!res.ok) throw new Error("Server error");
        return res.json();
      })
      .then((data) => {
        if (data) setProduct(data);
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading product...</p>;

  if (notFound || !product) {
    return (
      <div>
        <h2>Product not found</h2>
        <button onClick={() => navigate(-1)}>Back</button>
      </div>
    );
  }

  const inCart = cartIds.includes(product.id);

  return (
    <div className="card">
      <h2>{product.name}</h2>
      <p>
        <strong>Price:</strong> Rs {product.price}
      </p>
      {product.description && <p>{product.description}</p>}

      <div style={{ display: "flex", gap: "8px", marginTop: "1rem" }}>
        {!product.soldOut && (
          <button onClick={() => onToggleCart(product.id)}>
            {inCart ? "Remove from cart" : "Add to cart"}
          </button>
        )}
        <button onClick={() => navigate(-1)}>Back</button>
      </div>
    </div>
  );
}