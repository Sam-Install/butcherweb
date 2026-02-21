import React from 'react'
import Herop from '../components/Herop'
import Navbar from '../components/Navbar'
import Prods from '../components/Prods'
import Footer from '../components/Footer'

const page = () => {
  return (
    <div>
        <Navbar/>
        <Herop/>
        <Prods/>
        <Footer/>
    </div>
  )
}

export default page