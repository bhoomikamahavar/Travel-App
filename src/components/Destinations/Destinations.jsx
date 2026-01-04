import React from 'react'
import styleDestinations from './Destinations.module.css'
const bannerImage = "https://images.unsplash.com/photo-1724420044304-1e5de4cb9f89?q=80&w=1548&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const Destinations = () => {
  return (
    <>
    {/* Destinations Page Banner */}
    <section className="pageHeaderBanner" style={{ backgroundImage: `url('${bannerImage}')` }}>
      <div className="container py-5">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-12">
            <div className="pageHeaderBannerContent">
              <h1 className="pageHeaderBannerTitle">Explore Destinations</h1>
              <p className="pageHeaderBannerSubtitle">Discover who we are & why we travel</p>              
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* Destinations Grid */}
    <section>
      <div className="container py-5">
        <div className="row">
          <div className="col-lg-3 col-md-4 col-12 mb-4">
            <div className={styleDestinations.destinationGrid}>
              <img src="https://images.unsplash.com/photo-1548013146-72479768bada" alt="Taj Mahal – Agra" className={`img-fluid mb-3 ${styleDestinations.DestinationsImage}`} />
              <h3 className={styleDestinations.destinationGridTitle}>Taj Mahal – Agra</h3>
            </div>
          </div>
          <div className="col-lg-3 col-md-4 col-12 mb-4">
            <div className={styleDestinations.destinationGrid}>
              <img src="https://images.unsplash.com/photo-1640706918534-49bac3b29869?q=80&w=1654&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Jaipur – Rajasthan" className={`img-fluid mb-3 ${styleDestinations.DestinationsImage}`} />
              <h3 className={styleDestinations.destinationGridTitle}>Jaipur – Rajasthan</h3>
            </div>
          </div>
          <div className="col-lg-3 col-md-4 col-12 mb-4">
            <div className={styleDestinations.destinationGrid}>
              <img src="https://images.unsplash.com/photo-1665413793441-13aedeb062d3?q=80&w=716&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Varanasi – Ganga Ghats" className={`img-fluid mb-3 ${styleDestinations.DestinationsImage}`} />
              <h3 className={styleDestinations.destinationGridTitle}>Varanasi – Ganga Ghats</h3>
            </div>
          </div>
          <div className="col-lg-3 col-md-4 col-12 mb-4">
            <div className={styleDestinations.destinationGrid}>
              <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" alt="Goa – Beaches" className={`img-fluid mb-3 ${styleDestinations.DestinationsImage}`} />
              <h3 className={styleDestinations.destinationGridTitle}>Goa – Beaches</h3>
            </div>
          </div>
          <div className="col-lg-3 col-md-4 col-12 mb-4">
            <div className={styleDestinations.destinationGrid}>
              <img src="https://images.unsplash.com/photo-1506765515384-028b60a970df" alt="Kerala – Backwaters (Alleppey)" className={`img-fluid mb-3 ${styleDestinations.DestinationsImage}`} />
              <h3 className={styleDestinations.destinationGridTitle}>Kerala – Backwaters (Alleppey)</h3>
            </div>
          </div>
          <div className="col-lg-3 col-md-4 col-12 mb-4">
            <div className={styleDestinations.destinationGrid}>
              <img src="https://images.unsplash.com/photo-1672313961515-7635e35ffc8e?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Mumbai – Marine Drive" className={`img-fluid mb-3 ${styleDestinations.DestinationsImage}`} />
              <h3 className={styleDestinations.destinationGridTitle}>Mumbai – Marine Drive</h3>
            </div>
          </div>
          <div className="col-lg-3 col-md-4 col-12 mb-4">
            <div className={styleDestinations.destinationGrid}>
              <img src="https://images.unsplash.com/photo-1688781298681-ae1f2d470b31?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Delhi – India Gate" className={`img-fluid mb-3 ${styleDestinations.DestinationsImage}`} />
              <h3 className={styleDestinations.destinationGridTitle}>Delhi – India Gate</h3>
            </div>
          </div>
          <div className="col-lg-3 col-md-4 col-12 mb-4">
            <div className={styleDestinations.destinationGrid}>
              <img src="https://images.unsplash.com/photo-1595815771614-ade9d652a65d?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Kashmir – Dal Lake" className={`img-fluid mb-3 ${styleDestinations.DestinationsImage}`} />
              <h3 className={styleDestinations.destinationGridTitle}>Kashmir – Dal Lake</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className='text-center py-5'>
      <img src="https://media.istockphoto.com/id/1721084466/video/world-map-animation-in-4k-video-red-map-pins-on-white-and-blue-world-map.jpg?s=640x640&k=20&c=vr2xWDwpz576Lv-smW32DteLrOURCLUqyGqS2DQnMwM=" alt="world map" className="img-fluid" />
    </section>
    </>
  )
}

export default Destinations
