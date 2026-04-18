import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";
import { IoBagAddOutline } from "react-icons/io5";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-3 shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-3" to="/">
          <i className="bi bi-bag-heart-fill me-2 text-warning"></i> E-Shoe
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center gap-lg-3">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/shop">
                Shop
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                Contact
              </Link>
            </li>
            <li className="nav-item">
              <Link className="btn btn-warning px-3 fw-bold" to="/login">
                Login
              </Link>
            </li>
            <li className="nav-item">
              <Link className="btn btn-warning px-3 fw-bold" to="/sign-up">
                Sign Up
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link colorwhite" to="/cart">
                <IoBagAddOutline size={"24px"} />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
