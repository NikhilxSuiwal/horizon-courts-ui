import React from 'react'

const Navbar = () => {
  return (
    <div className='nav'>
      <div className="left">
        <h1>Horizon Courts</h1>
      </div>
      <div className="center">
        <h4>About Us</h4>
        <h4>Services</h4>
        <h4>Coaches</h4>
        <h4>Events</h4>
        <h4>Contacts</h4>
      </div>
      <div className="right">
        <h4>Book now</h4>
        <i class="ri-arrow-right-up-long-line"></i>
      </div>
    </div>
  )
}

export default Navbar