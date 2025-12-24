import React from 'react'
import { NavBar } from '../components/shared/NavBar'
import { Outlet } from 'react-router'
import Footer from '../Components/Footer/footer'

export const Root = () => {
  return (
   <>
     <NavBar/>
     <Outlet/>
     <Footer/>
   </>
  )
}
