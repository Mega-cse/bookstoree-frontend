import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);

  const cartCount = cart?.length || 0;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand fw-bold" to="/">
          <i className="bi bi-book-half me-2"></i>
          Bookstore
        </Link>

        {/* Toggle button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Items */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ms-auto align-items-center">

            {/* Books */}
            <li className="nav-item">
              <Link className="nav-link" to="/books">
                <i className="bi bi-journal-bookmark me-1"></i>
                Books
              </Link>
            </li>

            {/* Cart with badge */}
            <li className="nav-item position-relative">
              <Link className="nav-link" to="/cart">
                <i className="bi bi-cart3 me-1"></i>
                Cart
                {cartCount > 0 && (
                  <span className="badge bg-danger ms-1">
                    {cartCount}
                  </span>
                )}
              </Link>
            </li>

            {/* Admin */}
            {user && user.role === "admin" && (
              <li className="nav-item">
                <Link className="nav-link text-warning" to="/admin">
                  <i className="bi bi-speedometer2 me-1"></i>
                  Admin
                </Link>
              </li>
            )}

            {/* Auth Buttons */}
            {user ? (
              <li className="nav-item">
                <button className="btn btn-danger ms-2" onClick={logout}>
                  <i className="bi bi-box-arrow-right me-1"></i>
                  Logout
                </button>
              </li>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="btn btn-success ms-2" to="/login">
                    <i className="bi bi-person-check me-1"></i>
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-primary ms-2" to="/register">
                    <i className="bi bi-person-plus me-1"></i>
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
