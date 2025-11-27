import React from 'react'
import { FaGithub, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa'

const Footer = () => {
  const Links = [
    {href:'https://github.com/NaitikRaj-dev', icon:<FaGithub/>},
    {href:'https://twitter.com', icon:<FaTwitter/>},
    {href:'https://linkedin.com', icon:<FaLinkedin/>},
    {href:'https://instagram.com', icon:<FaInstagram/>}
  ]
  return (
    <footer className='w-screen  bg-violet-300 py-4 text-black '>
    <div className="container mx-auto flex flex-col  items-center justify-between gap-4 px-4 ">
      <p className="text-center text-sm md:text-left">© 2024 Genshin Impact Reimagined. All rights reserved.</p>
      <div className="flex justify-center gap-4 md:justify-start">
        {Links.map((link, index) => (
          <a key={index} href={link.href} target="_blank" rel="noopener noreferrer" className="text-black hover:text-gray-700 transition-colors">
            {link.icon}
          </a>
        ))}
      </div>
    </div>
    </footer>
  )
}

export default Footer

