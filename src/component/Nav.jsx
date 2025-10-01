import React from 'react'
import {Link} from "react-router-dom"


const Nav = () => {
  return (
   <div className="nav">
        <div className="nav_1">
        <Link to="/">    <img src="https://lirp.cdn-website.com/6d3fae23/dms3rep/multi/opt/spoofcard-logo-clean+%281%29-224w.png" alt="" />  </Link>
        </div>
        <div className="nav_2">
            <ul>
               
                <Link to="/Features"> <li>Features </li></Link>
              <Link  to="/pricing" >  <li>  Pricing </li></Link>
                <Link  to="/get_our_price" > <li>Get Our App </li></Link>
               <Link  to="/support" > <li>support </li></Link>
                <Link  to="/blog" > <li>blog </li> </Link>

            </ul>

            <Link to="/login" > <button className='button1'>Log in</button> </Link>
             <Link to="/started"> <button className='button2' >Get started</button> </Link>
            <img src="https://dd-cdn.multiscreensite.com/flags/flags_iso/32/us.png" alt="" />
        </div>
    </div>
  )
}

export default Nav
