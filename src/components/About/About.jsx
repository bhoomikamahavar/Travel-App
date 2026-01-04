import React from 'react'
import styleAbout from './About.module.css'
const bannerImage = "https://plus.unsplash.com/premium_photo-1661933707147-3b1840e63102?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

const About = () => {
  return (
    <>
      {/* Destinations Page Banner */}
      <section className="pageHeaderBanner" style={{ backgroundImage: `url(${bannerImage})` }}>
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-12">
              <div className="pageHeaderBannerContent">
                <h1 className="pageHeaderBannerTitle">About Us</h1>
                <p className="pageHeaderBannerSubtitle">Discover who we are & why we travel</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Our Story */}
      <section className={styleAbout.ourStorySection}>
        <div className="container">
          <div className="row justify-content-center align-items-center">
            <div className="col-lg-6 col-md-12 col-12 mb-4">
              <div className={styleAbout.ourStoryImage}>
                <img src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="founder image" className='img-fluid w-100 rounded' />
              </div>
            </div>
            <div className="col-lg-6 col-md-12 col-12">
              <h4 className='fw-bold mb-4'>Meet Our Founder — Karan Malhotra</h4>
              <p>With a deep passion for exploring new places and creating unforgettable experiences, Karan founded our travel agency to help people discover the beauty of India and beyond. Over the years, he has personally explored dozens of destinations, hand-crafted unique travel packages, and built a trusted team dedicated to offering hassle-free, memorable journeys.</p>
              <p>From scenic hill stations to cultural heritage tours, Karan believes every traveler deserves a trip that feels personal, comfortable, and inspiring. His mission is simple — to turn your travel dreams into beautiful realities.</p>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="container">
          <div className="row py-5">
            <div className="col-md-12 text-center mb-4">
              <h2 className="sectionTitle">Our Journey Started With A Passion For Travel</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-4 col-md-12 col-12 mb-5">
              <div className={`${styleAbout.CompanyHistory} `}>
                <div className={`${styleAbout.iconWrapper}`}>
                  <i className="bi bi-building"></i>
                </div>
                <h5 className='mt-5'>Started in 2018 as a small travel passion project, we gradually grew by helping travelers. We built a reputation for reliable, budget-friendly travel planning.</h5>
              </div>
            </div>
            <div className="col-lg-4 col-md-4 col-md-12 col-12 mb-5">
              <div className={`${styleAbout.CompanyHistory} `}>
                <div className={`${styleAbout.iconWrapper}`}>
                  <i className="bi bi-bullseye"></i>
                </div>
                <h5 className='mt-5'>To provide seamless, enjoyable, and well-planned travel experiences that inspire people to explore new places with confidence and comfort.</h5>
              </div>
            </div>
            <div className="col-lg-4 col-md-4 col-md-12 col-12 mb-5">
              <div className={`${styleAbout.CompanyHistory} `}>
                <div className={`${styleAbout.iconWrapper}`}>
                  <i className="bi bi-globe"></i>
                </div>
                <h5 className='mt-5'>To make travel simple, accessible, and memorable for everyone—by offering curated packages, honest guidance, and exceptional customer support.</h5>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Our Mission */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center mb-4">
              <h2 className="sectionTitle">Our Mission</h2>
              <p>Our mission is to make travel effortless and enjoyable by offering well-planned, reliable, and memorable journeys. </p>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6 col-12 mb-4">
              <div className={styleAbout.ourMissionBox}>
                <i className="bi bi-info-circle-fill"></i>
                <h3 className={styleAbout.ourMissionTitle}>Safe Travel</h3>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12 mb-4">
              <div className={styleAbout.ourMissionBox}>
                <i className="bi bi-currency-dollar"></i>
                <h3 className={styleAbout.ourMissionTitle}>Best Pricing</h3>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12 mb-4">
              <div className={styleAbout.ourMissionBox}>
                <i className="bi bi-shield-check"></i>
                <h3 className={styleAbout.ourMissionTitle}>Expert Guides</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Customer Trust */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center mb-4">
              <h2 className="sectionTitle">Trusted By Travellers</h2>
              <p>Our mission is to make travel effortless and enjoyable by offering well-planned, reliable, and memorable journeys. </p>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6 col-12 mb-4">
              <div className={styleAbout.TrustedTravellersBox}>
                <p>The trip was planned perfectly! Every detail was handled so smoothly. I felt safe, comfortable, and truly enjoyed every moment. Highly recommended!</p>
                <div>
                  <h5 className={styleAbout.TrustedTravellersName}>Priya Sharma</h5>
                  <ul className='list-unstyled d-flex gap-1'>
                    <li><i className="bi bi-star-fill"></i></li>
                    <li><i className="bi bi-star-fill"></i></li>
                    <li><i className="bi bi-star-fill"></i></li>
                    <li><i className="bi bi-star-fill"></i></li>
                    <li><i className="bi bi-star"></i></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12 mb-4">
              <div className={styleAbout.TrustedTravellersBox}>
                <p>Amazing experience! The team arranged everything from hotels to local tours with great care. It was one of the best vacations I've had.</p>
                <div>
                  <h5 className={styleAbout.TrustedTravellersName}>Rohan Mehta</h5>
                  <ul className='list-unstyled d-flex gap-1'>
                    <li><i className="bi bi-star-fill"></i></li>
                    <li><i className="bi bi-star-fill"></i></li>
                    <li><i className="bi bi-star-fill"></i></li>
                    <li><i className="bi bi-star"></i></li>
                    <li><i className="bi bi-star"></i></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12 mb-4">
              <div className={styleAbout.TrustedTravellersBox}>
                <p>Professional, friendly, and very responsive. They made our family trip stress-free and unforgettable. Would love to book again!</p>
                <div>
                  <h5 className={styleAbout.TrustedTravellersName}>Aditi Verma</h5>
                  <ul className='list-unstyled d-flex gap-1'>
                    <li><i className="bi bi-star-fill"></i></li>
                    <li><i className="bi bi-star-fill"></i></li>
                    <li><i className="bi bi-star-fill"></i></li>
                    <li><i className="bi bi-star-fill"></i></li>
                    <li><i className="bi bi-star-fill"></i></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
export default About