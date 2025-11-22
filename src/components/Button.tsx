import { button } from '@/Types/types'
import Link from 'next/link'
import { title } from 'process'
import React from 'react'
import { types } from 'util'



const Button = ({id, title, containerClass, leftIcon,rightIcon, href}:button) => {
  return (
    <Link href={href} >
  <button id={id} className={`group relative z-10 w-fit  cursor-pointer overflow-hidden rounded-full bg-violet-50 px-7 py-3 text-black ${containerClass}`}>
    {leftIcon}
    <span className="relative incline-flex overflow-hidden font-general text-xs uppercase font-semibold">
        <div>{title}</div>
    </span>
    {rightIcon}
  </button>
  </Link>
  )
}

export default Button
