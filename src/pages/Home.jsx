import { ArrowLeftIcon, DownloadIcon } from 'lucide-react'
import React from 'react'


const Home = () => {
  return (
    
    <div className= 'flex flex-col items-center pt-25' >
     <div>
        <img className='max-sm:size-[25vw] size-40 rounded-full' src='https://i.pinimg.com/736x/1e/94/75/1e94756beeb1e853b503b7335f80699a.jpg'></img>
      </div>
      <div className='mt-4 flex flex-col items-center gap-4 flex-wrap px-10'>
        <h3 className='text-2xl font-serif'>Hi! I'm Nikhil Rajpoot 🖐🏻</h3>
        <h1 className='text-4xl font-serif'>Full Mern web developer <br></br> based in India.</h1>
        <h6 className='font-mono'>I am a Mern developer from Kanpur, India with 1 years of experience </h6>
      </div>
      <div className='max-sm:flex max-sm:flex-col mt-8 sm:flex sm:flex-row gap-6'>
        <div className='flex border border-white p-3 rounded-4xl gap-2 bg-linear-to-r from-pink-500 to-orange-500 hover:scale-110 duration-300'><button>Contact Me</button><ArrowLeftIcon/></div>
        <div className='flex border border-white p-3 rounded-4xl gap-2 hover:bg-purple-900/50 hover:scale-110 duration-300'><button>myresume</button><DownloadIcon/></div>
      </div>
    </div>
  )
}

export default Home
