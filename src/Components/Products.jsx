import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import Aos from 'aos';
import 'Aos/dist/aos.css';
import image3 from "../assets/images/p1.jpg";
import image4 from "../assets/images/p2.jpg";
import image5 from "../assets/images/p3.jpg";
import image6 from "../assets/images/p4.jpg";
import image7 from "../assets/images/p5.jpg";
import image8 from "../assets/images/p6.jpg";
import image9 from "../assets/images/p7.jpg";
import image10 from "../assets/images/p8.jpg";
function product() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);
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
      <div class="container pb-5 mt-3">
<h3 class="fw-bold text-center mb-4">Popular Car Accessories</h3>
<div class="row g-4">


<div class="col-6 col-md-3">
<div class="card product shadow-sm h-100">
<img src={image3} class="card-img-top"/>
<div class="card-body text-center">
<h6>Car Air Freshener</h6>
<p class="price">₹299</p>
<button class="btn btn-sm btn-outline-primary">Add to Cart</button>
</div>
</div>
</div>


<div class="col-6 col-md-3">
<div class="card product shadow-sm h-100">
<img src={image4} class="card-img-top"/>
<div class="card-body text-center">
<h6>LED Headlight Bulb</h6>
<p class="price">₹1,799</p>
<button class="btn btn-sm btn-outline-primary">Add to Cart</button>
</div>
</div>
</div>


<div class="col-6 col-md-3">
<div class="card product shadow-sm h-100">
<img src={image5} class="card-img-top"/>
<div class="card-body text-center">
<h6>Steering Wheel Cover</h6>
<p class="price">₹499</p>
<button class="btn btn-sm btn-outline-primary">Add to Cart</button>
</div>
</div>
</div>


<div class="col-6 col-md-3">
<div class="card product shadow-sm h-100">
<img src={image6} class="card-img-top"/>
<div class="card-body text-center">
<h6>Reverse Parking Camera</h6>
<p class="price">₹1,899</p>
<button class="btn btn-sm btn-outline-primary">Add to Cart</button>
</div>
</div>
</div>

</div>
</div>


     <section class="container my-5">

  <h3 class="text-center fw-bold mb-5">🔥 BESTSELLERS</h3>

  <div class="row g-3 justify-content-center">

   
    <div class="col-6 col-sm-4 col-md-3" data-aos="flip-left">
      <img src={image7} class="img-fluid rounded" alt="Instagram 1"/>
      <h6 class="mt-2">Alloy Wheel Rim</h6>
    </div>


    <div class="col-6 col-sm-4 col-md-3" data-aos="flip-left">
      <img src={image8} class="img-fluid rounded" alt="Instagram 2"/>
      <h6 class="mt-2">Disc Brake Caliper</h6>
    </div>

    
    <div class="col-6 col-sm-4 col-md-3" data-aos="flip-left">
      <img src={image9} class="img-fluid rounded" alt="Instagram 3"/>
      <h6 class="mt-2">Engine Oil (5L)</h6>
    </div>

    
    <div class="col-6 col-sm-4 col-md-3" data-aos="flip-left">
      <img src={image10} class="img-fluid rounded" alt="Instagram 4"/>
      <h6 class="mt-2">Car Timing Chain Kit</h6>
    </div>

  </div>
</section>

   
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

export default product;