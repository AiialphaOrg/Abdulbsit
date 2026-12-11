import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { soundManager } from '../utils/audio';

// Authentic client quotes matching Jorge Riera's reference images
const clientQuotes = [
  {
    id: 1,
    lines: ["WE NEED IT", "BY TOMORROW.", "OBVIOUSLY."],
    rotation: -4,
    xOffset: 25, // px relative to center
    arrowCurvature: "left"
  },
  {
    id: 2,
    lines: ["MY WIFE THINKS", "THE RED SHOULD", "BE HAPPIER."],
    rotation: 5,
    xOffset: 45,
    arrowCurvature: "right"
  },
  {
    id: 3,
    lines: ["FINAL.", "FINAL V2.", "FINAL V2 FINAL."],
    rotation: -5,
    xOffset: -30,
    arrowCurvature: "left"
  },
  {
    id: 4,
    lines: ["WAIT, THIS", "WASN'T IN", "THE BRIEF."],
    rotation: -4,
    xOffset: 35,
    arrowCurvature: "left"
  },
  {
    id: 5,
    lines: ["CAN YOU MAKE IT POP?", "AND RENDER IN 8K."],
    rotation: 5,
    xOffset: 25,
    arrowCurvature: "right"
  },
  {
    id: 6,
    lines: ["NO, WHATSAPP IS NOT", "THE MASTER 4K FILE."],
    rotation: 4,
    xOffset: -35,
    arrowCurvature: "right"
  }
];

export default function Manifesto({ data }) {
  const containerRef = useRef(null);
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Track scroll position through the section to cycle quotes
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Switch quotes as user scrolls through the section
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      if (latest > 0.02 && latest < 0.98) {
        const index = Math.min(
          Math.floor(latest * clientQuotes.length),
          clientQuotes.length - 1
        );
        setCurrentQuoteIndex((prev) => {
          if (prev !== index) {
            soundManager.playClick();
            return index;
          }
          return prev;
        });
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  // Gentle auto-cycle when resting
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentQuoteIndex((prev) => (prev + 1) % clientQuotes.length);
    }, 3200);

    return () => clearInterval(timer);
  }, []);

  const activeQuote = clientQuotes[currentQuoteIndex];

  // Calculate safe xOffset so annotations stay centered and never run off mobile screens
  const safeXOffset = isMobile
    ? Math.sign(activeQuote.xOffset) * Math.min(Math.abs(activeQuote.xOffset), 12)
    : activeQuote.xOffset;
  const safeRotation = isMobile ? activeQuote.rotation * 0.7 : activeQuote.rotation;

  return (
    <section
      ref={containerRef}
      id="experience"
      className="relative min-h-[130vh] sm:min-h-[160vh] bg-black w-full max-w-full overflow-hidden"
    >
      {/* Sticky Fullscreen Center Scene */}
      <div className="sticky top-0 h-[100svh] min-h-[480px] w-full max-w-full flex items-center justify-center px-4 sm:px-8 overflow-hidden">
        {/* Pure Center Composition: Note + Arrow on Top, Headline in the Center */}
        <div className="relative w-full max-w-5xl mx-auto flex flex-col items-center justify-center text-center select-none">
          {/* Animated Handwritten Annotation & Hand-drawn Sketched Curved Arrow */}
          <div className="relative h-20 sm:h-24 w-full flex flex-col items-center justify-end mb-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeQuote.id}
                initial={{ opacity: 0, y: 10, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.92 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                style={{
                  transform: `translateX(${safeXOffset}px) rotate(${safeRotation}deg)`
                }}
                className="flex flex-col items-center pointer-events-none"
              >
                {/* Handwritten Text */}
                <div className="jr-handwritten text-xs sm:text-sm md:text-base font-bold text-white tracking-wider leading-tight text-center">
                  {activeQuote.lines.map((line, idx) => (
                    <div key={idx}>{line}</div>
                  ))}
                </div>

                {/* Hand-drawn Sketched Curved Arrow pointing down to headline */}
                <div className="mt-1">
                  {activeQuote.arrowCurvature === "left" ? (
                    <svg
                      width="38"
                      height="40"
                      viewBox="0 0 42 44"
                      fill="none"
                      className="text-white overflow-visible sm:w-[42px] sm:h-[44px]"
                    >
                      <path
                        d="M 34 2 C 30 18 20 30 4 38"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <path
                        d="M 1 32 L 4 38 L 11 36"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                    </svg>
                  ) : (
                    <svg
                      width="38"
                      height="40"
                      viewBox="0 0 42 44"
                      fill="none"
                      className="text-white overflow-visible sm:w-[42px] sm:h-[44px]"
                    >
                      <path
                        d="M 8 2 C 12 18 22 30 38 38"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <path
                        d="M 31 36 L 38 38 L 41 32"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                    </svg>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Fixed Centered Headline - Guaranteed Perfectly Centered on Mobile & Desktop */}
          <h2 className="jr-display text-white tracking-tight leading-[0.98] sm:leading-[0.88] uppercase select-none w-full text-center flex flex-col items-center justify-center mx-auto">
            <span className="block text-center whitespace-normal sm:whitespace-nowrap">+6 YEARS OF</span>
            <span className="block text-center whitespace-normal sm:whitespace-nowrap">SOLVING PROBLEMS</span>
            <span className="block text-center whitespace-normal sm:whitespace-nowrap">I DIDN’T CREATE.</span>
          </h2>
        </div>
      </div>
    </section>
  );
}