import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image11 from "../assets/images/about.jpg";

function About() {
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

      <h2 className="text-center fw-bold mb-4 mt-2">About</h2>
<div class="container my-5">
  <div class="row align-items-center g-4">

   
    <div class="col-md-6"data-aos="flip-up">
      <img 
        src={image11}
        class="img-fluid rounded-4 shadow" 
        alt="Lamp Lights About"/>
    </div>

   
    <div class="col-md-6">
      <h1 class="fw-bold">Automotive Lifestyle Hub</h1>
      <p>
       We are passionate about making every drive more comfortable, organized, and safe.
Our store offers practical car accessories designed for daily use, not just decoration.
From interior protection to smart driving gadgets, every product is selected to improve your driving experience.
       </p>
       <p>
        Every product is tested for durability, usability and real road conditions.
We only sell what we would install in our own cars.
      We are automotive enthusiasts who believe comfort and convenience should
be part of every journey. Our store focuses on practical accessories that
drivers truly need in daily life — not just decorative add-ons.
      </p>

      <Link to="/Products" class="btn btn-success">Explore Our Collection</Link>
    </div>

  </div>
</div>

<div class="container py-5">

<div class="section-title">
<h2> Our Garage</h2>
<p class="text-muted">We build comfort, safety & style for every drive</p>

<div class="row g-4 justify-content-center">

 
  <div class="col-12 col-sm-6 col-lg-4 d-flex">
    <div class="info-card text-center w-100">
      <div class="icon-box mission">🚀</div>
      <h4 class="fw-bold">Our Mission</h4>
      <p class="mb-0">
        We create practical accessories that drivers actually use every day.
        Our goal is to solve small driving problems with smart affordable solutions.
      </p>
    </div>
  </div>

  
  <div class="col-12 col-sm-6 col-lg-4 d-flex">
    <div class="info-card text-center w-100">
      <div class="icon-box vision">🌍</div>
      <h4 class="fw-bold">Our Vision</h4>
      <p class="mb-0">
        To turn every vehicle into a comfortable personal space by combining
        technology, design and reliability into simple automotive upgrades.
      </p>
    </div>
  </div> 
</div>
</div>
</div>

<div class="container py-5">
<h2 class="text-center fw-bold mb-5">Why Drivers Choose Us</h2>

<div class="row g-4">

<div class="col-md-4">
<div class="highlight text-center">
<h5>Quality Tested</h5>
<p>Every accessory checked for durability and real usage.</p>
</div>
</div>

<div class="col-md-4">
<div class="highlight text-center">
<h5>Fair Pricing</h5>
<p>No unnecessary markups — only honest value.</p>
</div>
</div>

<div class="col-md-4">
<div class="highlight text-center">
<h5>Easy Install</h5>
<p>Products designed for simple DIY installation.</p>
</div>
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

export default About;