import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./useAuth";

// ---------------------------------------------------------------------------
// ProtectedRoute
// ---------------------------------------------------------------------------
// A "guard" component: wrap a page in it to make the page visible only to
// logged-in users. In App.jsx (step 5) it is used like this:
//
//   <Route
//     path="mina-sidor"
//     element={
//       <ProtectedRoute>
//         <MyPage />
//       </ProtectedRoute>
//     }
//   />
//
// - Logged in:     it simply renders its children (the page inside it).
// - Not logged in: it renders <Navigate>, which immediately sends the visitor
//                  to /logga-in instead.
//
// `children` is a special React prop: it is whatever you put between the
// opening and closing tags, here <MyPage />.
//
// Reminder: this only hides the page in the browser. Without a backend there
// is no real security; anyone can edit localStorage in the DevTools.
// ---------------------------------------------------------------------------
export default function ProtectedRoute({ children }) {
  const { isLoggedIn } = useAuth();
  const location = useLocation();

  if (!isLoggedIn) {
    return (
      <Navigate
        to="/logga-in"
        // replace: the protected URL is replaced in the history, so pressing
        // Back after the redirect does not bounce the user here again.
        replace
        // state is passed along to the login page. LoginForm reads
        // location.state.from and sends the user back here after login.
        state={{ from: location.pathname }}
      />
    );
  }

  return children;
}
