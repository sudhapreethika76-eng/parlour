import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';


import image1 from '../assets/images/caimg3.jpg';

import image2 from '../assets/images/pimg1.jpg';
import image3 from '../assets/images/pimg2.avif';
import image4 from '../assets/images/pimg3.avif';
import image5 from '../assets/images/pimg4.avif';





function Home()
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






    <section className="hero-section">
        <div className="container mt-3">
          <div className="row align-items-center">
            
            
            <div className="col-md-6 text-md-start text-center">
              <h6 className="hero-title">Where Beauty Feels Effortless</h6>
              
                <h5 className="hero-head">Personalized beauty treatments designed just for you.</h5>

      <br></br>
             
              
      </div>

            
        

     <div className="col-md-6 text-center">
              <img
            src={image1}
            alt="coffee"
            className="img-fluid rounded mb-4 w-100"/>

        <Link to="/Products" className="btn btn-light px-5">
              Select Service
            </Link>
            </div>

          </div>
        </div>
      </section>






<section class="experience">
  <div class="exp-container">

    
    <div class="exp-content">
      <h2>20+ Years<br></br>of Experience</h2>
      <p>
        Passion, knowledge and the art of beauty care.
        Our salon is dedicated to delivering premium services
        that enhance your natural glow.
      </p>
      <Link to="/Contact" className="btn btn-info px-5">
              BOOK GLAM
            </Link>
    </div>

  
    <div class="exp-images">
      <img src={image2} alt="Beauty Service"/>
      <img src={image3}alt="Facial Care"/>
      <img src={image4} alt="Makeup"/>
      <img src={image5}alt="Bridal Look"/>
    </div>

  </div>

</section>








    
   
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

export default Home;








    


     