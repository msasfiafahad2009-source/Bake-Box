import ProductCard from "./ProductCard";

function ProductSection({ products, cartIds, onAdd, onRemove, search = "" }) {
  if (products.length === 0) {
    return (
      <section>
        <p>No products match "{search}"</p>
      </section>
    );
  }

  return (
    <section className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          inCart={cartIds.includes(product.id)}
          onAdd={() => onAdd(product.id)}
          onRemove={() => onRemove(product.id)}
        />
      ))}
    </section>
  );
}

export default ProductSection;