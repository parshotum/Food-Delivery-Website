import React from 'react'
import "./Navbar.css"
import {assets} from "../../assets/admin_assets/assets"
import {User} from "lucide-react"
const Navbar = () => {
  return (
    <div className='navbar'>
      <img className='logo' src={assets.logo} alt="" />
      <User className='profile' />
    </div>
  )
}

export default Navbar
