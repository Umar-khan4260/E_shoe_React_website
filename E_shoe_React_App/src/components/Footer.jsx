import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";

function Footer() {
  return (
    <footer
      className="navbar navbar-dark bg-dark py-4 mt-5 w-100"
      style={{ margin: 0, padding: 0 }}
    >
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center w-100">
        <div className="mb-2 mb-md-0 text-center text-md-start">
          <span className="fw-bold text-warning">E-Shoe</span> &copy;{" "}
          {new Date().getFullYear()} All rights reserved.
        </div>
        <div className="text-center text-md-end mt-2 mt-md-0">
          <a href="#" className="text-light me-3 text-decoration-none">
            Privacy Policy
          </a>
          <a href="#" className="text-light text-decoration-none">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
