import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import ProductOverview from "./pages/ProductOverview";
import Cart from "./pages/Cart";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";
// CHANGED (login, step 5): import the three new pages ...
import Register from "./pages/Register";
import Login from "./pages/Login";
import MyPage from "./pages/MyPage";
// CHANGED (login, step 5): ... and the guard that protects "Mina sidor".
import ProtectedRoute from "./features/auth/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="produkter" element={<ProductOverview />} />
        <Route path="varukorg" element={<Cart />} />
        <Route path="kopvillkor" element={<Terms />} />

        {/* CHANGED (login, step 5): new public routes, anyone can open them. */}
        <Route path="registrera" element={<Register />} />
        <Route path="logga-in" element={<Login />} />

        {/* CHANGED (login, step 5): protected route. ProtectedRoute shows
            MyPage only when logged in; otherwise it redirects to /logga-in. */}
        <Route
          path="mina-sidor"
          element={
            <ProtectedRoute>
              <MyPage />
            </ProtectedRoute>
          }
        />

        {/* The catch-all "*" route must stay last-ish: it matches any URL
            that no other route matched. (React Router ranks routes by how
            specific they are, so order is not strictly required, but keeping
            it last makes the file easier to read.) */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
