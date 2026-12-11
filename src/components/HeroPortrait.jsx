import React from 'react';

export default function HeroPortrait({ imageSrc = '/images/abdulbasit-portrait.jpg' }) {
  return (
    <div className="relative w-full max-w-3xl sm:max-w-4xl lg:max-w-5xl aspect-[2.3/1] sm:aspect-[2.6/1] md:aspect-[2.8/1] rounded-xl sm:rounded-2xl overflow-hidden bg-black border border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.95)] select-none flex items-center justify-center">
      {/* Centered Image Wrapper with bilateral alpha mask to completely eliminate vertical image seams */}
      <div className="relative w-full h-full md:w-[480px] lg:w-[540px] md:h-full flex items-center justify-center">
        <img
          src={imageSrc}
          alt="Abdulbasit portrait - eyes close-up"
          draggable="false"
          className="w-full h-full object-cover object-[center_42%] md:object-[center_28%] filter contrast-[1.12] brightness-[0.95] pointer-events-none select-none transition-all duration-200 [mask-image:linear-gradient(to_right,transparent_0%,black_20%,black_80%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_20%,black_80%,transparent_100%)]"
        />

        {/* Localized edge gradients over the image bounds for smooth seamless fade */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black via-transparent to-black opacity-90" />
      </div>

      {/* Top and bottom letterbox vignettes */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/60 via-transparent to-black/60" />

      {/* Handwritten Doodle on the Left: "AM JUDGING YOU WITH MY EYES" -> */}
      {/* <div className="absolute left-3 sm:left-8 md:left-14 top-1/2 -translate-y-1/2 z-20 flex flex-col items-start pointer-events-none select-none">
        <span className="jr-handwritten text-white/90 text-[11px] sm:text-xs md:text-sm lg:text-base font-bold tracking-wider -rotate-6 uppercase leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
          AM JUDGING YOU<br />WITH MY EYES
        </span>

        <svg
          width="48"
          height="28"
          viewBox="0 0 48 28"
          fill="none"
          className="text-white/85 -rotate-6 mt-0.5 ml-6 sm:ml-10 md:ml-14 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] w-8 sm:w-11 md:w-12 h-auto"
        >
          <path
            d="M 3 5 Q 22 8 40 22"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 30 22 L 40 22 L 38 13"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div> */}
    </div>
  );
}
