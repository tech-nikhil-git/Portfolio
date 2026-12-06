import React from 'react'
import Hero from '../components/Hero'
import Blurcircle from '../components/Blurcircle'

const About = () => {
  return (
    <div className='flex flex-col max-sm:items-center  sm:items-center mt-20 gap-10'>
      <div className='justify-center'>
        <Blurcircle top='30'  left='45' />
        <h3 className='font-mono'>Introduction</h3>
        <h1 className='font-serif text-4xl'>About Me</h1>
      </div>
      <Hero />
    </div>
  )
}

export default About
