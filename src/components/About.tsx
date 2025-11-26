"use client"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

import React from 'react'
import AnimatedTitle from './AnimatedTitle'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)
const About = () => {
  useGSAP(()=>{
    const clipAnimation = gsap.timeline({
      scrollTrigger:{
        trigger: "#clip",
        start: "center center",
        end: "=+800  center",
        scrub: 0.5,
        pin: true,
        pinSpacing:true
      }
    })
    clipAnimation.to(".mask-clip-path",{
     width:"100vw",
     height:"100vh",
     borderRadius:'0',
    

    })
  })
  return (
    <div id='about' className='min-h-screen w-screen'>
      <div className="relative mb-8 mt-36 flex flex-col gap-5 items-center">
        <h2 className="font-general text-sm uppercase md:text-[14px]">Welcome to our Genshin Impact Reimagined Project</h2>
    <AnimatedTitle title='A <b>f</b>an-made tribute to the <b>w</b>orld of <b>T</b>eyvat.' containerClass="mt-5 !text-black text-center"/>

 <div className="about-subtext">
  <p className="">A fresh, creative take on the world we love — built by fans to celebrate the beauty, stories, and characters of Genshin Impact.</p>
  <p className=''>Dive into a reimagined Teyvat — where every detail is crafted with passion and imagination.</p>
 </div>
      </div>
      <div className="h-dvh w-screen relative" id='clip'>
        <div className="mask-clip-path about-image">
          <video src="videos/about.mp4" autoPlay muted loop className='absolute top-0 left-0 size-full object-cover' />
        
        </div>

      </div>
    </div>
  )
}

export default About
