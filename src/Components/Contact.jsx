import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image13 from "../assets/images/img1.jpg";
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
      <h2 className="mt-2">Contact</h2>
      <p className="fw-bold">Have questions about car accessories or installation? Our experts are ready to help you choose the right upgrade for your vehicle.</p>
<div className=" mt-3 mb-3 ">
      <img src={image13} className="d-block w-100" alt="watch"/>
    </div>


   <div className="container py-5">
  <div className="row g-4 align-items-stretch">

    {/* LEFT : CONTACT FORM */}
    <div className="col-12 col-md-6">
      <div className="card border-0 shadow-sm p-4 h-100">

        <h4 className="fw-bold mb-3">Contact AutoCare Accessories</h4>
        <p className="text-muted small">
          Need help choosing the right car accessory?  
          Our team will guide you with installation, compatibility & best deals.
        </p>

        <form>

          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-control" placeholder="Enter your name" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Phone Number</label>
            <input type="tel" className="form-control" placeholder="Enter mobile number" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Car Model</label>
            <input type="text" className="form-control" placeholder="Example: Swift / i20 / Creta" />
          </div>

          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea className="form-control" rows="4" placeholder="Ask about product or installation..." required></textarea>
          </div>

          <button type="submit" className="btn btn-dark w-100 rounded-pill">
            Request Callback
          </button>

        </form>

        {/* WhatsApp */}
        <a
          href="https://wa.me/9952646012"
          target="_blank"
          className="btn btn-success w-100 mt-3 rounded-pill"
        >
          Chat on WhatsApp
        </a>

      </div>
    </div>


    {/* RIGHT : GOOGLE MAP */}
    <div className="col-12 col-md-6">
      <div className="card border-0 shadow-sm h-100">
        <div className="ratio ratio-4x3 rounded">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.020567392582!2d-122.41941538468158!3d37.77492967975945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808c2c99e1ff%3A0x9c47f5f59c3b3e36!2sAuto%20Accessories%20Shop!5e0!3m2!1sen!2sus!4v1700000000000"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Shop Location"
          ></iframe>
        </div>

        <div className="p-3 text-center">
          <h6 className="fw-bold mb-1">Visit Our Store</h6>
          <small className="text-muted">
            Installation & Pickup available at our showroom
          </small>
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

export default Contact;