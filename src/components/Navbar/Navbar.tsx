import { useState, useEffect } from 'react'
import './Navbar.css'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbarContainer">
        <a href="/" className="navbarLogo">
          <span className="navbarLogoDot" />
          Neo Kohi
        </a>

        <div className={`navbarMenu ${mobileOpen ? 'open' : ''}`}>
          <div className="navbarDropdown">
            <span className="navbarLink">Shop</span>
            <div className="navbarDropdownMenu">
              <div className="navbarDropdownItems">
                <a href="#" className="navbarDropdownItem">Coffees</a>
                <a href="#" className="navbarDropdownItem">Farmers Reserve</a>
                <a href="#" className="navbarDropdownItem">Merch</a>
                <a href="#" className="navbarDropdownItem">Brew Gear</a>
              </div>
            </div>
          </div>
          <a href="#" className="navbarLink">Jobs</a>
          <a href="#" className="navbarLink">Locations</a>
          <a href="#" className="navbarLink">Wholesale</a>
          <div className="navbarDropdown">
            <span className="navbarLink">More</span>
            <div className="navbarDropdownMenu">
              <div className="navbarDropdownItems">
                <a href="#" className="navbarDropdownItem">About Us</a>
                <a href="#" className="navbarDropdownItem">Press</a>
              </div>
            </div>
          </div>
        </div>

        <div className="navbarActions">
          <div className="navbarCart">
            <svg width="17" height="17" viewBox="0 0 17 17" fill="currentColor">
              <path d="M2.60592789,2 L0,2 L0,0 L4.39407211,0 L4.84288393,4 L16,4 L16,9.93844589 L3.76940945,12.3694378 L2.60592789,2 Z M15.5,17 C14.6715729,17 14,16.3284271 14,15.5 C14,14.6715729 14.6715729,14 15.5,14 C16.3284271,14 17,14.6715729 17,15.5 C17,16.3284271 16.3284271,17 15.5,17 Z M5.5,17 C4.67157288,17 4,16.3284271 4,15.5 C4,14.6715729 4.67157288,14 5.5,14 C6.32842712,14 7,14.6715729 7,15.5 C7,16.3284271 6.32842712,17 5.5,17 Z" fillRule="nonzero" />
            </svg>
            <span>Cart</span>
            <span className="navbarCartCount">0</span>
          </div>

          <button
            className={`mobileMenuButton ${mobileOpen ? 'open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            type="button"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
