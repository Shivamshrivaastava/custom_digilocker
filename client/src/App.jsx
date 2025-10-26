import { Outlet, Link } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

export default function App() {
  const { user, logout } = useAuth();
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <header
        style={{
          display: "flex",
          gap: 16,
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Link to="/">🏠 Digilocker</Link>
        <nav style={{ display: "flex", gap: 12 }}>
          {!user ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          ) : (
            <>
              <span>Hello, {user.firstName || user.email}</span>
              <button onClick={logout}>Logout</button>
            </>
          )}
        </nav>
      </header>
      <hr />
      <Outlet />
    </div>
  );
}
