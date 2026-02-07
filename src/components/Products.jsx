import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';    
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import image2 from '../assets/images/simg1.jpg';
import image3 from '../assets/images/simg2.avif';
import image4 from '../assets/images/simg3.jpg';
import image5 from '../assets/images/simg4.avif';
import image6 from '../assets/images/simg5.jpg';
import image7 from '../assets/images/simg6.jpg';
import image8 from '../assets/images/simg7.avif';
import image9 from '../assets/images/simg8.jpg';









function Products()
 {
  return (
    <>
         <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'purple' }}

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




    
<section className="mt-4">
  <h4> GLOW WITH OUR SERVICES</h4>
  

  <div className="category-grid">

    <div className="card">
      <img src={image2} className="img-fluid rounded circle" alt="beauty"/>
      
      <p>HAIR CARE</p>
      <div class="mb-2">
      <Link to="/Contact" class="badge bg-warning text-dark">book now</Link>
      </div>
<h6 class="fw-bold">₹399</h6>
    </div>


    <div className="card">
      <img src={image3} className="img-fluid rounded circle" alt="beauty"/>
      
      <p>STRAINING</p>
      <div class="mb-2">
      <Link to="/Contact" class="badge bg-warning text-dark">book now</Link>
      </div>
       <h6 class="fw-bold">₹499</h6>
    </div>

    <div className="card">
      <img src={image4} className="img-fluid rounded circle" alt="beauty"/>
      
      <p>FACIAL</p>
      
   <div class="mb-2">
    <Link to="/Contact" class="badge bg-warning text-dark">book now</Link>
      </div>
         <h6 class="fw-bold">₹299</h6>
    </div>

    
    

<div className="card">
      <img src={image6} className="img-fluid rounded circle" alt="beauty"/>
      
      <p>SKINCARE</p>
      
      <div class="mb-2">
      <Link to="/Contact" class="badge bg-warning text-dark">book now</Link>
      </div>
     <h6 class="fw-bold">₹799</h6>
    </div>





<div className="card">
      <img src={image7} className="img-fluid rounded circle" alt="beauty"/>
      
      <p>MEHENDI</p>
      
      <div class="mb-2">
      <Link to="/Contact" class="badge bg-warning text-dark">book now</Link>
      </div>
     <h6 class="fw-bold">₹699</h6>
    </div>



<div className="card">
      <img src={image8} className="img-fluid rounded circle" alt="beauty"/>
      
      <p>MANICURE</p>
      

      <div class="mb-2">
      <Link to="/Contact" class="badge bg-warning text-dark">book now</Link>
    </div>
     <h6 class="fw-bold">₹199</h6>
    </div>



<div className="card">
      <img src={image9} className="img-fluid rounded circle" alt="beauty"/>
      
      <p>PEDICURE</p>
      
      <div class="mb-2">
      <Link to="/Contact" class="badge bg-warning text-dark">book now</Link>
      </div>
     <h6 class="fw-bold">₹399</h6>
    </div>

 </div>
</section>
        
        


        

<section class="services">
  <h2>Beauty Care Services</h2>
  <p class="service-sub">Professional touch for everyday elegance</p>

  <div class="service-container">

    <div class="service-card">
      <h3>Precision Threading</h3>
      <p>Neat and natural shaping for a clean, polished look.</p>
      <ul>
        <li>Eyebrow Shaping</li>
        <li>Upper Lip & Chin</li>
        <li>Complete Face Threading</li>
      </ul>
    </div>

    <div class="service-card">
      <h3>Silky Wax Care</h3>
      <p>Long-lasting smoothness with skin-friendly wax.</p>
      <ul>
        <li>Full Arms & Underarms</li>
        <li>Half & Full Legs</li>
        <li>Full Body Waxing</li>
      </ul>
    </div>

    <div class="service-card">
      <h3>Skin Refresh</h3>
      <p>Instant glow treatments to revive tired skin.</p>
      <ul>
        <li>Express Cleanup</li>
        <li>Hydrating Facial</li>
        <li>Brightening Facial</li>
      </ul>
    </div>

    <div class="service-card">
      <h3>Hair Wellness</h3>
      <p>Care and styling for healthy, beautiful hair.</p>
      <ul>
        <li>Hair Spa Therapy</li>
        <li>Hair Styling & Blow Dry</li>
        <li>Hair Smoothening</li>
      </ul>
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

export default Products;








    


     




    


     
    
          
  