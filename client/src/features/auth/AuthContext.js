import { createContext } from "react";

// ---------------------------------------------------------------------------
// AuthContext
// ---------------------------------------------------------------------------
// This file only CREATES the context object. It holds no state and no logic.
//
// Why is it a separate file?
// - AuthProvider.jsx (the component that owns the state) and useAuth.js
//   (the hook that reads the state) both need to import this same object.
// - Keeping it in its own small .js file also keeps Vite's Fast Refresh happy:
//   a .jsx file should only export components, not other values.
//
// The default value is null. That way useAuth can detect when someone uses it
// outside of an AuthProvider and throw a helpful error.
// Same pattern as CartContext.js.
export const AuthContext = createContext(null);
