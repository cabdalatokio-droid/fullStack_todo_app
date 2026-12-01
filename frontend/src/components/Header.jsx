import React from 'react'
import { Link } from 'react-router'

const Header = () => {
  return (
    <header>
      <h1>
        <Link to="home"></Link>
      </h1>
      <nav>
        <ul>
          <Link to="login">Login</Link>
          <Link to="register">Register</Link>
        </ul>
      </nav>

    </header>
  )
}

export default Header