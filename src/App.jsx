import './App.css'
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import Header from "./common/Header"
import Footer from "./common/Footer"
import Home from "./components/Home/Home"
import About from "./components/About/About"
import Contact from "./components/Contact/Contact"
import Destinations from "./components/Destinations/Destinations"
import Gallery from "./components/Gallery/Gallery"
import TravelPackages from "./components/TravelPackages/TravelPackages"
const Layout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
function App() {

  const router =

    createBrowserRouter([
      {
        'path': '/',
        'element': <Layout />,
        children: [
          {
            'path': '/',
            'element': <Home />
          },
          {
            'path': '/destinations',
            'element': <Destinations />
          },
          {
            'path': '/travel-packages',
            'element': <TravelPackages />
          },
          {
            'path': '/about',
            'element': <About />
          },
          {
            'path': '/gallery',
            'element': <Gallery />
          },
          {
            'path': '/contact',
            'element': <Contact />
          },
        ],
      },
    ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
