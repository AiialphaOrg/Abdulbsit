import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import Hero from './Hero';
import Manifesto from './Manifesto';

export default function HeroManifestoStage({ data }) {
  const stageRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [isManifestoActive, setIsManifestoActive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.25,
  });

  // Layer 1 — Hero Exit (0.00 -> 0.50)
  const heroScale = useTransform(smoothProgress, [0, 0.5], [1, 0.82]);
  const heroY = useTransform(smoothProgress, [0, 0.5], [0, -34]);
  const heroOpacity = useTransform(smoothProgress, [0.06, 0.46], [1, 0]);

  // Layer 2 — Section 2 Depth Arrival (0.30 -> 0.72)
  const manifestoScale = useTransform(smoothProgress, [0.3, 0.72], [1.24, 1]);
  const manifestoY = useTransform(smoothProgress, [0.3, 0.72], [26, 0]);
  const manifestoOpacity = useTransform(smoothProgress, [0.3, 0.62], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setIsManifestoActive((prev) => {
      const next = v > 0.36;
      return prev === next ? prev : next;
    });
  });

  if (prefersReducedMotion) {
    return (
      <>
        <Hero data={data} />
        <Manifesto />
      </>
    );
  }

  return (
    <div
      ref={stageRef}
      className="relative w-full h-[185vh] sm:h-[195vh] bg-[#121212]"
    >
      {/* Scroll target for Navbar Philosophy link (#experience) where Section 2 settles */}
      <div
        id="experience"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 bottom-0 h-[100svh]"
      />

      {/* Pinned Viewport Staging Hero Exit -> Section 2 Depth Arrival */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#121212]">
        <motion.div
          style={{ scale: heroScale, y: heroY, opacity: heroOpacity }}
          className={`absolute inset-0 will-change-transform ${
            isManifestoActive ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
          aria-hidden={isManifestoActive}
        >
          <Hero data={data} embedded />
        </motion.div>

        <motion.div
          style={{
            scale: manifestoScale,
            y: manifestoY,
            opacity: manifestoOpacity,
          }}
          className={`absolute inset-0 will-change-transform ${
            isManifestoActive ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
          aria-hidden={!isManifestoActive}
        >
          <Manifesto embedded isActive={isManifestoActive} />
        </motion.div>
      </div>
    </div>
  );
}
