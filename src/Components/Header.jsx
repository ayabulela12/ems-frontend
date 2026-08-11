import React from 'react'
import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <div>
        <header>
            <nav className="navbar navbar-expand-lg navbar-dark bg-primary" >
                <a className="navbar-brand ms-4" href="#">Employee Management System</a>
                
                  <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
                      <li className="nav-item">
                        <NavLink to="/employees" className="nav-link" >Employees</NavLink>
                      </li>
                      <li className="nav-item">
                        <NavLink to="/departments" className="nav-link" >Departments</NavLink>
                      </li>
                  
                    </ul>
                  </div>
            </nav>
        </header>
    </div>
  )
}

export default Header;
