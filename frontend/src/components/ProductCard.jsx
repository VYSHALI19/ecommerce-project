function ProductCard({ product, onAddToCart }) {
  const price = `₹${Number(product.price || 0).toLocaleString()}`;

  return (
    <article className="product-card">
      <div className="product-card__badge">Featured</div>
      <h3 className="product-card__title">{product.name}</h3>
      <p className="product-card__price">{price}</p>
      <p className="product-card__description">{product.description}</p>
      <button
        type="button"
        className="product-card__button"
        onClick={() => onAddToCart(product)}
      >
        Add to Cart
      </button>
    </article>
  );
}

export default ProductCard;
