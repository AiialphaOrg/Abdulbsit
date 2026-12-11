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
    <section id="skills" className="relative py-20 sm:py-28 px-4 sm:px-8 border-b border-white/10 bg-black w-full max-w-full overflow-hidden">
      <div className="max-w-5xl mx-auto w-full">
        {/* Section Heading & Handwritten Sticky Note - Scaled down & refined */}
        <div className="relative text-center mb-12 sm:mb-16">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold font-display text-white uppercase tracking-tight leading-[1.1] text-center max-w-full mx-auto">
            <span className="block whitespace-normal sm:whitespace-nowrap">THINGS I KEEP</span>
            <span className="block whitespace-normal sm:whitespace-nowrap">GETTING HIRED FOR.</span>
          </h2>

          {/* Signature Rotated Handwritten Sticky Note */}
          <div className="inline-block sm:absolute -top-3 right-2 md:right-4 mt-3 sm:mt-0 transform -rotate-6 sm:-rotate-12 bg-yellow-200 text-yellow-950 font-bold px-3 sm:px-4 py-1 sm:py-1.5 rounded-sm shadow-xl border border-yellow-300 pointer-events-none select-none z-10">
            <span className="jr-handwritten text-sm sm:text-lg block leading-none">
              Yes, I do all of them! 🎬
            </span>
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
              {/* Left Column (50% on Desktop / Centered Title on Mobile) - Smaller refined font */}
              <div className="w-full text-center md:text-left">
                <h3 className="font-display font-bold text-base sm:text-lg md:text-base lg:text-lg xl:text-xl text-white tracking-normal uppercase group-hover:text-neutral-100 transition-colors">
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