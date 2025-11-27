"use client"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

import React from 'react'
import AnimatedTitle from './AnimatedTitle'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)
const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "=+800  center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true
      }
    })
    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: '0',


    })
  })
  return (
    <div id='about' className='min-h-screen w-screen'>
      <div className="relative mb-8 mt-36 flex flex-col gap-5 items-center">
        <h2 className="font-general text-sm uppercase md:text-[14px]">Welcome to the World of Teyvat</h2>
        <AnimatedTitle title='A <b>w</b>orld of element<b>a</b>l resonance and eter<b>n</b>al wandering.' containerClass="mt-5 !text-black text-center" />

        <div className="about-subtext">
          <p className="">Step into a vast magical world of adventure. Explore the seven nations, meet a diverse cast of characters, and unravel the mysteries of Teyvat.</p>
          <p className=''>From the wind-swept plains of Mondstadt to the thunderous peaks of Inazuma, your journey begins here.</p>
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
