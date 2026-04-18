import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";
import shoeImg from "../assets/adidas-background.jpg";

function HeroSection() {
  return (
    <section
      className="hero-section d-flex align-items-center bg-light"
      style={{
        minHeight: "70vh",
        backgroundImage: `url(${shoeImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        width: "100%",
      }}
    >
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <h1 className="display-4 fw-bold mb-3 " style={{color:"white"}}>
              Step Into Style
              <br />
              <span className="text-warning">Find Your Perfect Pair</span>
            </h1>
            <p className="lead mb-4 " style={{color:"white"}}>
              Discover the latest trends in footwear for every occasion. Shop
              now and enjoy exclusive deals on top brands!
            </p>
            <a
              href="#shop"
              className="btn btn-warning btn-lg px-4 fw-bold shadow"
              style={{margin:"20px"}}
            >
              Shop Now
            </a>
          </div>
          <div className="col-md-6 text-center mt-5 mt-md-0">
            {/* <img
              src={shoeImg}
              alt="Shoe showcase"
              className="img-fluid rounded shadow-lg hero-img"
              style={{ maxHeight: "350px", objectFit: "cover" }}
            /> */}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
