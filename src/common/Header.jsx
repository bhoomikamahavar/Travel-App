import React from 'react'
import styleHeader from './Header.module.css'

const Header = () => {
  return (
    <>
      {/* navbar */}
      <nav className="navbar navbar-expand-lg bg-light">
        <div className="container">
          <a className="navbar-brand" href="/"><h1>Travel App</h1></a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className={`nav-link active ${styleHeader.navLink}`} aria-current="page" href="/">Home</a>
              </li>
              <li className="nav-item">
                <a className={`nav-link ${styleHeader.navLink}`} href="/destinations">Destinations</a>
              </li>
              <li className="nav-item">
                <a className={`nav-link ${styleHeader.navLink}`} href="/travel-packages">Travel Packages</a>
              </li>
              <li className="nav-item">
                <a className={`nav-link ${styleHeader.navLink}`} href="/about">About</a>
              </li>
              <li className="nav-item">
                <a className={`nav-link ${styleHeader.navLink}`} href="/gallery">Gallery</a>
              </li>
              <li className="nav-item">
                <a className={`nav-link ${styleHeader.navLink}`} href="/contact">Contact</a>
              </li>              
            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Header