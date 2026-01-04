import React from 'react'
import styleFooter from './Footer.module.css'

const Footer = () => {
  return (
    <>
    <footer className="bg-light py-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-3 col-md-6 mb-4">
            <a href="/"><h4 className={styleFooter.footerLogoTitle}>Travel App</h4></a>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Non explicabo saepe pariatur nobis ratione a suscipit placeat reiciendis, inventore nesciunt.</p>
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className={styleFooter.footerTitle}>Menu</h5>
            <ul className="list-unstyle">
              <li className={styleFooter.footerMenu}><a href="/">Home</a></li>
              <li className={styleFooter.footerMenu}><a href="/destinations">Destinations</a></li>
              <li className={styleFooter.footerMenu}><a href="/travel-packages">Travel Packages</a></li>
              <li className={styleFooter.footerMenu}><a href="/about">About</a></li>
              <li className={styleFooter.footerMenu}><a href="/gallery">Gallery</a></li>
              <li className={styleFooter.footerMenu}><a href="/contact">Contact</a></li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className={styleFooter.footerTitle}>Social Links</h5>
            <ul className="list-unstyle">
              <li className={styleFooter.socialMenu}><a href="#"><i className="bi bi-facebook me-2"></i> Facebook</a></li>
              <li className={styleFooter.socialMenu}><a href="#"><i className="bi bi-twitter me-2"></i> Twitter</a></li>
              <li className={styleFooter.socialMenu}><a href="#"><i className="bi bi-instagram me-2"></i> Instagram</a></li>
              <li className={styleFooter.socialMenu}><a href="#"><i className="bi bi-youtube me-2"></i> Youtube</a></li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <div>
              <h5 className={styleFooter.footerTitle}>Contact Us</h5>
              <div className="d-flex footer-form">
                <input type="text" name="Email" className={`${styleFooter.formInput} form-control`} placeholder='Enter Email...' />
                <button className={`${styleFooter.formButton} btn btn-primary shrink-0`}>Subscribe</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
    </>
  )
}

export default Footer