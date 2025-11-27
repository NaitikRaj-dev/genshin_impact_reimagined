"use client"
import React, { useEffect, useRef, useState } from 'react'
import Button from './Button'
import { TiLocationArrow } from 'react-icons/ti'
import Link from 'next/link'
import { useWindowScroll } from 'react-use'
import gsap from 'gsap'
const Navbar = () => {
  const NavContainerRef = useRef<HTMLDivElement>(null)
  const Navitems = ['Home', 'About', 'World', 'Story', 'Contact']
  const [IsAudioPlaying, setIsAudioPlaying] = useState(false)
  const [IsIndicatorActive, setIsIndicatorActive] = useState(false)
  const [lastScrollY, setlastScrollY] = useState(0)
  const [isNavVisible, setIsNavVisible] = useState(true)
  const audioRef = useRef<HTMLAudioElement>(null)
  const toggleAudioIndicator = () => {
    setIsAudioPlaying((prev) => !prev)
    setIsIndicatorActive((prev) => !prev)
  }
  useEffect(() => {
    if (audioRef.current) {
      if (IsAudioPlaying) {
        audioRef.current.play()
      } else {
        audioRef.current.pause()
      }
    }
  }, [IsAudioPlaying])


  const { y: currentScrollY } = useWindowScroll()
  useEffect(() => {
    if (currentScrollY === 0) {
      setIsNavVisible(true)
      if (NavContainerRef.current) {
        NavContainerRef.current.classList.remove('floating-nav')
      }
    } else if (currentScrollY > lastScrollY) {
      setIsNavVisible(false)
      if (NavContainerRef.current) {
        NavContainerRef.current.classList.add('floating-nav')
      }
    }
    else if (currentScrollY < lastScrollY) {
      setIsNavVisible(true)
      if (NavContainerRef.current) {
        NavContainerRef.current.classList.add('floating-nav')
      }
    }
    setlastScrollY(currentScrollY)
  }, [currentScrollY, lastScrollY])

  useEffect(() => {
    gsap.to(NavContainerRef.current, {
      y: isNavVisible ? 0 : -100,
      opacity: isNavVisible ? 1 : 0,
      duration: 0.2,
    })


  }, [isNavVisible])


  return (
    <div ref={NavContainerRef} className='fixed inset-x-0 top-4 z-50 h-16 border-none transition-all  duration-700 sm:inset-x-6'>
      <header className='absolute top-1/2 w-full -translate-y-1/2 '>
        <nav className="flex size-full items-center  justify-between p-4 ">
          <div className="flex items-center gap-7">
            <img src="/img/white_logo.png" alt="logo" className='w-30' />

            <Button id="product-button" title='Play Game' rightIcon={<TiLocationArrow />} href='/' leftIcon containerClass='bg-blue-50 md:flex hidden items-center justify-center ' />
          </div>
          <div className="flex h-full items-center ">
            <div className="hidden md:block ">
              {Navitems.map((item) => (
                <Link key={item} href={`#${item.toLowerCase()}`} className='nav-hover-btn'>
                  {item}
                </Link>
              ))}
            </div>
            <button className="ml-10 flex items-center space-x-0.5 " onClick={toggleAudioIndicator}>
              <audio ref={audioRef} src="/audio/loop.mp3" className='hidden ' loop />
              {[1, 2, 3, 4].map((bar) => (
                <div key={bar} className={`indicator-line ${IsIndicatorActive ? 'active' : ''} `} style={{ animationDelay: `${bar * 0.1}s` }} />
              ))}

            </button>
          </div>
        </nav>
      </header>
    </div>
  )
}

export default Navbar
