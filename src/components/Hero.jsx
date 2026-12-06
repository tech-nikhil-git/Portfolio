import { CodeXml, GraduationCap, Joystick } from 'lucide-react'
import React from 'react'

const Hero = () => {
  return (
    <div className='max-md:flex max-md:flex-col md:flex py-5 px-20 gap-10 items-center'>
      <div className='max-md:items-center md:w-1/3'>
        <img className='max-md:h-[50vh] max-md:w-60 rounded-2xl ' src='https://i.pinimg.com/736x/c4/01/c6/c401c652b26bc79c153a57a34c8fd9de.jpg'></img>
      </div>
      <div className='md:w-2/3'>
        <h1 className='font-mono flex wrap'>I am an experienced Mern Developer with over a decade of professional expertise in the field. Throughout my career, I have had the privilege of collaborating with prestigious organizations, contributing to their success and growth.</h1>
        <div className='md:flex gap-5 mt-10 max-md:flex max-sm:flex max-sm:flex-col '>
            <div className='flex flex-col gap-8 border border-white p-3 rounded-2xl w-[20vw] max-sm:w-[80vw] hover:overflow-hidden hover:scale-110 hover:bg-purple-400 duration-300'>
                <CodeXml className='font-bold' />
                <h1 className='font-serif font-bold'>Language</h1>
                <h3 className='flex wrap'>HTML, CSS, JavaScript React Js, Next Js</h3>
            </div>
            <div className='flex flex-col gap-8 border border-white p-3 rounded-2xl w-[20vw] max-sm:w-[80vw] hover:overflow-hidden hover:scale-110 hover:bg-purple-400 duration-300'>
                <GraduationCap />
                <h1 className='font-serif font-bold'>Education</h1>
                <h3>B.Tech in Computer Science</h3>
            </div>
            <div className='flex flex-col gap-8 border border-white p-3 rounded-2xl w-[20vw] max-sm:w-[80vw] hover:overflow-hidden hover:scale-110 hover:bg-purple-400 duration-300'>
                <Joystick />
                <h1 className='font-serif font-bold'>Project</h1>
                <h3>Built more than 5 projects</h3>
            </div>
        </div>
        <div className='flex flex-col gap-5 mt-5'>
            <h1>Tools i use</h1>
            <div className='flex gap-5'>
                <div><img className='size-10 ' src='https://i.pinimg.com/736x/ff/7e/cb/ff7ecb64efff6ed2a1986fdb2ff5e9fc.jpg'></img></div>
                <div><img className='size-10 ' src='https://i.pinimg.com/1200x/56/67/67/56676773cb4f0c00d7d47c6a84b9407c.jpg'></img></div>
                <div><img className='size-10 ' src='https://i.pinimg.com/1200x/a9/5a/ad/a95aadde4325065401dc6942ea5dad90.jpg'></img></div>
                <div><img className='size-10 ' src='https://i.pinimg.com/736x/fc/d3/91/fcd391f7c5e841707cad53d718239ca2.jpg'></img></div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
