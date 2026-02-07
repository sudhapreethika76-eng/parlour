import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import image1 from '../assets/images/vimg1.avif';



function About()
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







  <section class="about">
    <h2>About Us</h2>

    <p>
      Welcome to <strong>Glow Beauty Parlour</strong>, where beauty meets care.
      We believe every person deserves to feel confident, relaxed, and beautiful.
    </p>

    <p>
      Our parlour offers professional services like threading, waxing,
      facials, and skin care using quality products and hygienic methods.
    </p>

    <p>
      With trained staff and a friendly environment, we focus on comfort,
      cleanliness, and customer satisfaction.
    </p>

    <Link to="/Contact" class="badge bg-warning text-dark">Book Now</Link>
  </section>





<div class="mt-4">
  <div class="package-row">


    <div class="package-card">
      <h2>Glow Up</h2>
      <h5>Facial Cleanup</h5>
      <h5>Eyebrow Threading</h5>
      <h5>Upper Lip</h5>
      <div class="price">₹899</div>
      <Link to="/Offer" class="badge bg-warning text-dark">Choose</Link>
    </div>

  </div>
</div>
   


<section class="why-us">
  <h2>Why Choose Us</h2>

  <div class="why-list">
    <div class="why-item">✔ Experienced & Friendly Staff</div>
    <div class="why-item">✔ Clean & Hygienic Environment</div>
    <div class="why-item">✔ Quality Beauty Products</div>
    <div class="why-item">✔ Affordable Packages</div>
    <div class="why-item">✔ Customer Satisfaction First</div>
  </div>
</section>





<section class="services">
  <h2>Why Choose Us</h2>
  <p class="sub">Carefully curated treatments just for you</p>

  <div class="service-wrap">

    <div class="service-box">
      <h3>Hair Studio</h3>
      <ul>
        <li>Hair Cut & Styling</li>
        <li>Hair Spa</li>
        <li>Hair Coloring</li>
        <li>Hair Smoothening</li>
      </ul>
    </div>

    <div class="service-box">
      <h3>Skin Care</h3>
      <ul>
        <li>Facial & Cleanup</li>
        <li>De-tan</li>
        <li>Bleach</li>
        <li>Acne Treatment</li>
      </ul>
    </div>

    <div class="service-box">
      <h3>Threading & Waxing</h3>
      <ul>
        <li>Eyebrow Threading</li>
        <li>Upper Lip Threading</li>
        <li>Full Arms Waxing</li>
        <li>Underarms Waxing</li>
      </ul>
    </div>

    <div class="service-box">
      <h3>Makeup Lounge</h3>
      <ul>
        <li>Party Makeup</li>
        <li>Bridal Makeup</li>
        <li>Engagement Makeup</li>
        <li>Saree Draping</li>
      </ul>
    </div>

  </div>
</section>
























  

<h4 className="mt-3"> VISIT OUR SHOP</h4>


        <div className="mt-5">
               <img src={image1}
             alt="parlour"
             className="img-fluid rounded mb-3 w-100"/>
 
           <Link to="/Products" className="btn btn-warning px-5">
               Explore 
             </Link>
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

export default About;








    


     