import React from 'react'
import { Link } from 'react-router'

export const NavBar = () => {
  return (
     
    <nav className='flex justify-between px-[10%] text-xl  font-medium font-sans my-10'>
  <Link to='/'>
         <div> PHONE</div>
  </Link>
         <div className='flex gap-10'>
              <Link to='/'>HOME</Link>
              <Link to='/Favourite'>FAVOURITE</Link>
              <Link to='/Contact'>CONTACT</Link>
         </div>

    </nav>
  )
}
