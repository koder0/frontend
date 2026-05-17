import React from 'react'

const Navbar = () => {
  return (
    <nav>
      <div className='nav-center'>
      <span className='logo'>JohnDoe</span>
      <div>
        <ul>
          <li><a href="#"><i className="fa-brands fa-facebook"/></a></li>
          <li><a href="#"><i className="fa-brands fa-square-instagram"/></a></li>
          <li><a href="#"><i className="fa-brands fa-github"/></a></li>
          <li><a href="#"><i className="fa-brands fa-linkedin"/></a></li>
        </ul>
      </div>
      </div>
    </nav>
  )
}

export default Navbar