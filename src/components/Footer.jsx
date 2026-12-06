import { Mail } from 'lucide-react'
import React from 'react'
import Blurcircle from './Blurcircle'

const Footer = () => {
  return (
    <div className='flex flex-col items-center mt-20 pb-20'>
      <div className='flex flex-col items-center mb-10 gap-2'>
        <Blurcircle top='30'  left='45' />
        <h6 className='font-bold text-5xl'>nikhil<span className='text-pink-600'>.</span></h6>
        <a className='flex gap-2'><Mail /> eng.nikhil76@gmail.com</a>
      </div>
      <div className='flex flex-row justify-between gap-20 w-[80vw] mx-10  border-t-2'>
        <div>
            <h1>© 2026 PrebuiltUI. All rights reserved.</h1>
        </div>
        <div className='flex gap-5'>
            <h2>Github</h2>
            <h2>Linkdin</h2>
            <h2>Twitter</h2>
        </div>
      </div>
    </div>
  )
}

export default Footer
