import React from 'react'
import styleGallery from './Gallery.module.css'
const bannerImage = "https://plus.unsplash.com/premium_photo-1661933707147-3b1840e63102?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

const Gallery = () => {
  return (
    <>
      <section className="pageHeaderBanner" style={{ backgroundImage: `url('${bannerImage}')` }}>
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-12">
              <div className="pageHeaderBannerContent">
                <h1 className="pageHeaderBannerTitle">Gallery</h1>
                <p className="pageHeaderBannerSubtitle">Travel photos, reels & your moments</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Photo Grid */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center mb-4">
              <h2 className="sectionTitle">Photo Grid</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-4 col-12 mb-4">
              <img src="https://images.unsplash.com/photo-1489396160836-2c99c977e970?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dHJhdmVsJTIwcGhvdG9ncmFwaHl8ZW58MHx8MHx8fDA%3D" alt="" className='img-fluid w-100 rounded' />
            </div>
            <div className="col-lg-4 col-md-4 col-12 mb-4">
              <img src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dHJhdmVsJTIwcGhvdG9ncmFwaHl8ZW58MHx8MHx8fDA%3D" alt="" className='img-fluid w-100 rounded' />
            </div>
            <div className="col-lg-4 col-md-4 col-12 mb-4">
              <img src="https://images.unsplash.com/photo-1489258205848-4b9651de165b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dHJhdmVsJTIwcGhvdG9ncmFwaHl8ZW58MHx8MHx8fDA%3D" alt="" className='img-fluid w-100 rounded' />
            </div>
            <div className="col-lg-4 col-md-4 col-12 mb-4">
              <img src="https://images.unsplash.com/photo-1530250418330-cb2c35da5277?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHRyYXZlbCUyMHBob3RvZ3JhcGh5fGVufDB8fDB8fHww" alt="" className='img-fluid w-100 rounded' />
            </div>
            <div className="col-lg-4 col-md-4 col-12 mb-4">
              <img src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHRyYXZlbCUyMHBob3RvZ3JhcGh5fGVufDB8fDB8fHww" alt="" className='img-fluid w-100 rounded' />
            </div>
            <div className="col-lg-4 col-md-4 col-12 mb-4">
              <img src="https://images.unsplash.com/photo-1485289284810-303162a4add7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHRyYXZlbCUyMHBob3RvZ3JhcGh5fGVufDB8fDB8fHww" alt="" className='img-fluid w-100 rounded' />
            </div>
          </div>
        </div>
      </section>
      {/* Video & Reels Section */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center mb-4">
              <h2 className="sectionTitle">Video & Reels Section</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6 col-12 mb-4">
              <iframe className="rounded w-100" width="560" height="315" src="https://www.youtube.com/embed/Nq_0uCPNJDk?si=N73p7ENa3O-aMdxY" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
            <div className="col-lg-4 col-md-6 col-12 mb-4">
              <iframe className="rounded w-100" width="560" height="315" src="https://www.youtube.com/embed/Nq_0uCPNJDk?si=N73p7ENa3O-aMdxY" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
            <div className="col-lg-4 col-md-6 col-12 mb-4">
              <iframe className="rounded w-100" width="560" height="315" src="https://www.youtube.com/embed/Nq_0uCPNJDk?si=N73p7ENa3O-aMdxY" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
          </div>
        </div>
      </section>      
    </>
  )
}

export default Gallery