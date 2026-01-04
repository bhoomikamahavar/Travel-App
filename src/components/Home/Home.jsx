import React from 'react'
import styleHome from './Home.module.css'
import kashmir from "./images/kashmir.jpg"
import kerala from "./images/kerala.jpg"
import spitiValley from "./images/spitiValley.jpg"

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className={styleHome.heroSection}>
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center">
              <div className={styleHome.heroContent}>
                <h1 className={styleHome.heroTitle}>Explore the World with Travel App</h1>
                <p className={`${styleHome.heroSubtitle} w-75 mx-auto mb-4`}>Discover breathtaking destinations, plan unforgettable journeys, and travel smarter with our all-in-one travel app designed to turn your dream trips into reality.</p>
                <div className={styleHome.heroBtns}>
                  <a href="/destinations" className="btn btn-primary me-2">Discover Destinations</a>
                  <a href="/travel-packages" className="btn btn-white">View Travel Packages</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Destinations */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center mb-4">
              <h2 className="sectionTitle">Popular Destinations</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6 col-12 mb-4">
              <div className={styleHome.destinationCard}>
                <img src={kashmir} alt="Destination 1" className={`${styleHome.destinationImage} img-fluid mb-4` } />
                <a href="#"><h3 className={styleHome.destinationTitle}>Kashmir</h3></a>
                <p className={styleHome.destinationDesc}>Pristine valleys, snow-clad stunning Himalayas, floating markets on the mesmerizing Dal Lake all add up to the beauty of Kashmir, which is indeed claimed as heaven on earth. There’s an intrinsically magical feel as the Vale of Kashmir bathes in the golden light of the setting sun.</p>
                <h6 className={styleHome.destinationPrice}>₹18,499 per person</h6>
                <div>
                  <a href="#" className="btn btn-primary me-2">Read more</a>
                  <a href="#" className="btn btn-secondary">Book Now</a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12 mb-4">
              <div className={styleHome.destinationCard}>
                <img src={kerala} alt="Destination 1" className={`${styleHome.destinationImage} img-fluid mb-4` } />
                <a href="#"><h3 className={styleHome.destinationTitle}>Kerala</h3></a>
                <p className={styleHome.destinationDesc}>Pristine valleys, snow-clad stunning Himalayas, floating markets on the mesmerizing Dal Lake all add up to the beauty of Kashmir, which is indeed claimed as heaven on earth. There’s an intrinsically magical feel as the Vale of Kashmir bathes in the golden light of the setting sun.</p>
                <h6 className={styleHome.destinationPrice}>₹12,999 per person</h6>
                <div>
                  <a href="#" className="btn btn-primary me-2">Read more</a>
                  <a href="#" className="btn btn-secondary">Book Now</a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12 mb-4">
              <div className={styleHome.destinationCard}>
                <img src={spitiValley} alt="Destination 1" className={`${styleHome.destinationImage} img-fluid mb-4` } />
                <a href="#"><h3 className={styleHome.destinationTitle}>Spiti Valley</h3></a>
                <p className={styleHome.destinationDesc}>Pristine valleys, snow-clad stunning Himalayas, floating markets on the mesmerizing Dal Lake all add up to the beauty of Kashmir, which is indeed claimed as heaven on earth. There’s an intrinsically magical feel as the Vale of Kashmir bathes in the golden light of the setting sun.</p>
                <h6 className={styleHome.destinationPrice}>₹9,999 per person</h6>
                <div>
                  <a href="#" className="btn btn-primary me-2">Read more</a>
                  <a href="#" className="btn btn-secondary">Book Now</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* why choose us */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center mb-4">
              <h2 className="sectionTitle">Why Choose Us</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-3 col-md-4 col-12 mb-4">
              <div className={styleHome.whyChooseBox}>
                <i className="bi bi-info-circle-fill"></i>
                <h3 className={styleHome.whyChooseTitle}>Expert Guide</h3>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-12 mb-4">
              <div className={styleHome.whyChooseBox}>
                <i className="bi bi-currency-dollar"></i>
                <h3 className={styleHome.whyChooseTitle}>Best Prices</h3>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-12 mb-4">
              <div className={styleHome.whyChooseBox}>
                <i className="bi bi-shield-check"></i>
                <h3 className={styleHome.whyChooseTitle}>Safe Travel</h3>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-12 mb-4">
              <div className={styleHome.whyChooseBox}>
                <i className="bi bi-hand-thumbs-up-fill"></i>
                <h3 className={styleHome.whyChooseTitle}>Support</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home