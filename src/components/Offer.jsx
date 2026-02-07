import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import image1 from '../assets/images/oimg1.avif';
import image2 from '../assets/images/oimg2.jpg';
import image3 from '../assets/images/oimg3.avif';



function Offer()
 {
  return (
    <>
         <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'purple'}}

>
  <div className="container-fluid">
  
    <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "10px" }}
      />
    GLOWUP
    </Link>

  

  

    <button
      className="navbar-toggler bg-white mx-1"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

  
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-1">
          <Link to="/" className="nav-link text-white d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-1">
          <Link to="/products" className="nav-link text-white d-flex align-items-center">Services</Link>
        </li>
        
       <li className="nav-item mx-1">
                 <Link to="/about" className="nav-link text-white d-flex align-items-center">About us</Link>
               </li>
        

<li className="nav-item mx-1">
                 <Link to="/offer" className="nav-link text-white d-flex align-items-center">Offer</Link>
               </li>


<li className="nav-item mx-1">
                 <Link to="/contact" className="nav-link text-white d-flex align-items-center">Contact us</Link>
               </li>
      </ul>
    </div>
  </div>
</nav>







  


<section class="offers">
  <h2>Special Offers</h2>
  <p class="offer-text">Limited time beauty deals just for you</p>

  <div class="offer-grid">

    <div class="offer-card">
      <h3>Waxing Combo</h3>
      <p>Full Arms + Underarms</p>
      <span class="price">₹699</span>
      <button>Grab Offer</button>
    </div>

    <div class="offer-card highlight">
      <span class="tag">Most Popular</span>
      <h3>Glow Pack</h3>
      <p>Facial + Threading</p>
      <span class="price">₹499</span>
      <button>Book Now</button>
    </div>

    <div class="offer-card">
      <h3>Hair Care</h3>
      <p>Hair Spa + Hair Cut</p>
      <span class="price">₹899</span>
      <button>Grab Offer</button>
    </div>

  </div>
</section>







        
    <section className="container my-5">

  <h5 className="text-center mb-4 fw-bold">OUR SERVICES</h5>

  <div className="row g-3 justify-content-center">

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image1} className="img-fluid rounded" alt="Instagram 1"/>
    </div>

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image2} className="img-fluid rounded" alt="Instagram 2"/>
    </div>

    <div className="col-6 col-sm-4 col-md-3">
      <img src={image3} className="img-fluid rounded" alt="Instagram 3"/>
    </div>


  </div>
  </section>


       

  <div>
    <h3>Glow Combo</h3>
    <p>Facial Cleanup + Eyebrow Threading + Upper Lip</p>
    <p>Duration: 45 Minutes</p>
    <p>Price: ₹499</p>
  </div>

  <hr></hr>

  <div>
    <h3>Smooth Skin Package</h3>
    <p>Full Arms Waxing + Half Legs Waxing + Underarms</p>
    <p>Duration: 1 Hour</p>
    <p>Price: ₹999</p>
  </div>

  <hr></hr>

  <div>
    <h3>Hair Care Offer</h3>
    <p>Hair Spa + Hair Cut</p>
    <p>Duration: 1 Hour</p>
    <p>Price: ₹899</p>
  </div>

  <hr></hr>

  <div>
    <h3>Quick Fresh Look</h3>
    <p>Facial Cleanup + Threading</p>
    <p>Duration: 30 Minutes</p>
    <p>Price: ₹399</p>
  </div>



            
        
<footer className="footer">
    <div className="footer-container">

        <div className="footer-col">
            <h4>About Glowup</h4>
            <p>“We offer professional beauty services with care, hygiene, and quality products.”
            </p>
        </div>

        <div className="footer-col">
            <h3>Our Services</h3>
      <ul>
        <li>Hair Care</li>
        <li>Skin Care</li>
        <li>Threading & Waxing</li>
        <li>Makeup</li>
        <li>Bridal Packages</li>
      </ul>
                </div>


                <div className="footer-col">
            <h4>Working hours</h4>
            <ul>
                <li><a href="#">Monday to Friday</a></li>
                <li><a href="#">10:00AM-8.00PM</a></li>
        
                
            </ul>
                </div>


 


<div className="footer-col">
            <h4>Contact info</h4>
            
         <p>📍:Chennai, Tamil Nadu</p>
           <p>📞:+91 9345278900</p>
      <p>📧:info@beautysalon.com</p>
        </div>


    </div>
</footer> 
              
    
  
      
  

</>
    );
}

export default Offer;








    


     