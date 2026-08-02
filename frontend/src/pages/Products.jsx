import { useEffect, useState } from "react";
import API from "../api";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        console.log("Fetching products from:", `${API.defaults.baseURL}/products`);
        const response = await API.get("/products");
        console.log("Products response received:", response.data);
        setProducts(response.data);
      } catch (err) {
        console.error("Products fetch error:", err);
        setError(err.response?.data?.message || err.message || "Unable to load products right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="page products-page">
      <div className="page__header">
        <h2>Featured Products</h2>
        <p>Browse the latest products from our store.</p>
      </div>

      {loading && <p className="status">Loading products...</p>}
      {error && <p className="status status--error">{error}</p>}

      {!loading && !error && (
        <div className="product-grid">
          {products.map((product, index) => (
            <ProductCard
              key={product._id || `${product.name}-${index}`}
              product={product}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Products;