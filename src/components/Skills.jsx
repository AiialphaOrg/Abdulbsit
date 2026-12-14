import React from 'react';
import { motion } from 'framer-motion';
import { soundManager } from '../utils/audio';

export default function Skills({ data }) {
  const items = data.skillsList || [
    {
      title: "VIDEOGRAPHY & CINEMATOGRAPHY",
      condition: 'When phone footage isn\'t cutting it anymore.'
    },
    {
      title: "3D MODELING & CGI",
      condition: "When reality doesn't have the polygon count you need."
    },
    {
      title: "SOCIAL MEDIA & VIRAL FORMATS",
      condition: "When your content gets scrolled past in 0.3 seconds."
    },
    {
      title: "COLOR GRADING & LOOK DEV",
      condition: "When you need that 35mm film mood without buying film stock."
    },
    {
      title: "MOTION DESIGN & SOUND SYNC",
      condition: "When the cut needs to hit exactly on the beat drop."
    },
    {
      title: "AI WORKFLOWS & 3D GENERATIVE",
      condition: "When repetitive work starts stealing creative time."
    }
  ];

  return (
    <section id="skills" className="relative py-20 sm:py-28 px-4 sm:px-8 bg-[#121212] w-full max-w-full overflow-hidden">
      <div className="max-w-5xl mx-auto w-full">
        {/* Section Heading & Monochrome Handwritten Note */}
        <div className="relative text-center mb-12 sm:mb-16">
          <h2 className="jr-display text-white text-center max-w-full mx-auto">
            <span className="block whitespace-normal sm:whitespace-nowrap">THINGS I KEEP</span>
            <span className="block whitespace-normal sm:whitespace-nowrap">GETTING HIRED FOR.</span>
          </h2>

          {/* Monochrome Handwritten Annotation + Draw-In Curved Arrow */}
          <div className="inline-flex flex-col items-center sm:items-end sm:absolute sm:top-2 sm:right-2 md:right-6 mt-4 sm:mt-0 pointer-events-none select-none z-10">
            <span className="jr-handwritten text-white/90 text-[clamp(13px,3vw,15px)] sm:text-[clamp(14px,1.45vw,17px)] font-bold tracking-wide rotate-6 uppercase leading-[1.02] text-center drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              YES, I DO<br />ALL OF THEM.
            </span>
            <svg
              width="52"
              height="32"
              viewBox="0 0 56 34"
              fill="none"
              aria-hidden="true"
              className="hidden sm:block text-white/85 mr-10 -mt-0.5 w-10 h-auto overflow-visible"
            >
              <path
                d="M 48 4 Q 30 14 10 28"
                pathLength="1"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                fill="none"
                className="jr-note-draw"
                style={{ animationDelay: '0.15s' }}
              />
              <path
                d="M 20 27 L 9 29 L 13 19"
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
          </div>
        </div>

        {/* Responsive Layout: True 50/50 Half & Half on Desktop, Centered Stacked List on Mobile */}
        <div className="border-t border-b border-white/15 divide-y divide-white/15">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              onMouseEnter={() => soundManager.playClick()}
              className="py-7 sm:py-8 md:py-6 px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 md:items-center gap-3 md:gap-8 hover:bg-white/[0.03] transition-colors group cursor-default text-center md:text-left"
            >
              {/* Left Column (50% on Desktop / Centered Title on Mobile) */}
              <div className="w-full text-center md:text-left">
                <h3 className="font-display font-extrabold text-xl sm:text-2xl tracking-wide text-white uppercase group-hover:text-neutral-100 transition-colors">
                  {item.title}
                </h3>
              </div>

              {/* Right Column (50% on Desktop / Centered Condition on Mobile) */}
              <div className="w-full text-center md:text-right">
                <p className="text-sm sm:text-base md:text-sm lg:text-base text-neutral-300 font-normal group-hover:text-white transition-colors leading-relaxed">
                  {item.condition}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}