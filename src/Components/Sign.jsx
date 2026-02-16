import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function Contact() {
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
      
      <div class="container min-vh-100 d-flex justify-content-center align-items-center">

  <div class="row w-100 justify-content-center">

    <div class="col-12 col-sm-8 col-md-6 col-lg-5">
      <div class="card border-0 shadow p-4 rounded-4">

        <h3 class="fw-bold text-center mb-2">AutoCare Accessories</h3>
        <p class="text-center text-muted mb-4">
          Create your account to order car accessories and track your purchases.
        </p>

        <form>

          <div class="mb-3">
            <label class="form-label">Full Name</label>
            <input type="text" class="form-control" placeholder="Enter your name"/>
          </div>

          <div class="mb-3">
            <label class="form-label">Mobile Number</label>
            <input type="tel" class="form-control" placeholder="Enter mobile number"/>
          </div>

          <div class="mb-3">
            <label class="form-label">Email Address</label>
            <input type="email" class="form-control" placeholder="Enter email"/>
          </div>

          <div class="mb-3">
            <label class="form-label">Password</label>
            <input type="password" class="form-control" placeholder="Create password"/>
          </div>

          <div class="mb-3">
            <label class="form-label">Confirm Password</label>
            <input type="password" class="form-control" placeholder="Re-enter password"/>
          </div>

          <div class="form-check mb-3">
            <input class="form-check-input" type="checkbox" id="terms"/>
            <label class="form-check-label small" for="terms">
              I agree to the Terms & Conditions
            </label>
          </div>

          <button type="submit" class="btn btn-dark w-100 mb-3">Create Account</button>

          <p class="text-center small mb-0">
            Already have an account?
            <a href="#" class="fw-bold text-decoration-none">Login</a>
          </p>

        </form>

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

export default Contact;