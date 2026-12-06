import React, { useState } from 'react'
import {Link} from 'react-router'
import { BrowserRouter } from 'react-router'
import { Menu, XIcon } from 'lucide-react';



const Navbar = (props) => {

const [isOpen,setOpen]=useState(false)


  return (
    <div className='flex justify-between px-10 py-5 fixed top-0 left-0 right-0 w-screen   backdrop-blur border-b border-purple-900/90  '>
      <div>
        <h1 className='font-bold text-4xl '>nikhil<span className='font-extrabold text-pink-600'>.</span></h1>
      </div>
      <div className={` sm:flex sm:flex-row sm:gap-6 sm:justify-center sm:items-center sm:rounded-2xl sm:px-3 sm:border sm:border-purple-900/90   max-sm:absolute max-sm:top-0   max-sm:left-0 max-sm:right-0 max-sm:flex max-sm:flex-col max-sm:bg-purple-900 overflow-hidden  max-sm:h-screen z-10 max-sm:items-center max-sm:justify-center max-sm:gap-10 font-bold font-mono transition-[width] duration-300 ${isOpen ? 'max-sm:w-full' : 'max-sm:w-0'}`} >
      <XIcon className='max-sm:absolute max-sm:top-5 max-sm:right-9 cursor-pointer sm:hidden' onClick={()=>{
        setOpen(false)
      }} />
       <BrowserRouter>
        <Link  to='/' className='hover:scale-110 hover:text-blue-600'>Home</Link>
        <Link  to='/About me' className='hover:scale-110 hover:text-blue-600'>About me</Link>
        <Link to='/Services' className='hover:scale-110 hover:text-blue-600'>Services</Link>
        <Link to='/My work' className='hover:scale-110 hover:text-blue-600'>My work</Link>
        <Link to='/Contact me' className='hover:scale-110 hover:text-pink-600'>Contact me</Link>
       </BrowserRouter>
       
      </div>
       
      
      <div className='sm:hidden '>
          <Menu className='cursor-pointer sm:hidden ' onClick={()=>{
            setOpen(true)
        }} />
      </div>
    </div>
  )
}

export default Navbar
