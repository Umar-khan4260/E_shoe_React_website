import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";

function Testimonial() {
  return (
    <section className="py-5 bg-light" id="testimonials">
      <div className="container">
        <h2 className="text-center mb-5 fw-bold">What Our Customers Say</h2>
        <div className="row g-4 justify-content-center">
          <div className="col-md-4">
            <div className="card shadow border-0 h-100">
              <div className="card-body">
                <p className="card-text">
                  “The shoes are super comfortable and stylish. Delivery was
                  quick and the support was amazing!”
                </p>
                <div className="d-flex align-items-center mt-4">
                  <img
                    src="https://randomuser.me/api/portraits/men/32.jpg"
                    alt="customer"
                    className="rounded-circle me-3"
                    width="50"
                    height="50"
                  />
                  <div>
                    <h6 className="mb-0">John Doe</h6>
                    <small className="text-muted">Verified Buyer</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow border-0 h-100">
              <div className="card-body">
                <p className="card-text">
                  “Best online shoe store! The variety and quality are
                  unmatched. I’ll definitely shop again.”
                </p>
                <div className="d-flex align-items-center mt-4">
                  <img
                    src="https://randomuser.me/api/portraits/women/44.jpg"
                    alt="customer"
                    className="rounded-circle me-3"
                    width="50"
                    height="50"
                  />
                  <div>
                    <h6 className="mb-0">Jane Smith</h6>
                    <small className="text-muted">Sneaker Enthusiast</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow border-0 h-100">
              <div className="card-body">
                <p className="card-text">
                  “Amazing deals and top-notch customer service. My go-to place
                  for shoes!”
                </p>
                <div className="d-flex align-items-center mt-4">
                  <img
                    src="https://randomuser.me/api/portraits/men/65.jpg"
                    alt="customer"
                    className="rounded-circle me-3"
                    width="50"
                    height="50"
                  />
                  <div>
                    <h6 className="mb-0">Alex Lee</h6>
                    <small className="text-muted">Happy Customer</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonial;
