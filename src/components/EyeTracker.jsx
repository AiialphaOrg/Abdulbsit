import React, { useState, useEffect, useRef } from 'react';
import { soundManager } from '../utils/audio';

export default function EyeTracker() {
  const containerRef = useRef(null);
  const [pupilPos, setPupilPos] = useState({ left: { x: 0, y: 0 }, right: { x: 0, y: 0 } });
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;
      const angle = Math.atan2(deltaY, deltaX);
      const distance = Math.min(Math.hypot(deltaX, deltaY) / 18, 9); // max offset 9px

      const pupilX = Math.cos(angle) * distance;
      const pupilY = Math.sin(angle) * distance;

      setPupilPos({
        left: { x: pupilX, y: pupilY },
        right: { x: pupilX, y: pupilY }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleClick = () => {
    soundManager.playClick();
    setIsBlinking(true);
    setTimeout(() => setIsBlinking(false), 180);
  };

  return (
    <div
      ref={containerRef}
      onClick={handleClick}
      className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/20 bg-neutral-900/80 backdrop-blur-sm cursor-pointer select-none group hover:border-white/40 transition-all"
      title="Click me!"
    >
      <div className="flex items-center gap-1.5">
        {/* Left Eye */}
        <div className="relative w-7 h-5 rounded-full bg-white flex items-center justify-center overflow-hidden shadow-inner">
          <div
            className={`w-3.5 h-3.5 rounded-full bg-black transition-transform duration-75 ease-out ${
              isBlinking ? 'scale-y-[0.1]' : ''
            }`}
            style={{
              transform: isBlinking
                ? 'scaleY(0.1)'
                : `translate(${pupilPos.left.x}px, ${pupilPos.left.y}px)`
            }}
          >
            {/* Pupil Glint */}
            <div className="w-1 h-1 rounded-full bg-white ml-0.5 mt-0.5"></div>
          </div>
        </div>

        {/* Right Eye */}
        <div className="relative w-7 h-5 rounded-full bg-white flex items-center justify-center overflow-hidden shadow-inner">
          <div
            className={`w-3.5 h-3.5 rounded-full bg-black transition-transform duration-75 ease-out ${
              isBlinking ? 'scale-y-[0.1]' : ''
            }`}
            style={{
              transform: isBlinking
                ? 'scaleY(0.1)'
                : `translate(${pupilPos.right.x}px, ${pupilPos.right.y}px)`
            }}
          >
            {/* Pupil Glint */}
            <div className="w-1 h-1 rounded-full bg-white ml-0.5 mt-0.5"></div>
          </div>
        </div>
      </div>

      <span className="text-[11px] font-bold tracking-wider uppercase text-neutral-300 group-hover:text-white transition-colors">
        Eyes on you
      </span>
    </div>
  );
}

