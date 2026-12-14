import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

// Sequential client quotes positioned around the central headline (mobile & desktop)
const CLIENT_QUOTES = [
  {
    id: 1,
    lines: ['WE NEED IT', 'BY TOMORROW.', 'OBVIOUSLY.'],
    mobilePos: 'left-[4%] -top-24 items-start',
    desktopPos: 'sm:left-[2%] md:left-[4%] sm:-top-24 sm:items-start',
    rotateClass: '-rotate-6',
    arrowPosition: 'bottom',
    arrowClass: 'ml-12 -mt-0.5 w-10 sm:w-12 h-auto',
    arrowViewBox: '0 0 56 38',
    arrowBody: 'M 8 4 Q 26 12 46 32',
    arrowHead: 'M 36 30 L 47 33 L 44 22',
  },
  {
    id: 2,
    lines: ['MY WIFE THINKS', 'THE RED SHOULD', 'BE HAPPIER.'],
    mobilePos: 'right-[4%] -top-24 items-end',
    desktopPos: 'sm:right-[2%] md:right-[4%] sm:-top-24 sm:items-end',
    rotateClass: 'rotate-6',
    arrowPosition: 'bottom',
    arrowClass: 'mr-12 -mt-0.5 w-10 sm:w-12 h-auto',
    arrowViewBox: '0 0 56 38',
    arrowBody: 'M 48 4 Q 30 12 10 32',
    arrowHead: 'M 20 30 L 9 33 L 12 22',
  },
  {
    id: 3,
    lines: ['FINAL.', 'FINAL V2.', 'FINAL V2 FINAL.'],
    mobilePos: 'left-[4%] -bottom-24 items-start',
    desktopPos: 'sm:left-[3%] md:left-[6%] sm:-bottom-24 sm:items-start',
    rotateClass: '-rotate-6',
    arrowPosition: 'top',
    arrowClass: 'ml-14 mb-0.5 w-10 sm:w-12 h-auto',
    arrowViewBox: '0 0 56 36',
    arrowBody: 'M 8 32 Q 26 24 46 6',
    arrowHead: 'M 36 7 L 47 5 L 43 16',
  },
  {
    id: 4,
    lines: ['WAIT, THIS', "WASN'T IN", 'THE BRIEF.'],
    mobilePos: 'right-[4%] -bottom-24 items-end',
    desktopPos: 'sm:right-[3%] md:right-[6%] sm:-bottom-24 sm:items-end',
    rotateClass: 'rotate-6',
    arrowPosition: 'top',
    arrowClass: 'mr-14 mb-0.5 w-10 sm:w-12 h-auto',
    arrowViewBox: '0 0 56 36',
    arrowBody: 'M 48 32 Q 30 24 10 6',
    arrowHead: 'M 20 7 L 9 5 L 13 16',
  },
  {
    id: 5,
    lines: ['CAN YOU MAKE IT POP?', 'AND RENDER IN 8K.'],
    mobilePos: 'left-1/2 -translate-x-1/2 -top-20 items-center',
    desktopPos: 'sm:left-[8%] md:left-[12%] sm:translate-x-0 sm:-top-20 sm:items-start',
    rotateClass: '-rotate-3',
    arrowPosition: 'bottom',
    arrowClass: 'mt-0.5 w-10 sm:w-12 h-auto',
    arrowViewBox: '0 0 56 34',
    arrowBody: 'M 10 4 Q 26 14 44 28',
    arrowHead: 'M 34 27 L 45 29 L 41 19',
  },
  {
    id: 6,
    lines: ['NO, WHATSAPP IS NOT', 'THE MASTER 4K FILE.'],
    mobilePos: 'left-1/2 -translate-x-1/2 -bottom-20 items-center',
    desktopPos: 'sm:left-auto sm:translate-x-0 sm:right-[6%] md:right-[10%] sm:-bottom-20 sm:items-end',
    rotateClass: 'rotate-3',
    arrowPosition: 'top',
    arrowClass: 'mb-0.5 w-10 sm:w-12 h-auto',
    arrowViewBox: '0 0 56 34',
    arrowBody: 'M 46 30 Q 28 20 12 6',
    arrowHead: 'M 22 7 L 11 5 L 15 15',
  },
];

export default function Manifesto({ embedded = false, isActive = true }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(
    prefersReducedMotion ? 0 : -1
  );

  // Sequential cycle gated on isActive: starts cleanly as Section 2 transitions into view
  useEffect(() => {
    if (prefersReducedMotion) {
      setActiveQuoteIndex(0);
      return undefined;
    }

    if (!isActive) {
      setActiveQuoteIndex(-1);
      return undefined;
    }

    let step = 0;
    let timerId;
    let cancelled = false;

    const schedule = (fn, ms) => {
      timerId = setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
    };

    const showNext = () => {
      setActiveQuoteIndex(step);
      step = (step + 1) % CLIENT_QUOTES.length;
      schedule(hideCurrent, 2600);
    };

    const hideCurrent = () => {
      setActiveQuoteIndex(-1);
      schedule(showNext, 400);
    };

    schedule(showNext, 280);

    return () => {
      cancelled = true;
      clearTimeout(timerId);
    };
  }, [isActive, prefersReducedMotion]);

  const activeQuote =
    activeQuoteIndex >= 0 ? CLIENT_QUOTES[activeQuoteIndex] : null;

  return (
    <section
      id={embedded ? undefined : 'experience'}
      className={
        embedded
          ? 'relative h-full w-full max-w-full overflow-hidden flex items-center justify-center px-4 sm:px-8 bg-transparent'
          : 'relative min-h-[70svh] sm:min-h-[80svh] py-20 bg-[#121212] w-full max-w-full overflow-hidden flex items-center justify-center px-4 sm:px-8'
      }
    >
      <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center select-none">
        {/* Centered Condensed Display Headline */}
        <h2 className="jr-display text-white select-none w-full text-center">
          <span className="hidden sm:block leading-[0.82]">
            <span className="block whitespace-nowrap">+6 YEARS OF</span>
            <span className="block whitespace-nowrap">SOLVING PROBLEMS</span>
            <span className="block whitespace-nowrap">I DIDN’T CREATE.</span>
          </span>
          <span className="block sm:hidden leading-[0.86]">
            <span className="block">+6 YEARS</span>
            <span className="block">OF SOLVING</span>
            <span className="block">PROBLEMS</span>
            <span className="block">I DIDN’T</span>
            <span className="block">CREATE.</span>
          </span>
        </h2>

        {/* Sequential Handwritten Annotations & Draw-In Curved Arrows */}
        <AnimatePresence mode="wait">
          {activeQuote && (
            <motion.div
              key={activeQuote.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.34, ease: 'easeOut' }}
              className={`absolute ${activeQuote.mobilePos} ${activeQuote.desktopPos} z-20 flex flex-col pointer-events-none select-none`}
            >
              {activeQuote.arrowPosition === 'top' && (
                <svg
                  width="56"
                  height="36"
                  viewBox={activeQuote.arrowViewBox}
                  fill="none"
                  aria-hidden="true"
                  className={`text-white/85 ${activeQuote.arrowClass} overflow-visible drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]`}
                >
                  <path
                    d={activeQuote.arrowBody}
                    pathLength="1"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                    className="jr-note-draw"
                    style={{ animationDelay: '0.1s' }}
                  />
                  <path
                    d={activeQuote.arrowHead}
                    pathLength="1"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                    className="jr-note-draw"
                    style={{ animationDelay: '0.42s' }}
                  />
                </svg>
              )}

              <span
                className={`jr-handwritten text-white/95 text-[clamp(12px,3.2vw,14px)] sm:text-[clamp(14px,1.5vw,18px)] font-bold tracking-wide ${activeQuote.rotateClass} uppercase leading-[1.02] text-center drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]`}
              >
                {activeQuote.lines.map((line, idx) => (
                  <React.Fragment key={idx}>
                    {line}
                    {idx < activeQuote.lines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </span>

              {activeQuote.arrowPosition === 'bottom' && (
                <svg
                  width="56"
                  height="38"
                  viewBox={activeQuote.arrowViewBox}
                  fill="none"
                  aria-hidden="true"
                  className={`text-white/85 ${activeQuote.arrowClass} overflow-visible drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]`}
                >
                  <path
                    d={activeQuote.arrowBody}
                    pathLength="1"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                    className="jr-note-draw"
                    style={{ animationDelay: '0.1s' }}
                  />
                  <path
                    d={activeQuote.arrowHead}
                    pathLength="1"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                    className="jr-note-draw"
                    style={{ animationDelay: '0.42s' }}
                  />
                </svg>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
