'use client'

import React from 'react'
import Hero2 from '../components/Hero2'
import Why from '../components/Why'
import ChooseUs from '../components/ChooseUs'
import Sourcing from '../components/Sourcing'
import Location from '../components/Location'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

const page = () => {
  return (
    <div>
        <Navbar/>
        <Hero2/>
        <Why/>
        <ChooseUs/>
        <Sourcing/>
        <Location/>
        <Footer/>
        
    </div>
  )
}

export default page