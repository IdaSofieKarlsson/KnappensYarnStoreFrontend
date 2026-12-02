import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";
import { formatPrice } from "../utils/formatPrice";
import Modal from "../components/Modal";
import "./Cart.css";

export default function Cart() {
  const { lines, total, removeFromCart, clearCart } = useCart();
  // Amount of the purchase that was just completed, shown in the popup.
  const [paidAmount, setPaidAmount] = useState(null);

  function handleCheckout() {
    setPaidAmount(total);
    clearCart();
  }

  return (
    <div className="page cart">
      <h1>Din varukorg</h1>

      {lines.length === 0 ? (
        <div className="cart-empty">
          <p>Din varukorg är tom.</p>
          <div className="cart-empty-actions">
            <Link to="/" className="btn btn-primary">
              Till startsidan
            </Link>
            <Link to="/produkter" className="btn btn-soft">
              Se alla garner
            </Link>
          </div>
        </div>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th scope="col">Produkt</th>
                <th scope="col">Antal</th>
                <th scope="col">À-pris</th>
                <th scope="col">Totalt</th>
                <th scope="col">
                  <span className="visually-hidden">Ta bort</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {lines.map((line) => (
                <tr key={line.productId}>
                  <td data-label="Produkt">
                    <div className="cart-product">
                      <span className="cart-product-name">{line.product.name}</span>
                      <span className="cart-product-brand">{line.product.brand}</span>
                    </div>
                  </td>
                  <td data-label="Antal">{line.quantity} st</td>
                  <td data-label="À-pris">{formatPrice(line.product.price)}</td>
                  <td data-label="Totalt" className="cart-line-total">
                    {formatPrice(line.lineTotal)}
                  </td>
                  <td className="cart-remove-cell">
                    <button
                      type="button"
                      className="cart-remove"
                      onClick={() => removeFromCart(line.productId)}
                    >
                      Ta bort<span className="visually-hidden"> {line.product.name}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-summary">
            <p className="cart-total">
              Total summa: <strong>{formatPrice(total)}</strong>
            </p>
            <button type="button" className="btn btn-primary" onClick={handleCheckout}>
              Slutför köp
            </button>
          </div>
        </>
      )}

      <Modal
        isOpen={paidAmount !== null}
        onClose={() => setPaidAmount(null)}
        labelledBy="checkout-title"
      >
        <div className="cart-done">
          <h2 id="checkout-title">Tack för ditt köp!</h2>
          <p>
            Du har slutfört köp av {formatPrice(paidAmount ?? 0)} virtuella garn. Postnord kommer
            att slarva bort ditt paket.
          </p>
          <button type="button" className="btn btn-primary" onClick={() => setPaidAmount(null)}>
            Stäng
          </button>
        </div>
      </Modal>
    </div>
  );
}
