function Header({ cartCount }) {
  return (
    <header className="page-header">
      <div>
        <h1>Product Showcase</h1>
        <p>Browse our store and add items to your cart.</p>
      </div>
      <div className="cart-count">Cart: {cartCount}</div>
    </header>
  );
}

export default Header;
