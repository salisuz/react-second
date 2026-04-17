import ProductCard from "./ProductCard.jsx";

function ProductList({ products, onAddToCart }) {
  return (
    <section className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          onAdd={() => onAddToCart(product.id)}
        />
      ))}
    </section>
  );
}

export default ProductList;
