import ProductCard from "../components/products/ProductCard";

export default function MenuPage({
  products,
  loading,
  error,
  search,
  setSearch,
  onRetry,
  cartIds,
  onToggleCart,
}) {
  if (loading && products.length === 0 && search === "") {
    return <p>Loading the menu...</p>;
  }

  if (error !== "") {
    return (
      <div className="bake-card">
        <p>Sorry: {error}</p>
        <button className="btn-primary" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <section>
      <h2>OUR BAKES</h2>

      <input
        type="text"
        placeholder="Search warm treats..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          maxWidth: "400px",
          padding: "10px 14px",
          marginBottom: "1.5rem",
          borderRadius: "999px",
          border: "1px solid #d9b9b0",
        }}
      />

      {loading && <p>Searching...</p>}

      {!loading && products.length === 0 && (
        <p>No treats match &ldquo;{search}&rdquo;</p>
      )}

      <div
        className="bake-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "1.25rem",
        }}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            {...product}
            inCart={cartIds.includes(product.id)}
            onToggleCart={onToggleCart}
          />
        ))}
      </div>
    </section>
  );
}