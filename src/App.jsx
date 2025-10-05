import React from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Highlights from "./components/Highlights"
import VideoCarousel from "./components/VideoCarousel"
import Model from "./components/Model"

import * as Sentry from '@sentry/react';
import Features from "./components/Features"
import HowItWorks from "./components/HowItWorks"
import Footer from "./components/Footer"


const App = () => {


  

  return (
    
      <main className="h-screen bg-black text-white flex-center">
        
        < Navbar />
        <Hero />
        <Highlights />
      <Model/>
      <Features/>
      <HowItWorks/>
      <Footer/>
      </main>
    
  )
}


export default Sentry.withProfiler(App);
