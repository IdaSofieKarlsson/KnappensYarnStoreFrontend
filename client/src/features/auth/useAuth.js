import { useContext } from "react";
import { AuthContext } from "./AuthContext";

// ---------------------------------------------------------------------------
// useAuth
// ---------------------------------------------------------------------------
// A small custom hook that gives any component access to the login state.
//
// Usage in a component:
//   const { user, isLoggedIn, register, login, logout } = useAuth();
//
// It is just a wrapper around useContext(AuthContext), plus a safety check:
// if the component is NOT inside <AuthProvider>, the context value is null
// (the default from AuthContext.js) and we throw a clear error instead of
// letting the app crash later with "cannot read property of null".
// Same pattern as useCart.js.
export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return auth;
}
