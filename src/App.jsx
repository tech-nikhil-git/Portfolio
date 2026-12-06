import React, { useState } from 'react'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import About from './pages/About'
import Services from './pages/Services'
import Footer from './components/Footer'




const App = () => {
 
  return (
    <div className='bg-purple-950 text-white '>
      
      <Navbar/>
      <Home/>
      <About />
      <Services />
      <Footer />
    </div>
  )
}

export default App
