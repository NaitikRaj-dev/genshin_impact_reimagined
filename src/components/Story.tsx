"use client"
import React from 'react'
import AnimatedTitle from './AnimatedTitle'
import { useRef } from 'react';
import gsap from 'gsap';
import RoundedCorners from './RoundedCorners';
import Button from './Button';
const Story = () => {
    const frameRef = React.useRef<HTMLImageElement>(null);
    const handleMouseLeave = () => {
        const element = frameRef.current;
        gsap.to(element, { rotateX: 0, rotateY: 0, duration: 0.3, ease: 'power1.out' });
    }
    const handleMouseMove = (e: React.MouseEvent<HTMLImageElement, MouseEvent>) => {
        const { clientX, clientY } = e;
        const element = frameRef.current;
        if (!element) return;
        const rect = element.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -10; // Adjust the multiplier for more/less tilt
        const rotateY = ((x - centerX) / centerX) * 10; // Adjust the multiplier for more/less tilt
        gsap.to(element, { rotateX, rotateY, duration: 0.3, transformPerspective: 500, ease: 'power1.out' });
    }
    return (
        <section id="story" className='min-h-dvh  w-screen ng-black  text-blue-50 bg-black'>
            <div className="flex size-full  flex-col  items-center py-10 pb-24">
                <p className='font-general text-sm uppercase md:text-[10px}'>The Traveler's journey through Teyvat</p>
                <div className="relative size-full">
                    <AnimatedTitle title="The Tale of <br/> the Twin Travel<b>e</b>rs " sectionId="#story" containerClass="mt-5 pointer-events-none mix-blend-difference relative z-10" />
                    <div className="story-img-container">
                        <div className="story-img-mask">
                            <div className="story-img-content">
                                <img ref={frameRef} src="img/story.jpg" alt="Story Image" className='object-contain' onMouseLeave={handleMouseLeave} onMouseEnter={handleMouseLeave} onMouseUp={handleMouseLeave} onMouseMove={handleMouseMove} />
                            </div>
                        </div>
                        <RoundedCorners />
                    </div>
                </div>
                <div className="-mt-80 flex w-full justify-center  md:-mt-64 md:me-44 md:justify-end">
                    <div className="flex h-full w-fit items-center flex-col md:items-start">
                        <p className="mt-3 max-w-sm font-circular-web text-violet-50 text-center md:text-start">Separated by an unknown god, you must journey across the seven nations to find your lost sibling. Along the way, you will uncover the mysteries of this world, meet diverse companions, and face the threat of the Abyss.</p>
                        <Button id="realm-button" title='Start Journey' containerClass='mt-5' href='/' />
                    </div>
                </div>
            </div>


        </section>
    )
}

export default Story
