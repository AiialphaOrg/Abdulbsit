import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundManager } from '../utils/audio';

const CLIENT_NOTES = [
  {
    id: 'real-brands',
    lines: ['YES, REAL BRANDS.'],
    posClass: 'left-[4%] md:left-[10%] top-0 items-start',
    rotateClass: '-rotate-6',
    arrowClass: 'ml-12 -mt-0.5 w-10 h-auto',
    arrowViewBox: '0 0 56 34',
    arrowBody: 'M 8 4 Q 26 14 46 28',
    arrowHead: 'M 36 27 L 47 29 L 43 19',
  },
  {
    id: 'not-mockups',
    lines: ['NOT JUST', 'MOCKUPS.'],
    posClass: 'right-[4%] md:right-[10%] top-0 items-end',
    rotateClass: 'rotate-6',
    arrowClass: 'mr-12 -mt-0.5 w-10 h-auto',
    arrowViewBox: '0 0 56 34',
    arrowBody: 'M 48 4 Q 30 14 10 28',
    arrowHead: 'M 20 27 L 9 29 L 13 19',
  },
  {
    id: 'survived-revisions',
    arrowPosition: 'top',
    lines: ['SURVIVED EVERY', 'REVISION.'],
    posClass: 'left-[8%] md:left-[14%] -bottom-16 items-start',
    rotateClass: '-rotate-6',
    arrowClass: 'ml-12 mb-0.5 w-10 h-auto',
    arrowViewBox: '0 0 56 34',
    arrowBody: 'M 8 28 Q 26 18 46 4',
    arrowHead: 'M 36 5 L 47 3 L 43 13',
  },
];

function renderClientWordmark(client) {
  const key = (client?.name || client?.label || '').toLowerCase();

  if (key.includes('l&z') || key.includes('yoghurt')) {
    return (
      <div className="flex flex-col items-center leading-none">
        <span className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
          L&amp;Z
        </span>
        <span className="text-[9px] font-sans font-bold tracking-[0.28em] uppercase opacity-75 mt-0.5">
          YOGHURT
        </span>
      </div>
    );
  }

  if (key.includes('dangote')) {
    return (
      <span className="font-serif font-black text-xl sm:text-2xl tracking-[0.14em] uppercase">
        DANGOTE
      </span>
    );
  }

  if (key.includes('paystack')) {
    return (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 shrink-0" aria-hidden="true">
          <rect x="2" y="3" width="16" height="3" rx="1" />
          <rect x="2" y="8.5" width="12" height="3" rx="1" />
          <rect x="2" y="14" width="8" height="3" rx="1" />
        </svg>
        <span className="font-sans font-bold text-xl sm:text-2xl tracking-tight lowercase">
          paystack
        </span>
      </div>
    );
  }

  if (key.includes('flutterwave')) {
    return (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 22 22" fill="currentColor" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M3 14C6 7 11 5 18 7C14 11 10 14 3 14Z" />
          <path d="M5 18C8 13 13 11 19 13C15 16 11 18 5 18Z" opacity="0.7" />
        </svg>
        <span className="font-sans font-semibold text-xl sm:text-2xl tracking-tight lowercase">
          flutterwave
        </span>
      </div>
    );
  }

  if (key.includes('moniepoint')) {
    return (
      <div className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-current shrink-0" />
        <span className="font-sans font-extrabold text-xl sm:text-2xl tracking-tight">
          Moniepoint
        </span>
      </div>
    );
  }

  if (key.includes('piggyvest')) {
    return (
      <span className="font-sans font-extrabold text-xl sm:text-2xl tracking-tight">
        PiggyVest
      </span>
    );
  }

  if (key.includes('opay')) {
    return (
      <div className="flex items-center gap-1">
        <svg viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="3.2" className="w-5 h-5 shrink-0" aria-hidden="true">
          <circle cx="11" cy="11" r="7.5" />
        </svg>
        <span className="font-sans font-black text-xl sm:text-2xl tracking-tight">
          Pay
        </span>
      </div>
    );
  }

  if (key.includes('kuda')) {
    return (
      <span className="font-sans font-black text-2xl sm:text-3xl tracking-tight lowercase">
        kuda.
      </span>
    );
  }

  return (
    <span className="font-display font-extrabold text-2xl sm:text-3xl tracking-wide uppercase">
      {client?.label || client?.name}
    </span>
  );
}

export default function Clients({ data }) {
  const clients = data?.clients || [];
  const [activeNoteIndex, setActiveNoteIndex] = useState(-1);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) {
      setActiveNoteIndex(0);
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
      setActiveNoteIndex(step);
      step = (step + 1) % CLIENT_NOTES.length;
      schedule(hideCurrent, 2700);
    };

    const hideCurrent = () => {
      setActiveNoteIndex(-1);
      schedule(showNext, 550);
    };

    schedule(showNext, 900);

    return () => {
      cancelled = true;
      clearTimeout(timerId);
    };
  }, []);

  const activeNote = activeNoteIndex >= 0 ? CLIENT_NOTES[activeNoteIndex] : null;

  return (
    <section
      id="clients"
      className="py-20 sm:py-28 md:py-32 px-4 sm:px-8 bg-[#121212] w-full max-w-full overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Heading + Sequential Handwritten Notes matching jorgerieraflores.com */}
        <div className="relative max-w-4xl mx-auto flex flex-col items-center justify-center">
          <h2 className="jr-display text-white text-center select-none">
            <span className="block whitespace-nowrap">SOME OF MY</span>
            <span className="block whitespace-nowrap">CLIENTS.</span>
          </h2>

          <AnimatePresence mode="wait">
            {activeNote && (
              <motion.div
                key={activeNote.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.34, ease: 'easeOut' }}
                className={`hidden sm:flex flex-col absolute ${activeNote.posClass} z-20 pointer-events-none select-none`}
              >
                {activeNote.arrowPosition === 'top' && (
                  <svg
                    width="56"
                    height="34"
                    viewBox={activeNote.arrowViewBox}
                    fill="none"
                    aria-hidden="true"
                    className={`text-white/85 ${activeNote.arrowClass} overflow-visible`}
                  >
                    <path
                      d={activeNote.arrowBody}
                      pathLength="1"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      fill="none"
                      className="jr-note-draw"
                      style={{ animationDelay: '0.1s' }}
                    />
                    <path
                      d={activeNote.arrowHead}
                      pathLength="1"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                      className="jr-note-draw"
                      style={{ animationDelay: '0.42s' }}
                    />
                  </svg>
                )}
                <span
                  className={`jr-handwritten text-white/90 text-[clamp(14px,1.45vw,17px)] font-bold tracking-wide ${activeNote.rotateClass} uppercase leading-[1.02] text-center drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]`}
                >
                  {activeNote.lines.map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < activeNote.lines.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </span>
                {activeNote.arrowPosition !== 'top' && (
                  <svg
                    width="56"
                    height="34"
                    viewBox={activeNote.arrowViewBox}
                    fill="none"
                    aria-hidden="true"
                    className={`text-white/85 ${activeNote.arrowClass} overflow-visible`}
                  >
                    <path
                      d={activeNote.arrowBody}
                      pathLength="1"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      fill="none"
                      className="jr-note-draw"
                      style={{ animationDelay: '0.1s' }}
                    />
                    <path
                      d={activeNote.arrowHead}
                      pathLength="1"
                      stroke="currentColor"
                      strokeWidth="1.9"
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

        {/* Borderless Monochrome Client Wordmarks Grid with Staggered Skew Reveal */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8 sm:gap-x-10 sm:gap-y-12 max-w-5xl mx-auto mt-14 sm:mt-20 items-center justify-items-center">
          {clients.map((client, idx) => (
            <motion.div
              key={client.name || idx}
              initial={{
                opacity: 0,
                y: 28 + (idx % 3) * 7,
                scale: 0.84,
                skewY: idx % 2 === 0 ? -1.5 : 1.5,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
                skewY: 0,
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.055,
                ease: [0.16, 1, 0.3, 1],
              }}
              onMouseEnter={() => soundManager.playClick()}
              title={client.sub || client.name}
              className="flex items-center justify-center min-h-[64px] w-full text-white/75 hover:text-white hover:scale-105 transition-all duration-300 select-none text-center cursor-default px-2"
            >
              {renderClientWordmark(client)}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
