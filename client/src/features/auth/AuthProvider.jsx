import { useMemo, useState } from "react";
import { AuthContext } from "./AuthContext";

// ---------------------------------------------------------------------------
// AuthProvider
// ---------------------------------------------------------------------------
// A frontend-only "login" for a school exercise. There is NO backend and NO
// real security here: everything is stored in the browser's localStorage,
// and passwords are stored in plain text. Never do this in a real app.
//
// localStorage only stores strings, so we use JSON.stringify when saving
// and JSON.parse when reading.
//
// Two keys are used in localStorage:
//
//   "users" -> every registered account, as an array:
//              [{ "userName": "ida", "userPassword": "hemligt" }, ...]
//
//   "user"  -> the account that is logged in right now:
//              { "userName": "ida" }
//              The password is deliberately NOT copied here; the rest of the
//              app only needs to know WHO is logged in.
//              If nobody is logged in, the key does not exist.
//
// Because the logged-in user is saved in localStorage, the user stays logged
// in after a page reload or after closing and reopening the browser tab.
// ---------------------------------------------------------------------------

// The localStorage key names, written once so they cannot be misspelled.
const USERS_KEY = "users";
const USER_KEY = "user";

// --- Small helper functions (outside the component) ------------------------
// They do not use any React state, so they do not need to live inside the
// component. This also makes them easy to copy to another project.

// Reads the list of registered users. Returns an empty array if nothing is
// saved yet, or if the saved value is broken (e.g. edited by hand).
function readUsers() {
  try {
    const saved = localStorage.getItem(USERS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

// Saves the whole list of users (overwrites the old list).
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Reads the logged-in user. Returns null if nobody is logged in.
function readLoggedInUser() {
  try {
    const saved = localStorage.getItem(USER_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

// --- The provider component -------------------------------------------------
// Wrap the app in <AuthProvider> (we do that in main.jsx in step 5).
// Every component inside it can then call useAuth().
export default function AuthProvider({ children }) {
  // The logged-in user lives in React state so that components re-render
  // when someone logs in or out.
  // Passing a FUNCTION to useState (a "lazy initializer") means
  // readLoggedInUser runs only once, on the first render, instead of reading
  // localStorage on every render.
  const [user, setUser] = useState(readLoggedInUser);

  // useMemo builds the value object once, and only rebuilds it when `user`
  // changes. Without it, every render of AuthProvider would create a new
  // object and force all components using useAuth to re-render.
  const value = useMemo(() => {
    // Creates a new account.
    // Returns an object the form can use to show a message:
    //   { success: true }                        -> account created
    //   { success: false, message: "..." }       -> show the message
    // The messages are in Swedish because they are shown in the UI.
    // Note: register does NOT log the user in; the user logs in afterwards.
    function register(userName, userPassword) {
      // trim() removes spaces at the start and end, so " ida " becomes "ida".
      const name = userName.trim();

      if (!name || !userPassword) {
        return { success: false, message: "Fyll i både användarnamn och lösenord." };
      }

      const users = readUsers();

      // Reject a userName that is already taken. The comparison ignores
      // upper/lower case, so "Ida" and "ida" count as the same name.
      const nameTaken = users.some(
        (existing) => existing.userName.toLowerCase() === name.toLowerCase()
      );
      if (nameTaken) {
        return { success: false, message: "Användarnamnet är redan upptaget." };
      }

      // Add the new account to the list and save the list.
      saveUsers([...users, { userName: name, userPassword }]);
      return { success: true };
    }

    // Logs in an existing account. Returns the same kind of object as register.
    function login(userName, userPassword) {
      const name = userName.trim();
      const users = readUsers();

      // Find an account where BOTH the name and the password match.
      // The name ignores case (like in register); the password does not.
      const match = users.find(
        (existing) =>
          existing.userName.toLowerCase() === name.toLowerCase() &&
          existing.userPassword === userPassword
      );

      if (!match) {
        // Same message whether the name or the password was wrong. That is
        // common practice: it does not reveal which user names exist.
        return { success: false, message: "Fel användarnamn eller lösenord." };
      }

      // Save only the userName (not the password) as the logged-in user,
      // both in localStorage (survives reload) and in state (re-renders UI).
      const loggedInUser = { userName: match.userName };
      localStorage.setItem(USER_KEY, JSON.stringify(loggedInUser));
      setUser(loggedInUser);
      return { success: true };
    }

    // Logs out: remove the logged-in user from localStorage and from state.
    // The "users" list is kept, so the account can log in again later.
    function logout() {
      localStorage.removeItem(USER_KEY);
      setUser(null);
    }

    // This is everything useAuth() returns.
    return {
      user, // { userName } or null
      isLoggedIn: user !== null, // handy true/false for navbar and protected pages
      register,
      login,
      logout,
    };
  }, [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
