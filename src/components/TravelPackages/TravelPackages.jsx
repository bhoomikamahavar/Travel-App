import React from 'react'
import style from './TravelPackages.module.css'
const bannerImage = "https://images.unsplash.com/photo-1724420044304-1e5de4cb9f89?q=80&w=1548&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const TravelPackages = () => {
  return (
    <>
      <section className="pageHeaderBanner" style={{backgroundImage: `url('${bannerImage}')`}}>
        <div className="container py-5">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-12 mb-5">
            <div className="pageHeaderBannerContent">
              <h1 className="pageHeaderBannerTitle">Travel Packages</h1>
              <p className="pageHeaderBannerSubtitle">Choose your perfect trip</p>              
            </div>
          </div>
        </div>
          <div className="row">
            <div className={style.travelPackageFormContent}>
              <form action="#" className={`${style.travelPackagesform} row`}>
                <div className="col-lg-3 col-md-6 col-12">
                  <div className="input-group">
                    {/* Enter Location */}
                    <select className="form-select" id="selectLocation">
                      <option value="">Select Location</option>
                      <option value="delhi">Delhi</option>
                      <option value="mumbai">Mumbai</option>
                      <option value="jaipur">Jaipur</option>
                      <option value="goa">Goa</option>
                    </select>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 col-12">
                  <div className="input-group">
                    {/* Package Type */}
                    <select className="form-select" id="selectPackage">
                      <option value="">Select Package</option>
                      <option value="couple">Couple Trip</option>
                      <option value="family">Family Trip</option>
                      <option value="adventure">Adventure</option>
                      <option value="honeymoon">Honeymoon</option>
                    </select>
                  </div>
                </div>
                <div className="col-lg-2 col-md-6 col-12">
                  <div className="input-group">
                    {/* Duration */}
                    <select className="form-select" id="selectDuration">
                      <option value="">Select Duration</option>
                      <option value="1-3">1–3 Days</option>
                      <option value="4-7">4–7 Days</option>
                      <option value="8-14">8–14 Days</option>
                      <option value="15plus">15+ Days</option>
                    </select>
                  </div>
                </div>
                <div className="col-lg-2 col-md-6 col-12">
                  <div className="input-group">
                    {/* Budget */}
                    <select className="form-select" id="selectBudget">
                      <option value="">Select Budget</option>
                      <option value="5000">₹5,000 – ₹10,000</option>
                      <option value="10000">₹10,000 – ₹20,000</option>
                      <option value="20000">₹20,000 – ₹40,000</option>
                      <option value="40000">₹40,000+</option>
                    </select>
                  </div>
                </div>
                <div className="col-lg-2 col-md-12 col-12">
                  <button type="submit" className='btn btn-primary w-100'>Search</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
      {/* 
       */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center mb-4">
              <h2 className="sectionTitle">Popular Packages</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-4 col-12 mb-4">
              <div className={style.packageBox}>
                <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" alt="Goa Beach Getaway" className="img-fluid mb-4 rounded" />
                <h4 className={style.packageTitle}>Goa Beach Getaway</h4>
                <p className={style.packageDuration}>4 Days / 3 Nights</p>
                <p className={style.packagePrice}>₹12,999 per person</p>
                <a href="#" className="btn btn-primary">View Details</a>
              </div>
            </div>
            <div className="col-lg-4 col-md-4 col-12 mb-4">
              <div className={style.packageBox}>
                <img src="https://plus.unsplash.com/premium_photo-1697729729075-3e56242aef49?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Kashmir Paradise Tour" className="img-fluid mb-4 rounded" />
                <h4 className={style.packageTitle}>Kashmir Paradise Tour</h4>
                <p className={style.packageDuration}>5 Days / 4 Nights</p>
                <p className={style.packagePrice}>₹18,499 per person</p>
                <a href="#" className="btn btn-primary">View Details</a>
              </div>
            </div>
            <div className="col-lg-4 col-md-4 col-12 mb-4">
              <div className={style.packageBox}>
                <img src="https://images.unsplash.com/photo-1597074866202-b71868f8ec6d?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Jaipur Royal Heritage Trip" className="img-fluid mb-4 rounded" />
                <h4 className={style.packageTitle}>Jaipur Royal Heritage Trip</h4>
                <p className={style.packageDuration}>3 Days / 2 Nights</p>
                <p className={style.packagePrice}>₹9,999 per person</p>
                <a href="#" className="btn btn-primary">View Details</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* All Travel Packages */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center mb-4">
              <h2 className="sectionTitle">All Travel Packages</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-3 col-md-4 col-12 mb-4">
              <div className={style.travelPackageBox}>
                <img className={style.travelPackageBoxImg} src="https://images.unsplash.com/photo-1625418774173-df1e92921cda?q=80&w=1580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Manali Adventure Trip" />
                <div className={style.travelPackageBoxContent}>
                  <h3 className={style.travelPackageBoxTitle}>Manali Adventure Trip</h3>
                  <p className={style.travelPackageBoxDuration}>₹11,499</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-12 mb-4">
              <div className={style.travelPackageBox}>
                <img className={style.travelPackageBoxImg} src="https://images.unsplash.com/photo-1733743366596-675bb4433bfe?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Kerala Backwaters Escape" />
                <div className={style.travelPackageBoxContent}>
                  <h3 className={style.travelPackageBoxTitle}>Kerala Backwaters Escape</h3>
                  <p className={style.travelPackageBoxDuration}>₹19,999</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-12 mb-4">
              <div className={style.travelPackageBox}>
                <img className={style.travelPackageBoxImg} src="https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Golden Triangle Tour (Delhi–Agra–Jaipur)" />
                <div className={style.travelPackageBoxContent}>
                  <h3 className={style.travelPackageBoxTitle}>Golden Triangle Tour (Delhi–Agra–Jaipur)</h3>
                  <p className={style.travelPackageBoxDuration}>₹22,500</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-12 mb-4">
              <div className={style.travelPackageBox}>
                <img className={style.travelPackageBoxImg} src="https://plus.unsplash.com/premium_photo-1734629912488-4f758e37a000?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Andaman Island Beach Holiday" />
                <div className={style.travelPackageBoxContent}>
                  <h3 className={style.travelPackageBoxTitle}>Andaman Island Beach Holiday</h3>
                  <p className={style.travelPackageBoxDuration}>₹27,999</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-12 mb-4">
              <div className={style.travelPackageBox}>
                <img className={style.travelPackageBoxImg} src="https://images.unsplash.com/photo-1718383537411-6f9e727ae0bb?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Rishikesh Yoga & Adventure" />
                <div className={style.travelPackageBoxContent}>
                  <h3 className={style.travelPackageBoxTitle}>Rishikesh Yoga & Adventure</h3>
                  <p className={style.travelPackageBoxDuration}>₹8,499</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-12 mb-4">
              <div className={style.travelPackageBox}>
                <img className={style.travelPackageBoxImg} src="https://images.unsplash.com/photo-1574701427742-acc058398496?q=80&w=1748&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Ladakh Himalayan Expedition" />
                <div className={style.travelPackageBoxContent}>
                  <h3 className={style.travelPackageBoxTitle}>Ladakh Himalayan Expedition</h3>
                  <p className={style.travelPackageBoxDuration}>₹34,999</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-12 mb-4">
              <div className={style.travelPackageBox}>
                <img className={style.travelPackageBoxImg} src="https://images.unsplash.com/photo-1571079247478-5a3568a6b339?q=80&w=1548&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Darjeeling Tea Garden Tour" />
                <div className={style.travelPackageBoxContent}>
                  <h3 className={style.travelPackageBoxTitle}>Darjeeling Tea Garden Tour</h3>
                  <p className={style.travelPackageBoxDuration}>₹13,999</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-12 mb-4">
              <div className={style.travelPackageBox}>
                <img className={style.travelPackageBoxImg} src="https://images.unsplash.com/photo-1704954228719-186c0095045f?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Udaipur Romantic Lake Trip" />
                <div className={style.travelPackageBoxContent}>
                  <h3 className={style.travelPackageBoxTitle}>Udaipur Romantic Lake Trip</h3>
                  <p className={style.travelPackageBoxDuration}>₹9,999</p>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className='col-md-12 col-12'>
              <nav>
                <div className={style.Pagination}>
                  <a className={style.pageLink} href="#">&laquo;</a>
                  <a className={`${style.pageLink} ${style.activePage}`} href="#">1</a>
                  <a className={style.pageLink} href="#">2</a>
                  <a className={style.pageLink} href="#">3</a>
                  <a className={style.pageLink} href="#">&raquo;</a>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default TravelPackages