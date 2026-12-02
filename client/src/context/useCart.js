import { useContext } from "react";
import { CartContext } from "./CartContext";

// Gives access to the cart from any component inside CartProvider.
export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) {
    throw new Error("useCart must be used inside a CartProvider");
  }
  return cart;
}
