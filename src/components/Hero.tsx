'use client'

import React, { useEffect, useRef, useState } from 'react'
import Button from './Button'
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from 'gsap/all';
import { CiYoutube } from 'react-icons/ci';


const Hero = () => {
  gsap.registerPlugin(useGSAP);
  gsap.registerPlugin(ScrollTrigger)


  const [currentIndex, setCurrentIndex] = useState(1)
  const [isClicked, setIsClicked] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [loadedVideo, setLoadedVideo] = useState(0)
  const totalVideos = 8
  const getVideoSrc = (index: number) => `videos/hero-${index}.webm`
  const upComingVideo = currentIndex === totalVideos ? 1 : currentIndex + 1;
  const nextVideoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  
  // Preload all videos
  useEffect(() => {
    for (let i = 1; i <= totalVideos; i++) {
      const video = document.createElement('video')
      video.src = getVideoSrc(i)
      video.preload = 'metadata'
      video.load()
    }
  }, [])
  const handleVideoLoaded = () => {
    setIsLoading(false)
    setLoadedVideo((prev) => prev + 1)
  };
  const handleMiniClickVid = () => {
    setIsClicked(true)
    setCurrentIndex(upComingVideo)
  }
  useEffect(() => {
   if(loadedVideo === totalVideos - 1){
    setIsLoading(false)
   }
    
  }, [loadedVideo])
  

  // useEffect(() => {
  //   if (isClicked) {
  //     gsap.set('#mini-video ', { visibility: 'visible' })
  //     gsap.to('#mini-video', {
    
  //       delay:0,
  //       duration: 0.5,
  //       ease: 'power1.inOut',
  //       onStart: () => { nextVideoRef.current?.play(); },
  //       // onComplete: () => {
  //       //   // Reset mini video to original size
  //       //   gsap.set('#mini-video', {
  //       //     width: '16rem',
  //       //     height: '16rem'
  //       //   })
  //       // }
  //     })
  //     gsap.from('#main-video', {
  //       transformOrigin: 'center center',
  //       delay:0,
  //       scale: 0,
  //       duration:1,
  //       ease: 'power1.inOut',
  //       onComplete: () => {
  //         setIsClicked(false)
  //       }
  //     })
  //   }
  // }, [currentIndex],)
   useGSAP(
    () => {
      if (isClicked) {
        gsap.set("#mini-video", { visibility: "visible" });

        gsap.to("#mini-video", {
          delay: 1,
          duration: 0.5,
          ease: "power1.inOut",
          onStart: () => { nextVideoRef.current?.play(); },
        });

        gsap.from("#main-video", {
          transformOrigin: "center center",
          scale: 0,
          delay: 0,
          duration: 1,
          ease: "power1.inOut",
          onComplete: () => setIsClicked(false)
        });
      }
    },
    {
      scope: containerRef,
      dependencies: [currentIndex],
      revertOnUpdate: true
    }
  );
  useGSAP(
    ()=>{
      gsap.set('#video-frame' , {
        clipPath:' polygon(14% 0%, 72% 0%, 90% 90%, 0% 100%)',
        borderRadius:'0 0 40% 10%'
      })
      gsap.from('#video-frame',{
         clipPath:' polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
         borderRadius:'0 0 0% 0%',
         ease:'power1.inOut',
         scrollTrigger:{
          trigger:'#video-frame',
          start:'center center',
          end:'bottom center',
          scrub:true
         }
      })
    }
  )

  return (
    <div ref={containerRef} className='relative h-dvh w-screen overflow-x-hidden '>
      {isLoading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center">
        <div className="three-body">
          <div className="three-body__dot"></div>
          <div className="three-body__dot"></div>
          <div className="three-body__dot"></div>
        </div>
        </div>
      )}
      
      <div id="video-frame" className="relative z-10 h-dvh w-screen overflow-hidden bg-black text-white">

        {/* Mini Video Player */}
        <div className="flex justify-center items-center ">
          <div className="mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer rounded-lg overflow-hidden">
            <div onClick={handleMiniClickVid} className='origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100'>
              <video
                ref={nextVideoRef}
                src={getVideoSrc(upComingVideo)}
                loop
                muted
                autoPlay
                preload='auto'
                id='mini-video'
                className='size-64 origin-center scale-150 object-cover object-center'
                onLoadedData={handleVideoLoaded}
              />
            </div>
            {/* Main Video */}
          </div>
          <video
            src={getVideoSrc(currentIndex)}
            autoPlay
            loop
            muted
            preload='auto'
            className='absolute left-0 top-0 size-full object-cover'
            id='main-video'
          />
          
          {/* Hidden preload videos */}
          {[1, 2, 3].map(index => (
            index !== currentIndex && (
              <video
                key={index}
                src={getVideoSrc(index)}
                preload='metadata'
                muted
                loop
                style={{ display: 'none' }}
              />
            )
          ))}
        </div>
        <h1 className='special-font hero-heading absolute bottom-5 right-5 z-40 '>
          <span>  G<b>A</b>MING</span>
        </h1>
        <div className="absolute top-0 left-0 size-full z-40">
          <div className="mt-24 px-5 sm:px-10">
            {/* <h1 className='special-font  hero-heading text-blue-100'>redefi<b>n</b>e</h1> */}
             <h1 className='special-font text-8xl text-blue-100 '>
          <span>  Ge<b>N</b>shin Ima<b>p</b>ct</span>
        </h1>
            <p className="mb-5 max-w-64 font-robert-regular text-blue-100">
           Discover the secrets that shape destinies in Teyvat.
            </p>
            <Button id="Watch Trailer " title="Watch Trailer" leftIcon={<CiYoutube/>} containerClass="bg-yellow-300 flex-center gap-1" rightIcon href="https://youtu.be/lMdsrZ1otlA" />
          </div>
        </div>
      </div>

      <h1 className='special-font hero-heading absolute bottom-5 right-5  text-black'>
        <span>  G<b>A</b>MING</span>
      </h1>

    </div>
  )
}

export default Hero
