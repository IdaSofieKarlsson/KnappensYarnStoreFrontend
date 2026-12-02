import { formatPrice } from "../utils/formatPrice";
import "./ProductCard.css";

// A clickable product tile that opens the product popup.
export default function ProductCard({ product, onSelect }) {
  return (
    <button type="button" className="product-card" onClick={() => onSelect(product)}>
      <img className="product-card-image" src={product.image} alt="" />
      <span className="product-card-brand">{product.brand}</span>
      <span className="product-card-name">{product.name}</span>
      <span className="product-card-meta">
        {product.fiber}, {product.weightGrams} g
      </span>
      <span className="product-card-price">{formatPrice(product.price)}</span>
    </button>
  );
}
