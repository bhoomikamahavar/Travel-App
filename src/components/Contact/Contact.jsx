import React from 'react'
import styleContact from './Contact.module.css'
const bannerImage = "https://images.unsplash.com/photo-1673515336319-20a3ea59c228?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

const Contact = () => {
  return (
    <>
      {/* Destinations Page Banner */}
      <section className="pageHeaderBanner" style={{ backgroundImage: `url('${bannerImage}')` }}>
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-12">
              <div className="pageHeaderBannerContent">
                <h1 className="pageHeaderBannerTitle">Contact Us</h1>
                <p className="pageHeaderBannerSubtitle">We're here to help you plan your trip</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* contact info section */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center mb-4">
              <h2 className="sectionTitle">Contact info</h2>
            </div>
          </div>
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-12 col-12 mb-4">
              <div className="contact-info">
                <div className='mb-3'><i class="bi bi-geo-alt-fill text-primary me-2"></i> 201 Skyline Plaza, Park Street, New York, USA</div>
                <div className='mb-3'><i class="bi bi-telephone-fill text-primary me-2"></i> (+123) 456  789</div>
                <div className='mb-3'><i class="bi bi-envelope-fill text-primary me-2"></i> travelapp@demo.com</div>
                <div className='mb-3'><i class="bi bi-clock-fill text-primary me-2"></i> 10:00 am - 7:00 pm</div>
              </div>
            </div>
            <div className="col-lg-6 col-md-12 col-12 mb-4">
              <form action="#" className="p-4 bg-light rounded">
                <h4 className="mb-4 fw-semibold text-center">Contact Us</h4>
                <input type="text" className="form-control mb-2 rounded" placeholder="Name" />
                <input type="email" className="form-control mb-2 rounded" placeholder="Email" />
                <input type="number" className="form-control mb-2 rounded" placeholder="Phone" />
                <textarea placeholder="Message" rows="3" className="form-control mb-5 rounded"></textarea>
                <button type="submit" className="btn btn-primary m-auto d-block py-2 px-5 rounded-pill">Submit</button>
              </form>
            </div>
          </div>
        </div>
      </section>
      {/* book now section */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center mb-4">
              <h2 className="sectionTitle">Plan Your Trip</h2>
            </div>
          </div>
          <div className="row align-items-center">
            <div className={`${styleContact.formWidth} mb-4`}>
              <form action="#" className="p-4 bg-light rounded">
                <h4 className="mb-4 fw-semibold text-center">Contact Us</h4>
                <select className="form-select mb-3" id="selectTripType">
                  <option value="">Select Trip Type</option>
                  <option value="Adventure Trip">Adventure Trip</option>
                  <option value="Family Trip">Family Trip</option>
                  <option value="Business Trip">Business Trip</option>
                  <option value="Solo Travel">Solo Travel</option>
                </select>
                <select className="form-select mb-3" id="selectDestination">
                  <option value="">Select Destination</option>
                  <option value="Goa">Goa</option>
                  <option value="Manali">Manali</option>
                  <option value="Kerala">Kerala</option>
                  <option value="Shimla">Shimla</option>
                </select>
                <input type="date" className="form-control mb-3 date-input" id="SelectDate" />
                <input type="number" className="form-control mb-3" name="travellers" min="1" max="20" placeholder="Number of Travellers"/>
                <select name="budget" className="form-select mb-3">
                  <option value="">Select Budget</option>
                  <option>Under ₹10,000</option>
                  <option>₹10,000 - ₹25,000</option>
                  <option>₹25,000 - ₹50,000</option>
                  <option>₹50,000 - ₹1,00,000</option>
                  <option>Above ₹1,00,000</option>
                </select>
                <button type="submit" className="btn btn-primary m-auto d-block py-2 px-5 rounded-pill">Book Now</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact