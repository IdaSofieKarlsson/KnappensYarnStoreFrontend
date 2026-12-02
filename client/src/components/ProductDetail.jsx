import { useState } from "react";
import { useCart } from "../context/useCart";
import { formatPrice } from "../utils/formatPrice";
import QuantityPicker from "./QuantityPicker";
import "./ProductDetail.css";

// Content of the product popup: name, image, facts, amount and a buy button.
export default function ProductDetail({ product, onBought }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  function handleBuy() {
    addToCart(product.id, quantity);
    onBought(product, quantity);
  }

  return (
    <article className="product-detail">
      <img className="product-detail-image" src={product.image} alt="" />
      <p className="product-detail-brand">{product.brand}</p>
      <h2 id="product-detail-title" className="product-detail-name">
        {product.name}
      </h2>
      <p className="product-detail-description">{product.description}</p>

      <dl className="product-detail-facts">
        <div>
          <dt>Färg</dt>
          <dd>{product.color}</dd>
        </div>
        <div>
          <dt>Material</dt>
          <dd>{product.fiber}</dd>
        </div>
        <div>
          <dt>Vikt / längd</dt>
          <dd>
            {product.weightGrams} g / {product.lengthMeters} m
          </dd>
        </div>
        <div>
          <dt>Stickor</dt>
          <dd>{product.needleSize}</dd>
        </div>
      </dl>

      <p className="product-detail-price">
        {formatPrice(product.price)} <span className="muted">/ nystan</span>
      </p>

      <div className="product-detail-buy">
        <label htmlFor="product-quantity">Antal</label>
        <QuantityPicker id="product-quantity" value={quantity} onChange={setQuantity} />
        <button type="button" className="btn btn-primary" onClick={handleBuy}>
          Köp · {formatPrice(product.price * quantity)}
        </button>
      </div>
    </article>
  );
}
