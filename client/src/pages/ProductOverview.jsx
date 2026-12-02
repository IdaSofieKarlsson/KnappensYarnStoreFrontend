import { useState } from "react";
import { Link } from "react-router-dom";
import { categories } from "../data/categories";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import ProductDetail from "../components/ProductDetail";
import Modal from "../components/Modal";
import "./ProductOverview.css";

export default function ProductOverview() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [lastAdded, setLastAdded] = useState(null);

  function handleBought(product, quantity) {
    setLastAdded({ name: product.name, quantity });
    setSelectedProduct(null);
  }

  return (
    <div className="page products">
      <h1>Välj bland alla våra garner!</h1>

      {/* Announced to screen readers when something is added to the cart. */}
      <p className="products-added" role="status">
        {lastAdded && (
          <>
            {lastAdded.quantity} st {lastAdded.name} ligger nu i varukorgen.{" "}
            <Link to="/varukorg">Gå till varukorgen</Link>
          </>
        )}
      </p>

      {categories.map((category) => (
        <section key={category.id} className="products-category" aria-labelledby={`cat-${category.id}`}>
          <h2 id={`cat-${category.id}`} className="products-category-title">
            {category.title}
          </h2>
          <ul className="products-grid">
            {products
              .filter((product) => product.category === category.id)
              .map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} onSelect={setSelectedProduct} />
                </li>
              ))}
          </ul>
        </section>
      ))}

      <Modal
        isOpen={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        labelledBy="product-detail-title"
      >
        {selectedProduct && (
          <ProductDetail
            key={selectedProduct.id}
            product={selectedProduct}
            onBought={handleBought}
          />
        )}
      </Modal>
    </div>
  );
}
