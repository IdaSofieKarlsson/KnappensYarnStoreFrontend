import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import CartProvider from "./context/CartProvider";
// CHANGED (login, step 5): import the AuthProvider from the auth feature folder.
import AuthProvider from "./features/auth/AuthProvider";
import App from "./App";
import "./styles/colors.css";
import "./styles/global.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      {/* CHANGED (login, step 5): AuthProvider wraps the whole app, so every
          component (Navbar, pages, forms) can call useAuth().
          It must be INSIDE BrowserRouter only if it used router hooks; it
          doesn't, but keeping all providers inside the router is a safe habit.
          The order of AuthProvider and CartProvider does not matter here,
          since neither one uses the other. */}
      <AuthProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
