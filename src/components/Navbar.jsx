import React, { useState, useEffect } from 'react';
import { soundManager } from '../utils/audio';
import { Volume2, VolumeX, Instagram } from 'lucide-react';

export default function Navbar({ data }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const instagramUrl = data?.creator?.socials?.instagram || "https://www.instagram.com/visual_appeal_/";

  useEffect(() => {
    const unsubscribe = soundManager.subscribe((active) => {
      setIsPlaying(active);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleToggleSound = () => {
    const active = soundManager.toggleSound();
    setIsPlaying(active);
  };

  const handleNavClick = (id) => {
    soundManager.playClick();
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 w-full max-w-full z-50 py-4 sm:py-5 bg-black/80 backdrop-blur-md select-none transition-none">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
        
        {/* Left: Brand Name - Made slightly bigger as requested */}
        <button
          onClick={() => {
            soundManager.playClick();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="focus:outline-none cursor-pointer group"
        >
          <span className="text-base sm:text-lg md:text-xl font-medium font-sans text-white group-hover:text-neutral-300 transition-colors tracking-normal">
            Abdulbasit
          </span>
        </button>

        {/* Center: Navigation Links (Desktop) - Scaled slightly bigger */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-9 text-sm font-medium tracking-wide text-neutral-300">
          <button
            onClick={() => handleNavClick('work')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Work
          </button>
          <button
            onClick={() => handleNavClick('experience')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Philosophy
          </button>
          <button
            onClick={() => handleNavClick('skills')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Skills
          </button>
          <button
            onClick={() => handleNavClick('photo-desk')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Photo Desk
          </button>
          <button
            onClick={() => handleNavClick('about')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            About
          </button>
        </nav>

        {/* Right: Sound Toggle + Instagram Icon - Slightly bigger & exact speaker wave icon */}
        <div className="flex items-center gap-2 sm:gap-6">
          {/* Sound Toggle: Playing shows Speaker with Soundwaves (media_1795116506627_dd32bdb5.png), Muted shows VolumeX */}
          <button
            onClick={handleToggleSound}
            aria-label="Toggle soundtrack"
            className="text-white/90 hover:text-white transition-colors cursor-pointer flex items-center justify-center p-1"
            title={isPlaying ? "Mute soundtrack" : "Play soundtrack"}
          >
            {isPlaying ? (
              <Volume2 className="w-6 h-6 sm:w-6 sm:h-6 text-white stroke-[2.2]" />
            ) : (
              <VolumeX className="w-6 h-6 sm:w-6 sm:h-6 text-white hover:text-white stroke-[2.2] transition-colors" />
            )}
          </button>

          {/* Instagram Icon */}
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundManager.playClick()}
            aria-label="Instagram profile"
            className="text-white/90 hover:text-white transition-colors cursor-pointer flex items-center justify-center p-1"
          >
            <Instagram className="w-6 h-6 sm:w-6 sm:h-6 stroke-[2.2]" />
          </a>
        </div>

      </div>
    </header>
  );
}