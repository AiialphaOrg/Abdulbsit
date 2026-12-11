import React from 'react';
import { motion } from 'framer-motion';
import EyeTracker from './EyeTracker';
import HeroPortrait from './HeroPortrait';
import { soundManager } from '../utils/audio';

export default function Hero({ data }) {
  const portraitSrc = data?.creator?.portrait || '/images/abdulbasit-portrait.jpg';

  const handleWorkWithMe = () => {
    soundManager.playClick();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="intro"
      className="relative min-h-[92svh] w-full max-w-full overflow-hidden flex flex-col justify-between pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-8 border-b border-white/10"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-emerald-500/5 blur-[120px] pointer-events-none rounded-full" />

      {/* Top Meta / Interactive Eyes Tracker - Centered */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-center pt-2 sm:pt-4 z-30">
        <EyeTracker />
      </div>

      {/* Central Reference Hero Composition */}
      <div className="relative max-w-5xl mx-auto w-full my-auto py-6 sm:py-10 flex flex-col items-center justify-center text-center">
        {/* Top Typography: CREATIVE / VISIONARY */}
        <div className="relative z-20 flex flex-col items-center select-none">
          <h1 className="font-display uppercase font-extrabold text-white text-3xl sm:text-5xl  lg:text-6xl leading-[0.85] tracking-tight drop-shadow-md">
            CREATIVE
          </h1>
          <h1 className="font-display uppercase font-extrabold text-white text-3xl sm:text-5xl  lg:text-6xl leading-[0.85] tracking-tight mt-1 sm:mt-1.5 drop-shadow-md">
            VISIONARY
          </h1>
        </div>

        {/* Panoramic Eyes Letterbox Banner - Layered between/under the text */}
        <div className="w-full flex items-center justify-center -my-5 sm:-my-9 md:-my-12 lg:-my-14 relative z-10 px-2 sm:px-6">
          <HeroPortrait imageSrc={portraitSrc} />
        </div>

        {/* Bottom Typography: ANNOYINGLY / EFFECTIVE */}
        <div className="relative z-20 flex flex-col items-center select-none">
          <h2 className="font-display uppercase font-extrabold text-white text-3xl sm:text-5xl  lg:text-6xl leading-[0.85] tracking-tight drop-shadow-md">
            ANNOYINGLY
          </h2>
          <h2 className="font-display uppercase font-extrabold text-white text-3xl sm:text-5xl  lg:text-6xl leading-[0.85] tracking-tight mt-1 sm:mt-1.5 drop-shadow-md">
            EFFECTIVE
          </h2>
        </div>

        {/* Bottom CTA Button: Work with me */}
        <div className="relative z-30 mt-12  sm:mt-8 md:mt-10">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleWorkWithMe}
            className="inline-flex items-center justify-center px-7 sm:px-9 py-2.5 sm:py-3 rounded-full bg-white text-black font-extrabold text-xs sm:text-sm uppercase tracking-wider hover:bg-neutral-200 transition-all shadow-[0_4px_25px_rgba(255,255,255,0.25)] cursor-pointer select-none"
          >
            Work with me
          </motion.button>
        </div>
      </div>

      {/* Subtle bottom padding balance */}
      <div className="w-full h-2 pointer-events-none" />
    </section>
  );
}
