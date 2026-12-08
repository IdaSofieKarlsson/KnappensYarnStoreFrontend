// CHANGED in step 4: the cart table, checkout button and "thank you" popup
// were moved into the reusable component components/CartContents.jsx, so the
// same cart can also be shown on "Mina sidor" (pages/MyPage.jsx).
// This page now only provides the page frame and the heading.
//
// CHANGED: removed imports that moved with the code (useState, Link, useCart,
// formatPrice, Modal) and the "./Cart.css" import (that file was moved to
// components/CartContents.css).
// CHANGED: new import of the CartContents component.
import CartContents from "../components/CartContents";

export default function Cart() {
  return (
    <div className="page cart">
      <h1>Din varukorg</h1>
      {/* CHANGED: everything that used to be here is now inside CartContents. */}
      <CartContents />
    </div>
  );
}
