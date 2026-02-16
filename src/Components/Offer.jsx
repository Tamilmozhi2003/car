import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image12 from "../assets/images/offer.jpg";
function offer() {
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
<h2 class="text-center fw-bold mt-2 mb-2">🔥 Special Car Accessories Offers</h2>
    <p class="text-muted">We provide a wide range of automotive accessories including interior comfort items, safety gadgets, and maintenance helpers.</p>

 <div className=" mt-3 mb-3 ">
      <img src={image12} className="d-block w-100" alt="watch"/>
    </div>
<div class="container text-center mb-5 my-5">
  
    
<div class="container py-5">

  

  <div class="row g-4">

    
    <div class="col-md-4">
      <div class="card shadow border-0 h-100 text-center p-4">

        <span class="badge bg-danger mb-3">40% OFF</span>

        <h5 class="fw-bold">Premium Car Perfume</h5>
        <p class="text-muted small">
          Long-lasting fragrance keeps your car fresh and pleasant every day.
        </p>

        <ul class="list-unstyled small mb-3">
          <li>✔ Alcohol-free formula</li>
          <li>✔ 45 days fragrance</li>
          <li>✔ Leak proof design</li>
        </ul>

        <div class="mb-2">
         
          <span class="fs-4 fw-bold text-success ms-2">₹299</span>
        </div>

       

        <button class="btn btn-primary w-100 mt-2">Grab Deal</button>

      </div>
    </div>


    
    <div class="col-md-4">
      <div class="card shadow border-0 h-100 text-center p-4">

        <span class="badge bg-warning text-dark mb-3">Best Seller</span>

        <h5 class="fw-bold">LED Headlight Combo</h5>
        <p class="text-muted small">
          Bright white beam improves night driving visibility and safety.
        </p>

        <ul class="list-unstyled small mb-3">
          <li>✔ Waterproof body</li>
          <li>✔ 3x brighter than halogen</li>
          <li>✔ Easy plug & play</li>
        </ul>

        <div class="mb-2">
          
          <span class="fs-4 fw-bold text-success ms-2">₹1,799</span>
        </div>

        

        <button class="btn btn-dark w-100 mt-2">Buy Now</button>

      </div>
    </div>


    
    <div class="col-md-4">
      <div class="card shadow border-0 h-100 text-center p-4">

        <span class="badge bg-success mb-3">Limited Deal</span>

        <h5 class="fw-bold">HD Reverse Camera</h5>
        <p class="text-muted small">
          Wide-angle parking camera for safe and easy reversing.
        </p>

        <ul class="list-unstyled small mb-3">
          <li>✔ 170° wide view</li>
          <li>✔ Night vision support</li>
          <li>✔ Water & dust proof</li>
        </ul>

        <div class="mb-2">
         
          <span class="fs-4 fw-bold text-success ms-2">₹1,899</span>
        </div>

        

        <button class="btn btn-success w-100 mt-2">Order Today</button>

      </div>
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

export default offer;