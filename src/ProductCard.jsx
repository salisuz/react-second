function ProductCard({ name, price, onAdd }) {
  return (
    <article className="product-card">
      <h2>{name}</h2>
      <p className="product-price">${price}</p>
      <button onClick={onAdd}>Add to Cart</button>
    </article>
  );
}

export default ProductCard;
