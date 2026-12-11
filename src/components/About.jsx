import React from 'react';
import { motion } from 'framer-motion';

export default function About({ data }) {
  const about = data?.about || {
    heading: "WHO AM I?",
    bio1: "I'm Abdulbasit, a videographer, 3D model designer and social media creative. I turn ideas into visual adrenaline: high-impact cinematography, surreal 3D worlds, and viral short-form systems built to dominate attention.",
    bio2: "Outside work, I dissect classic film cinematography, collect vintage camera glass, get lost in Blender render nodes, and promise myself I'll organize my hard drives. Eventually.",
    freelanceNote: "If you're looking for cookie-cutter corporate slideshows, I'm afraid you're out of luck. I'd prefer to keep my sanity intact. Unless your brand needs something ridiculously kinetic, visually unapologetic, and impossible to scroll past. Then write me."
  };

  return (
    <section id="about" className="py-20 sm:py-32 px-4 sm:px-8 border-b border-white/10 bg-black w-full max-w-full overflow-hidden">
      <div className="max-w-4xl mx-auto w-full text-center">
        {/* Section Heading - Centered uppercase bold display font matching the other sections */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 sm:mb-12"
        >
          <h2 className="text-xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold font-display text-white uppercase tracking-tight leading-[0.95] text-center">
            {about.heading || "WHO AM I?"}
          </h2>
        </motion.div>

        {/* Narrative Paragraphs - Centered reading column on pure black */}
        <div className="space-y-4 sm:space-y-6 text-neutral-300 text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-2xl sm:max-w-3xl mx-auto">
          <p>{about.bio1}</p>
          <p>{about.bio2}</p>
        </div>

        {/* Punchy Freelance Note - Large prominent text directly on black (no cards, no borders) */}
        <div className="mt-10 sm:mt-14 max-w-2xl sm:max-w-3xl mx-auto">
          <p className="text-lg sm:text-2xl md:text-3xl font-medium text-white text-center leading-snug sm:leading-relaxed">
            {about.freelanceNote}
          </p>
        </div>
      </div>
    </section>
  );
}
