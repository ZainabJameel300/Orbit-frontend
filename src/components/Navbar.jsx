import { Link, NavLink } from "react-router";
import orbitLogo from "../assets/orbitlogo.png";
import { useAuth } from "../context/AuthContext";
import "../styles/Navbar.css";

function Navbar() {
  const { logout, user } = useAuth();

  return (
    <aside className="sidebar">
      <Link className="sidebar-brand" to="/">
        <img src={orbitLogo} alt="Orbit home" />
      </Link>

      <nav className="sidebar-links" aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>

        {user ? (
          <NavLink to={`/profile/${user._id}`} end>Profile</NavLink>
        ) : (
          <>
            <NavLink to="/sign-in">Sign in</NavLink>
            <NavLink to="/sign-up">Sign up</NavLink>
          </>
        )}
        {user?.role === "admin" && <NavLink to="/admin">Admin Dashboard</NavLink>}
      </nav>

      {user && (
        <div className="sidebar-account">
          <Link className="sidebar-avatar" to={`/profile/${user._id}`} aria-label="View profile">
            {user.username?.charAt(0).toUpperCase() || "O"}
          </Link>

          <div>
            <strong>{user.username}</strong>
            <button type="button" onClick={logout}>Sign out</button>
          </div>
        </div>
      )}
    </aside>
  );
}

export default Navbar;
