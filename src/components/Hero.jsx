import React from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { heroVideo, smallHeroVideo } from "../utils"

const Hero = () => {

  const [videoSrc, setVideoSrc] = React.useState(window.innerWidth < 760 ? smallHeroVideo : heroVideo)

  const handleVideoSrcSet = () => {
    if (window.innerWidth < 760) {
      setVideoSrc(smallHeroVideo)
    } else {
      setVideoSrc(heroVideo)
    }
  }

  React.useEffect(() => {
    window.addEventListener('resize', handleVideoSrcSet);

    return () => {
      window.removeEventListener('resize', handleVideoSrcSet)
    }
  }, [])

  useGSAP(() => {
    gsap.to('#hero', {
      opacity: 1,
      delay: 1.5,
    })
  }, [])

  useGSAP(() => {
    gsap.to('#cta', {
      opacity: 1,
      delay: 2,
      translateY: 0
    })
  }, [])

  return (
    <section className='w-full nav-height relative bg-black pb-5'>
      <div className='w-full flex items-center justify-center flex-col h-5/6'>
        <p id='hero' className='hero-title opacity-0 text-center font-semibold text-3xl text-gray-100  max-md:mb-10'>
          iPhone 15 Pro
        </p>

        <div className='md:w-10/12 w-9/12 '>
          <video className='pointer-events-none' autoPlay muted playsInline={true} loop key={videoSrc}>
            <source src={videoSrc} type="video/mp4" />
          </video>
        </div>
      </div>

      <div id='cta' className='flex flex-col opacity-0 translate-y-20 items-center'>
        <a href="#highlights" className='px-5 py-1.5 rounded-3xl bg-blue-500 my-5 hover:bg-transparent border border-transparent hover:border hover:text-blue-500 hover:border-blue-500'> Buy </a>
        <p className='text-xl font-normal'> From $199/ month or $999</p>
      </div>

    </section>
  )
}

export default Hero


