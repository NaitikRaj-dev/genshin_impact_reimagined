"use client"
import React, { useState, useRef, ReactNode, MouseEvent } from 'react'
import { TiLocationArrow } from 'react-icons/ti'

interface BentoTiltProps {
  children: ReactNode;
  className?: string;
}

interface BentoCardProps {
  src: string;
  title: ReactNode;
  description?: string;
  isComingSoon?: boolean;
}

const BentoTilt = ({ children, className = "" }: BentoTiltProps) => {
  const [transformStyle, setTransformStyle] = useState<string>("");
  const itemRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!itemRef.current) return;

    const { left, top, width, height } = itemRef.current.getBoundingClientRect();
    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;
    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(.95, .95, .95)`;
    setTransformStyle(newTransform);
  };

  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      ref={itemRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

const BentoCard = ({ src, title, description, isComingSoon }: BentoCardProps) => {
  const [cursorPosition, setCursorPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [hoverOpacity, setHoverOpacity] = useState<number>(0);
  const hoverButtonRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!hoverButtonRef.current) return;
    const rect = hoverButtonRef.current.getBoundingClientRect();

    setCursorPosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  const handleMouseEnter = () => setHoverOpacity(1);
  const handleMouseLeave = () => setHoverOpacity(0);

  return (
    <div className="relative size-full">
      <video
        src={src}
        loop
        muted
        autoPlay
        className="absolute left-0 top-0 size-full object-cover object-center"
      />
      <div className="relative z-10 flex size-full flex-col justify-between p-5 text-blue-50">
        <div>
          <h1 className="bento-title special-font">{title}</h1>
          {description && (
            <p className="mt-3 max-w-64 text-xs md:text-base">{description}</p>
          )}
        </div>

        {isComingSoon && (
          <div
            ref={hoverButtonRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="border-hsla relative flex w-fit cursor-pointer items-center gap-1 overflow-hidden rounded-full bg-black px-5 py-2 text-xs uppercase text-white/20"
          >
            <div
              className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
              style={{
                opacity: hoverOpacity,
                background: `radial-gradient(100px circle at ${cursorPosition.x}px ${cursorPosition.y}px, #656fe288, #00000026)`,
              }}
            />
            <TiLocationArrow className="relative z-20" />
            <p className="relative z-20">coming soon</p>
          </div>
        )}
      </div>
    </div>
  );
};

const Features = () => {
  return (
    <section className="bg-black pb-52">
      <div className="container mx-auto px-3 md:px-10">
        <div className="px-5 py-32">
          <p className="font-circular-web text-lg text-blue-50">
            Into the starry void — a tribute to the world that captured our hearts.
          </p>
          <p className="max-w-md font-circular-web text-lg text-blue-50 opacity-50">
            Reimagining Teyvat with a fan's passion. Where every frame is a painting, every element sings, and the journey feels more magical than ever before.
          </p>
        </div>

        <BentoTilt className="border-hsla relative mb-7 h-96 w-full overflow-hidden rounded-md md:h-[80vh] ">
          <BentoCard
            src="videos/showcase_biome.mp4"
            title={<>az<b>u</b>re</>}
            description="Immerse yourself in a world that breathes. From whispering winds to eternal thunder, beauty thrives in every corner."
            isComingSoon

          />
        </BentoTilt>


        <div className="grid grid-cols-1  grid-rows-3 md:grid-cols-2 md:grid-rows-2 gap-7">
          {/* center bottom grid */}
          {/* right side */}
          <BentoTilt >
            <BentoCard
              src="videos/ch.mp4"
              title={<>leg<b>e</b>nds</>}
              description="Forged in starlight. Meet the souls who will stand by your side against the abyss."
              isComingSoon
            />
          </BentoTilt>
          {/* left side */}
          <div className="grid grid-cols-1 grid-rows-2 h-[90vh] gap-7 ">
            <BentoTilt>
              <BentoCard
                src="videos/Genshin_impact_Logo_Animated.mp4"
                title={<>or<b>i</b>gin</>}
                description="Where it all began. A gateway to a universe of elemental resonance and eternal wandering."
                isComingSoon
              />
            </BentoTilt>

            <BentoTilt >
              <BentoCard
                src="videos/paimon_wink.mp4"
                title={<>gu<b>i</b>de</>}
                description="Your loyal companion across the stars. Always there to share the journey—and the snacks."
                isComingSoon
              />
            </BentoTilt>
          </div>

          <BentoCard
            src="videos/hero-5.webm"
            title={<>un<b>b</b>ound</>}
            description="Break the chains of the ordinary. Witness combat and movement reimagined with fluid grace."
            isComingSoon
          />
          <BentoTilt className="bento-tilt_2">
            <div className="relative size-full overflow-hidden">
              <img src="img/gallery-4.webp" alt="Coming Soon" className="absolute inset-0 size-full object-cover object-center" />
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="relative z-10 flex size-full flex-col justify-between p-5">
                <h1 className="bento-title special-font max-w-64 text-white">
                  Co<b>m</b>ing S<b>oo</b>n
                </h1>

                <div className="flex items-center justify-between">
                  <p className="text-white/90 text-sm">The stars have yet to align</p>
                  <TiLocationArrow className="scale-[3] text-white animate-bounce" />
                </div>
              </div>
            </div>
          </BentoTilt>


        </div>
      </div>
    </section>
  )
}

export default Features
