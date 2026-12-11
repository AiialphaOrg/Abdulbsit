import React from 'react';
import { motion } from 'framer-motion';
import { soundManager } from '../utils/audio';

export default function Clients({ data }) {
  return (
    <section id="clients" className="py-14 sm:py-24 px-4 sm:px-8 border-b border-white/10 bg-neutral-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <div className="text-xs font-mono tracking-widest text-neutral-400 uppercase mb-2">
            Brands & Collaborations
          </div>
          <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white uppercase font-display">
            Some of my clients.
          </h2>
        </div>

        {/* Client Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">
          {data.clients.map((client, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              onMouseEnter={() => soundManager.playClick()}
              className="h-24 sm:h-30 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/25 flex flex-col items-center justify-center p-3 sm:p-4 transition-all duration-300 group select-none text-center cursor-default"
            >
              <span className="text-sm sm:text-base md:text-xl font-black tracking-wider text-neutral-300 group-hover:text-white group-hover:scale-105 transition-all duration-300 font-display">
                {client.label}
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono tracking-wider text-neutral-400 uppercase mt-1 group-hover:text-emerald-400 transition-colors">
                {client.sub}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
