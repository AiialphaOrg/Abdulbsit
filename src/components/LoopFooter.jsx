import React from 'react';
import { motion } from 'framer-motion';
import { soundManager } from '../utils/audio';
import { ArrowUp } from 'lucide-react';

export default function LoopFooter({ data }) {
  const handleLoopBack = () => {
    soundManager.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-14 sm:py-20 px-4 sm:px-8 bg-black text-center border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center space-y-5 sm:space-y-6">
        {/* Giant Loop Trigger */}
        <button
          onClick={handleLoopBack}
          className="group flex flex-col items-center justify-center focus:outline-none cursor-pointer"
        >
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/20 bg-white/5 group-hover:bg-white group-hover:text-black flex items-center justify-center transition-all duration-300 mb-3 sm:mb-4 group-hover:scale-110">
            <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-y-1 transition-transform" />
          </div>
          <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-neutral-400 group-hover:text-white transition-colors">
            Loop &bull; Return to opening
          </span>
          <span className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-display text-white/20 group-hover:text-white/40 uppercase tracking-tight transition-colors mt-2">
            {data.creator.name}
          </span>
        </button>

        <div className="pt-6 sm:pt-8 text-[10px] sm:text-[11px] font-mono text-neutral-400 flex flex-wrap items-center justify-center gap-3 sm:gap-4 px-2">
          <span>&copy; {new Date().getFullYear()} {data.creator.name}</span>
          <span>&bull;</span>
          <span>Videographer &bull; 3D Model Designer &bull; Creative</span>
          <span>&bull;</span>
          <span>Sound & Motion Experience</span>
        </div>
      </div>
    </footer>
  );
}

