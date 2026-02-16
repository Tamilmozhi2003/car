import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";
import image1 from "../assets/images/c1.jpg";
import image2 from "../assets/images/c2.jpg";

function Home() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: '#0d6784' }}
      
      >
        <div className="container-fluid">
          {/* Brand Logo + Text */}
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
            
           ACCESSORIES
          </Link>
      
          {/* Toggler */}
          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
      
          {/* Menu Items */}
          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav align-items-lg-center">
              <li className="nav-item mx-2">
                <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
              </li>
           <li className="nav-item mx-2">
                <Link to="/Products" className="nav-link text-black d-flex align-items-center">products</Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
              </li>
              
              <li className="nav-item mx-2">
                <Link to="/Offer" className="nav-link text-black d-flex align-items-center">Offer</Link>
              </li>
               <li className="nav-item mx-2">
                <Link to="/Contact" className="nav-link text-black d-flex align-items-center">Contact</Link>
              </li>
      
              <li className="nav-item mx-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              </li>
      <li className="nav-item mx-2 py-2">
          <a href="tel:+919488748528" className="btn btn-success">
            📞 Call Us: +91 9488748528
          </a>
        </li>
      
              
      
              {/* Login Button */}
              <li className="nav-item mx-2">
                <Link
                  to="/login"
                  className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
<section>
       <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src={image1} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src={image2} class="d-block w-100" alt="..."/>
    </div>
    
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
</section>
<div class="container py-5">

<h2 class="fw-bold mb-4">Shop By Equipment</h2>

<div class="row text-center g-3">

<div class="col-4 col-md-2">
<div class="category-box">
<i class="bi bi-tools"></i>
<p>Shock Absorber</p>
</div>
</div>

<div class="col-4 col-md-2">
<div class="category-box">
<i class="bi bi-car-front"></i>
<p>Bumpers</p>
</div>
</div>

<div class="col-4 col-md-2">
<div class="category-box">
<i class="bi bi-gear"></i>
<p>Engine Parts</p>
</div>
</div>

<div class="col-4 col-md-2">
<div class="category-box">
<i class="bi bi-disc"></i>
<p>Brakes</p>
</div>
</div>

<div class="col-4 col-md-2">
<div class="category-box">
<i class="bi bi-battery-charging"></i>
<p>Battery</p>
</div>
</div>

<div class="col-4 col-md-2">
<div class="category-box">
<i class="bi bi-circle"></i>
<p>Wheel & Tire</p>
</div>
</div>

</div>
</div>



 <section class="py-5 bg-light">
  <div class="container text-center">

    <h2 class="fw-bold mb-3">Our Car Accessories Services</h2>
    <p class="text-muted mb-5">
      From selection to installation, we provide everything your car needs for style, comfort, and performance.
    </p>

    <div class="row g-4">

 
      <div class="col-md-4">
        <div class="p-4 shadow-sm bg-white h-100 rounded">
          <div class="fs-1 text-primary mb-3">
            <i class="bi bi-tools"></i>
          </div>
          <h5 class="fw-bold">Professional Installation</h5>
          <p class="text-muted">
            Expert fitting for seat covers, music systems, lights, and all accessories with perfect finishing.
          </p>
        </div>
      </div>

  
      <div class="col-md-4">
        <div class="p-4 shadow-sm bg-white h-100 rounded">
          <div class="fs-1 text-success mb-3">
            <i class="bi bi-car-front-fill"></i>
          </div>
          <h5 class="fw-bold">Free Car Checkup</h5>
          <p class="text-muted">
            Our specialists help you choose the right accessories based on your vehicle model and usage.
          </p>
        </div>
      </div>

  
      <div class="col-md-4">
        <div class="p-4 shadow-sm bg-white h-100 rounded">
          <div class="fs-1 text-danger mb-3">
            <i class="bi bi-truck"></i>
          </div>
          <h5 class="fw-bold">Fast Doorstep Delivery</h5>
          <p class="text-muted">
            Safe packaging and quick delivery to your home with installation support available.
          </p>
        </div>
      </div>

    

<div class="col-md-4">
  <div class="p-4 shadow-sm bg-white h-100 rounded">
    <div class="fs-1 text-warning mb-3">
      <i class="bi bi-shield-check"></i>
    </div>
    <h5 class="fw-bold">Car Protection Solutions</h5>
    <p class="text-muted">
      Paint protection film, floor mats, and dashboard covers to keep your car safe from scratches and damage.
    </p>
  </div>
</div>


<div class="col-md-4">
  <div class="p-4 shadow-sm bg-white h-100 rounded">
    <div class="fs-1 text-info mb-3">
      <i class="bi bi-speaker"></i>
    </div>
    <h5 class="fw-bold">Premium Audio Upgrade</h5>
    <p class="text-muted">
      High-quality speakers, subwoofers, and Android touch systems for a powerful music experience.
    </p>
  </div>
</div>


<div class="col-md-4">
  <div class="p-4 shadow-sm bg-white h-100 rounded">
    <div class="fs-1 text-secondary mb-3">
      <i class="bi bi-droplet-half"></i>
    </div>
    <h5 class="fw-bold">Car Cleaning & Detailing</h5>
    <p class="text-muted">
      Interior and exterior detailing services including polishing, washing, and perfume treatment.
    </p>
  </div>
  <div>
    </div>
    </div>
    </div>
    </div>
</section>
<div class="container py-5">
<h2 class="text-center fw-bold mb-5">Our Journey</h2>

<div class="timeline">

<div class="timeline-item">
<h5>2019 — Local Garage Start</h5>
<p>Started installing seat covers and lighting upgrades for nearby customers.</p>
</div>

<div class="timeline-item">
<h5>2021 — Expanded Product Range</h5>
<p>Added safety accessories like reverse cameras and phone holders.</p>
</div>

<div class="timeline-item">
<h5>2023 — Online Store Launch</h5>
<p>Opened nationwide delivery with carefully selected quality products.</p>
</div>

<div class="timeline-item">
<h5>Today — Growing Community</h5>
<p>Serving thousands of drivers with trusted accessories and support.</p>
</div>

</div>
</div>


<footer class="bg-dark text-light pt-5 pb-3">
  <div class="container">
    <div class="row g-4">

      
      <div class="col-md-3">
        <h4 class="fw-bold">AutoCare Garage</h4>
        <p class="small text-secondary">
          Upgrade comfort, safety and style with quality car accessories.
          Built for drivers who care about every ride.
        </p>
      </div>

     
      <div class="col-6 col-md-3">
        <h6 class="fw-bold">Accessories</h6>
        <ul class="list-unstyled small">
          <li><a href="#" class="text-secondary text-decoration-none">Interior Comfort</a></li>
          <li><a href="#" class="text-secondary text-decoration-none">Exterior Styling</a></li>
          <li><a href="#" class="text-secondary text-decoration-none">Lighting & Electronics</a></li>
          <li><a href="#" class="text-secondary text-decoration-none">Safety Essentials</a></li>
          <li><a href="#" class="text-secondary text-decoration-none">Travel Utility</a></li>
        </ul>
      </div>

      
      <div class="col-6 col-md-3">
        <h6 class="fw-bold">Driver Support</h6>
        <ul class="list-unstyled small">
          <li><a href="#" class="text-secondary text-decoration-none">Order Tracking</a></li>
          <li><a href="#" class="text-secondary text-decoration-none">Installation Help</a></li>
          <li><a href="#" class="text-secondary text-decoration-none">Warranty & Returns</a></li>
          <li><a href="#" class="text-secondary text-decoration-none">FAQs</a></li>
          <li><a href="#" class="text-secondary text-decoration-none">Contact Us</a></li>
        </ul>
      </div>

     
      <div class="col-md-3">
        <h6 class="fw-bold">Contact</h6>
        <p class="small mb-1">📞 +91 99526 46012</p>
        <p class="small mb-1">✉ help@autocaregarage.com</p>
        <p class="small mb-2">📍 Chennai, India</p>
        <p class="small text-secondary">Mon–Sat: 9:30AM – 8:30PM</p>
      </div>

    </div>

    <hr class="border-secondary mt-4"/>

    
    <div class="text-center small text-secondary">
      © 2025 AutoCare Garage — Drive safer • Drive smarter • Upgrade your ride 🚗
    </div>
  </div>
</footer>



       

     
      
    </>
  );
}

export default Home;