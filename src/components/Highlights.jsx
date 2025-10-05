import React from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import {rightImg, watchImg} from '../utils'
import VideoCarousel from './VideoCarousel'

const Highlights = () => {

   useGSAP(() => {
    gsap.to('#title', {
      opacity: 1,
      delay: 1,
      translateY: 0
    })
    gsap.to('.link', {
      opacity: 1,
      delay: 1.5,
      translateY: 0,
      stagger:0.4
    })

  }, [])

  return (
    <section id='highlights' className=' h-fit sm:py-22 py-10 sm:px-10 px-5 w-full bg-zinc'>

      <div className=' mx-auto relative max-w-[1120px] '>

        <div className='mb-12 w-full justify-between items-end md:flex'>

          <h1 id='title' className='text-gray lg:text-6xl md:text-5xl text-3xl lg:mb-0 mb-5 font-medium opacity-0 translate-y-20'>Get the highlights.</h1>

          <div className='flex flex-wrap items-end gap-5'>

            <p className='text-blue link hover:underline cursor-pointer flex items-center text-xl opacity-0 translate-y-20'>
              Watch the film
              <img src={watchImg} alt="" className='ml-2' />
            </p>
            <p className='text-blue link hover:underline cursor-pointer flex items-center text-xl opacity-0 translate-y-20'>
              Watch the film
              <img src={rightImg} alt="" className='ml-2' />
            </p>

          </div>

        </div>
        <VideoCarousel/>
      </div>
      

      {/* <div className='w-full mb-[50px] h-fit'>
          
      </div> */}

    </section>
        
  )
}

export default Highlights