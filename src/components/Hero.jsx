import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HeroPortrait from './HeroPortrait';
import { soundManager } from '../utils/audio';

const HERO_NOTES = [
  {
    id: 'judging-eyes',
    anchor: 'portrait',
    lines: ['AM JUDGING YOU', 'WITH MY EYES'],
    mobile: true,
    wrapperClass:
      'left-[2%] sm:left-[12%] md:left-[15%] lg:left-[17%] top-[44%] sm:top-[46%] -translate-y-1/2 items-start',
    rotateClass: '-rotate-6',
    arrowClass: 'ml-6 sm:ml-10 md:ml-12 lg:ml-14 -mt-0.5 w-7 sm:w-11 md:w-12 lg:w-14 h-auto',
    arrowViewBox: '0 0 64 30',
    arrowBody: 'M 4 5 Q 28 16 56 22',
    arrowHead: 'M 47 26 L 57 22 L 51 14',
  },
  {
    id: 'poke-eyes',
    anchor: 'portrait',
    lines: ['DID YOU KNOW YOU', 'CAN POKE MY EYES?'],
    mobile: true,
    wrapperClass:
      'right-[2%] sm:right-[11%] md:right-[14%] lg:right-[16%] top-[43%] sm:top-[45%] -translate-y-1/2 items-end',
    rotateClass: 'rotate-6',
    arrowClass: 'mr-6 sm:mr-10 md:mr-12 lg:mr-14 -mt-0.5 w-7 sm:w-11 md:w-12 lg:w-14 h-auto',
    arrowViewBox: '0 0 64 30',
    arrowBody: 'M 60 5 Q 36 16 8 22',
    arrowHead: 'M 17 26 L 7 22 L 13 14',
  },
  {
    id: 'visual-appeal',
    anchor: 'header',
    arrowPosition: 'top',
    lines: ['YES, VISUAL APPEAL', 'ON INSTAGRAM'],
    href: 'https://www.instagram.com/visual_appeal_/',
    mobile: true,
    wrapperClass: 'top-[52px] sm:top-[60px] md:top-[66px] right-4 sm:right-8 items-end',
    rotateClass: '-rotate-3',
    arrowClass: 'mr-1 sm:mr-1.5 mb-0.5 w-8 sm:w-10 md:w-12 h-auto',
    arrowViewBox: '0 0 56 38',
    arrowBody: 'M 8 34 Q 30 28 46 6',
    arrowHead: 'M 37 10 L 46 5 L 49 15',
  },
  {
    id: 'know-me',
    anchor: 'portrait',
    lines: ['IF YOU KNOW ME,', 'YOU KNOW I AM'],
    mobile: false,
    wrapperClass:
      'left-[4%] sm:left-[10%] md:left-[14%] lg:left-[18%] -bottom-11 sm:-bottom-12 md:-bottom-14 items-start',
    rotateClass: '-rotate-6',
    arrowClass: 'ml-10 sm:ml-14 -mt-1.5 w-9 sm:w-11 md:w-12 h-auto',
    arrowViewBox: '0 0 58 32',
    arrowBody: 'M 6 26 Q 26 20 48 6',
    arrowHead: 'M 39 5 L 49 6 L 45 15',
  },
  {
    id: 'ask-clients',
    anchor: 'portrait',
    lines: ['YOU CAN ASK', 'MY CLIENTS'],
    mobile: false,
    wrapperClass:
      'right-[4%] sm:right-[10%] md:right-[14%] lg:right-[18%] -bottom-11 sm:-bottom-12 md:-bottom-14 items-end',
    rotateClass: 'rotate-6',
    arrowClass: 'mr-10 sm:mr-14 -mt-1.5 w-9 sm:w-11 md:w-12 h-auto',
    arrowViewBox: '0 0 58 32',
    arrowBody: 'M 52 26 Q 32 20 10 6',
    arrowHead: 'M 19 5 L 9 6 L 13 15',
  },
];

export default function Hero({ data, embedded = false }) {
  const [activeNoteIndex, setActiveNoteIndex] = useState(-1);
  const [isMobile, setIsMobile] = useState(false);
  const isPausedRef = useRef(false);

  const instagramUrl =
    data?.creator?.socials?.instagram || 'https://www.instagram.com/visual_appeal_/';

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Sequential cycle: one handwritten note draws in, holds briefly, fades out, then moves to next
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) {
      setActiveNoteIndex(0);
      return;
    }

    const sequence = isMobile ? [0, 1, 2] : [0, 1, 2, 3, 4];
    let step = 0;
    let timerId;
    let cancelled = false;

    const schedule = (fn, ms) => {
      timerId = setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
    };

    const showNext = () => {
      if (isPausedRef.current) {
        schedule(showNext, 250);
        return;
      }
      setActiveNoteIndex(sequence[step]);
      // Hold visible ~2.4s (draw + read time), then hide cleanly
      schedule(hideCurrent, 2500);
    };

    const hideCurrent = () => {
      if (isPausedRef.current) {
        schedule(hideCurrent, 250);
        return;
      }
      setActiveNoteIndex(-1);
      step = (step + 1) % sequence.length;
      // Pause ~550ms cleanly blank before drawing next note
      schedule(showNext, 550);
    };

    // Start cleanly after initial page reveal
    schedule(showNext, 1200);

    return () => {
      cancelled = true;
      clearTimeout(timerId);
    };
  }, [isMobile]);

  const handleWorkWithMe = () => {
    soundManager.playClick();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const activeNote = activeNoteIndex >= 0 ? HERO_NOTES[activeNoteIndex] : null;
  const activeHeaderNote = activeNote?.anchor === 'header' ? activeNote : null;
  const activePortraitNote = activeNote && activeNote.anchor !== 'header' ? activeNote : null;

  const renderNoteContent = (note) => {
    const textClass =
      'jr-handwritten text-[clamp(10px,2.8vw,12px)] sm:text-[clamp(12px,1.7vw,15px)] md:text-[clamp(14px,1.45vw,17px)] font-bold tracking-wide uppercase leading-[1.02] text-center drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]';

    const labelElement = note.href ? (
      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => soundManager.playClick()}
        onMouseEnter={() => {
          isPausedRef.current = true;
        }}
        onMouseLeave={() => {
          isPausedRef.current = false;
        }}
        className={`group flex flex-col items-center ${note.rotateClass} cursor-pointer`}
      >
        <span
          className={`${textClass} text-white/95 group-hover:text-white underline decoration-white/40 underline-offset-4`}
        >
          {note.lines.map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < note.lines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </span>
      </a>
    ) : (
      <span className={`${textClass} text-white/90 ${note.rotateClass}`}>
        {note.lines.map((line, i) => (
          <React.Fragment key={i}>
            {line}
            {i < note.lines.length - 1 && <br />}
          </React.Fragment>
        ))}
      </span>
    );

    const arrowElement = (
      <svg
        width="58"
        height="32"
        viewBox={note.arrowViewBox}
        fill="none"
        aria-hidden="true"
        className={`text-white/85 ${note.arrowClass} overflow-visible drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]`}
      >
        <path
          d={note.arrowBody}
          pathLength="1"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          fill="none"
          className="jr-note-draw"
          style={{ animationDelay: '0.12s' }}
        />
        <path
          d={note.arrowHead}
          pathLength="1"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          className="jr-note-draw"
          style={{ animationDelay: '0.45s' }}
        />
      </svg>
    );

    return (
      <motion.div
        key={note.id}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.36, ease: 'easeOut' }}
        className={`absolute ${note.wrapperClass} z-30 flex flex-col ${
          note.href ? 'pointer-events-auto' : 'pointer-events-none'
        } select-none`}
      >
        {note.arrowPosition === 'top' ? (
          <>
            {arrowElement}
            {labelElement}
          </>
        ) : (
          <>
            {labelElement}
            {arrowElement}
          </>
        )}
      </motion.div>
    );
  };

  return (
    <section
      id="intro"
      className={`relative ${
        embedded ? 'h-full' : 'min-h-[100svh]'
      } w-full max-w-full overflow-hidden flex flex-col justify-center items-center pt-20 sm:pt-20 pb-6 sm:pb-8 px-4 sm:px-8 bg-[#121212]`}
    >
      {/* Header-anchored Handwritten Note (matches Navbar container width so arrow targets IG icon) */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-30">
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-8">
          <AnimatePresence mode="wait">
            {activeHeaderNote && renderNoteContent(activeHeaderNote)}
          </AnimatePresence>
        </div>
      </div>

      {/* Reference Hero Composition Stage */}
      <div
        className="relative max-w-[1100px] w-full mx-auto flex flex-col items-center justify-center text-center z-10"
        data-active-note={activeNoteIndex}
      >
        {/* Top Overlapping Headline: CREATIVE / VISIONARY */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 flex flex-col items-center select-none pointer-events-none -mb-4 sm:-mb-6 md:-mb-8"
        >
          <h1 className="jr-hero-display text-white text-[clamp(2.45rem,11vw,3.4rem)] sm:text-[clamp(3.0rem,5.8vw,4.7rem)] tracking-[-0.01em] drop-shadow-[0_4px_18px_rgba(0,0,0,0.6)]">
            <span className="block">CREATIVE</span>
            <span className="block">VISIONARY</span>
          </h1>
        </motion.div>

        {/* Interactive Portrait Strip + Portrait-anchored Handwritten Notes */}
        <div className="relative w-full max-w-[1000px] mx-auto flex items-center justify-center z-10">
          <HeroPortrait
            faceCutoutSrc={
              data?.creator?.portraitEyeholes || '/images/abdulbasit-face-cutout.png'
            }
            closedSrc={
              data?.creator?.portraitClosedNoBg || '/images/abdulbasit-closed-nobg.png'
            }
          />

          {/* Sequential Handwritten Notes (Come & go one at a time) */}
          <AnimatePresence mode="wait">
            {activePortraitNote && renderNoteContent(activePortraitNote)}
          </AnimatePresence>
        </div>

        {/* Bottom Overlapping Headline: ANNOYINGLY / EFFECTIVE */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 flex flex-col items-center select-none pointer-events-none -mt-4 sm:-mt-6 md:-mt-8"
        >
          <h2 className="jr-hero-display text-white text-[clamp(2.45rem,11vw,3.4rem)] sm:text-[clamp(3.0rem,5.8vw,4.7rem)] tracking-[-0.01em] drop-shadow-[0_4px_18px_rgba(0,0,0,0.6)]">
            <span className="block">ANNOYINGLY</span>
            <span className="block">EFFECTIVE</span>
          </h2>
        </motion.div>

        {/* Reference CTA Button: Work with me */}
        <div className="relative z-30 mt-6 sm:mt-6 md:mt-7">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleWorkWithMe}
            className="inline-flex items-center justify-center w-[210px] sm:w-[228px] h-[43px] rounded-[8px] bg-white text-[#121212] font-semibold text-sm tracking-normal hover:bg-neutral-200 transition-colors shadow-[0_6px_24px_rgba(0,0,0,0.5)] cursor-pointer select-none"
          >
            Work with me
          </motion.button>
        </div>
      </div>
    </section>
  );
}
