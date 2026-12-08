import { startTransition } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../features/auth/useAuth";
import CartContents from "../components/CartContents";
import "./MyPage.css";

// ---------------------------------------------------------------------------
// MyPage, "Mina sidor" (route: /mina-sidor, added to App.jsx in step 5)
// ---------------------------------------------------------------------------
// Only reachable when logged in: App.jsx wraps it in <ProtectedRoute>.
// That means `user` is never null here, so we can safely read user.userName.
//
// It shows two things:
//   1. Personal info. Only the userName is real (from the auth context);
//      the rest is made-up dummy data, since register only asks for a
//      userName and a userPassword.
//   2. The cart, using the same CartContents component as the /varukorg page.
// ---------------------------------------------------------------------------

// Dummy personal info, the same for every user. Kept outside the component
// because it never changes (no need to recreate it on every render).
const dummyInfo = {
  fullName: "Kim Garnsson",
  email: "kim.garnsson@example.com",
  address: "Nystanvägen 12, 123 45 Maskby",
  memberSince: "2026",
};

export default function MyPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    // We want to end up on the start page after logging out.
    // Problem: React Router runs page changes as a low-priority "transition",
    // while logout() is a normal (high-priority) state update. React would
    // render the logout first, while we are still on /mina-sidor, and then
    // ProtectedRoute would send us to /logga-in instead of the start page.
    // Solution: put BOTH updates in the same startTransition, so React
    // applies them together in one render: new page AND logged out.
    startTransition(() => {
      navigate("/");
      logout();
    });
  }

  return (
    <div className="page my-page">
      <h1>Mina sidor</h1>
      <p className="my-page-welcome">
        Välkommen, <strong>{user.userName}</strong>!
      </p>

      {/* <section> + aria-labelledby: screen readers announce the section
          with its heading's text. The id must match the h2's id. */}
      <section className="my-page-section" aria-labelledby="my-info-title">
        <h2 id="my-info-title">Mina uppgifter</h2>
        {/* A description list (<dl>) is the semantic HTML element for
            label/value pairs: <dt> is the label, <dd> is the value. */}
        <dl className="my-info">
          <div className="my-info-row">
            <dt>Användarnamn</dt>
            <dd>{user.userName}</dd>
          </div>
          <div className="my-info-row">
            <dt>Namn</dt>
            <dd>{dummyInfo.fullName}</dd>
          </div>
          <div className="my-info-row">
            <dt>E-post</dt>
            <dd>{dummyInfo.email}</dd>
          </div>
          <div className="my-info-row">
            <dt>Adress</dt>
            <dd>{dummyInfo.address}</dd>
          </div>
          <div className="my-info-row">
            <dt>Medlem sedan</dt>
            <dd>{dummyInfo.memberSince}</dd>
          </div>
        </dl>
        <p className="my-info-note muted">
          Uppgifterna ovan är påhittade, förutom ditt användarnamn.
        </p>
        <button type="button" className="btn btn-soft" onClick={handleLogout}>
          Logga ut
        </button>
      </section>

      <section className="my-page-section" aria-labelledby="my-cart-title">
        <h2 id="my-cart-title">Min varukorg</h2>
        {/* The same component as on the /varukorg page. */}
        <CartContents />
      </section>
    </div>
  );
}
