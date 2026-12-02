import { useMemo, useReducer } from "react";
import { CartContext } from "./CartContext";
import { getProductById } from "../data/products";

// Cart items are stored as { productId, quantity }.
function cartReducer(items, action) {
  switch (action.type) {
    case "add": {
      const existing = items.find((item) => item.productId === action.productId);
      if (existing) {
        return items.map((item) =>
          item.productId === action.productId
            ? { ...item, quantity: item.quantity + action.quantity }
            : item
        );
      }
      return [...items, { productId: action.productId, quantity: action.quantity }];
    }
    case "remove":
      return items.filter((item) => item.productId !== action.productId);
    case "clear":
      return [];
    default:
      throw new Error(`Unknown cart action: ${action.type}`);
  }
}

export default function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, []);

  const value = useMemo(() => {
    // Join cart items with product data so pages get name, price and line totals.
    const lines = items.map((item) => {
      const product = getProductById(item.productId);
      return { ...item, product, lineTotal: product.price * item.quantity };
    });

    return {
      lines,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      total: lines.reduce((sum, line) => sum + line.lineTotal, 0),
      addToCart: (productId, quantity) => dispatch({ type: "add", productId, quantity }),
      removeFromCart: (productId) => dispatch({ type: "remove", productId }),
      clearCart: () => dispatch({ type: "clear" }),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
