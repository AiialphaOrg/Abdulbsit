import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { soundManager } from '../utils/audio';

/**
 * Jorge Riera style 4-layer interactive Hero Portrait:
 * 1. Dark grainy studio strip backdrop
 * 2. Spherical 3D-lit monochrome eyeballs (left & right) tracking cursor via smooth rAF tanh + convergence
 * 3. Stationary socket Ambient Occlusion shadow layer over the eyeballs
 * 4. Background-free monochrome face cutout with clean full-eye openings
 * 5. Aligned background-free closed-eyes overlay on hover, poke (click/tap), or idle organic blink
 * 6. Subtle 3D perspective card shift following pointer movement
 */
export default function HeroPortrait({
  faceCutoutSrc = '/images/abdulbasit-face-cutout.png',
  closedSrc = '/images/abdulbasit-closed-nobg.png',
  eyeAoSrc = '/images/abdulbasit-eye-ao.png',
  leftEyeballSrc = '/images/abdulbasit-eyeball-left.png',
  rightEyeballSrc = '/images/abdulbasit-eyeball-right.png',
}) {
  const containerRef = useRef(null);
  const grainCanvasRef = useRef(null);
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);

  const [isHovered, setIsHovered] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Smooth springs for subtle 3D perspective card tilt
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const cardSpring = { damping: 28, stiffness: 130, mass: 0.85 };
  const rotateX = useSpring(useTransform(cardY, [-0.5, 0.5], [0.45, -0.45]), cardSpring);
  const rotateY = useSpring(useTransform(cardX, [-0.5, 0.5], [-0.6, 0.6]), cardSpring);
  const shiftX = useSpring(useTransform(cardX, [-0.5, 0.5], [-0.8, 0.8]), cardSpring);
  const shiftY = useSpring(useTransform(cardY, [-0.5, 0.5], [-0.5, 0.5]), cardSpring);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq) {
      setPrefersReducedMotion(mq.matches);
      const onChange = (e) => setPrefersReducedMotion(e.matches);
      mq.addEventListener?.('change', onChange);
      return () => mq.removeEventListener?.('change', onChange);
    }
  }, []);

  // Preload closed portrait & 4 eye textures so hover/blink swaps with zero flicker
  useEffect(() => {
    [faceCutoutSrc, closedSrc, eyeAoSrc, leftEyeballSrc, rightEyeballSrc].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [faceCutoutSrc, closedSrc, eyeAoSrc, leftEyeballSrc, rightEyeballSrc]);

  // Draw photographic darkroom film grain canvas
  useEffect(() => {
    const canvas = grainCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 640;
    const h = 180;
    canvas.width = w;
    canvas.height = h;
    const imgData = ctx.createImageData(w, h);
    const pixels = imgData.data;

    for (let i = 0; i < pixels.length; i += 4) {
      const n = Math.floor(Math.random() * 255);
      pixels[i] = n;
      pixels[i + 1] = n;
      pixels[i + 2] = n;
      pixels[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);
  }, []);

  // Smooth rAF eye tracking (tanh + convergence) + subtle 3D card shift
  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;
    let lastTs = 0;
    let curX = 0;
    let curY = 0;
    let curConv = 0;
    let targetX = 0;
    let targetY = 0;
    let targetConv = 0;

    const applyTransform = () => {
      leftEyeRef.current?.setAttribute(
        'transform',
        `translate(${(curX + curConv).toFixed(3)} ${curY.toFixed(3)})`
      );
      rightEyeRef.current?.setAttribute(
        'transform',
        `translate(${(curX - curConv).toFixed(3)} ${curY.toFixed(3)})`
      );
    };

    const tick = (ts) => {
      const dt = Math.min(40, lastTs ? ts - lastTs : 16);
      lastTs = ts;
      const alpha = 1 - Math.exp(-dt / 105);

      curX += (targetX - curX) * alpha;
      curY += (targetY - curY) * alpha;
      curConv += (targetConv - curConv) * alpha;
      applyTransform();

      if (
        Math.abs(targetX - curX) +
          Math.abs(targetY - curY) +
          Math.abs(targetConv - curConv) >
        0.012
      ) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
        lastTs = 0;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const resetLook = () => {
      targetX = 0;
      targetY = 0;
      targetConv = 0;
      cardX.set(0);
      cardY.set(0);
      schedule();
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      const relX = e.clientX - (rect.left + rect.width * 0.5);
      const relY = e.clientY - (rect.top + rect.height * 0.52);

      // Smooth subtle eyeball travel inside sockets (±5.2 X, ±2.0 Y)
      targetX = Math.tanh(relX / Math.max(rect.width * 0.34, 240)) * 5.2;
      targetY = Math.tanh(relY / Math.max(rect.height * 1.15, 220)) * 2.0 * (relY < 0 ? 0.9 : 0.72);

      // Subtle convergence when cursor approaches the nose bridge
      const distNorm = Math.hypot(relX / 85, relY / 65);
      const proximity = Math.max(0, 1 - distNorm);
      targetConv = 1.1 * (proximity * proximity * (3 - 2 * proximity));

      // Subtle 3D perspective card tilt [-0.5, 0.5]
      const nx = Math.max(-0.5, Math.min(0.5, relX / Math.max(window.innerWidth * 0.7, 480)));
      const ny = Math.max(-0.5, Math.min(0.5, relY / Math.max(window.innerHeight * 0.7, 380)));
      cardX.set(nx);
      cardY.set(ny);

      schedule();
    };

    const handleVisibility = () => {
      if (document.hidden) resetLook();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', resetLook);
    window.addEventListener('blur', resetLook);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', resetLook);
      window.removeEventListener('blur', resetLook);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [cardX, cardY, prefersReducedMotion]);

  // Organic periodic blink when idle (not hovered)
  useEffect(() => {
    if (prefersReducedMotion) return;
    let blinkTimer;
    let openTimer;

    const scheduleNextBlink = () => {
      const delay = 3800 + Math.random() * 4200;
      blinkTimer = setTimeout(() => {
        setIsBlinking(true);
        openTimer = setTimeout(() => {
          setIsBlinking(false);
          scheduleNextBlink();
        }, 155);
      }, delay);
    };

    scheduleNextBlink();
    return () => {
      clearTimeout(blinkTimer);
      clearTimeout(openTimer);
    };
  }, [prefersReducedMotion]);

  const handlePoke = () => {
    soundManager.playClick();
    setIsBlinking(true);
    setTimeout(() => setIsBlinking(false), 200);
  };

  const isEyesClosed = isHovered || isBlinking;

  return (
    <div
      ref={containerRef}
      style={{ perspective: 1400 }}
      className="relative w-full max-w-[1000px] aspect-[2.2/1] sm:aspect-[3.2/1] md:aspect-[3.67/1] select-none flex items-center justify-center"
    >
      {/* 3D perspective + darkroom grainy strip */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                x: shiftX,
                y: shiftY,
                transformStyle: 'preserve-3d',
              }
        }
        role="group"
        aria-label="Interactive black and white portrait of Abdulbasit"
        data-eye-tracking="active"
        data-eye-state={isEyesClosed ? 'closed' : 'open'}
        className="relative w-full h-full overflow-hidden isolate"
      >
        {/* Dark studio grainy rectangle backdrop matching reference hero strip */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 68% 105% at 50% 48%, #212121 0%, #161616 58%, #121212 100%)',
          }}
        />

        {/* Subtle side feather so outer edges blend softly into #121212 canvas */}
        <div
          className="absolute inset-0 pointer-events-none z-[1]"
          style={{
            background:
              'linear-gradient(to right, rgba(18,18,18,0.65) 0%, transparent 10%, transparent 90%, rgba(18,18,18,0.65) 100%)',
          }}
        />

        {/* Fine, low-contrast photographic grain canvas strictly on backdrop */}
        <canvas
          ref={grainCanvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
          style={{
            mixBlendMode: 'overlay',
            opacity: 0.08,
            imageRendering: 'pixelated',
          }}
        />

        {/* Balanced SVG viewBox (-45 240 1210 330, 3.67:1) showing natural close-up face & features */}
        <svg
          viewBox="-45 240 1210 330"
          preserveAspectRatio="xMidYMid slice"
          className="relative z-[2] w-full h-full block select-none pointer-events-none"
        >
          {/* Layer 1: Full spherical 3D-lit eyeballs tracking cursor */}
          <image
            ref={leftEyeRef}
            data-eye="left"
            href={leftEyeballSrc}
            x="420"
            y="342"
            width="108"
            height="108"
            preserveAspectRatio="none"
          />
          <image
            ref={rightEyeRef}
            data-eye="right"
            href={rightEyeballSrc}
            x="578"
            y="340"
            width="108"
            height="108"
            preserveAspectRatio="none"
          />

          {/* Layer 2: Stationary eye-socket Ambient Occlusion shadow */}
          <image
            href={eyeAoSrc}
            x="425"
            y="362"
            width="280"
            height="70"
            preserveAspectRatio="none"
          />

          {/* Layer 3: Stationary background-free face cutout with full eye openings */}
          <image
            href={faceCutoutSrc}
            x="0"
            y="0"
            width="960"
            height="964"
            preserveAspectRatio="none"
          />

          {/* Layer 4: Closed-eyes background-free portrait overlay */}
          <image
            href={closedSrc}
            x="0"
            y="0"
            width="960"
            height="964"
            preserveAspectRatio="none"
            style={{
              opacity: isEyesClosed ? 1 : 0,
              transition: 'opacity 65ms ease-out',
            }}
          />

          {/* Interactive Hit Area locked strictly to the eye & eye-AO bounding box */}
          <rect
            x="425"
            y="360"
            width="280"
            height="72"
            rx="18"
            fill="transparent"
            role="button"
            tabIndex={0}
            aria-label="Hover or click eyes to blink"
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setIsHovered(true);
            }}
            onPointerLeave={() => setIsHovered(false)}
            onClick={handlePoke}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handlePoke();
              }
            }}
            className="outline-none focus-visible:stroke-white focus-visible:stroke-2"
            style={{
              pointerEvents: 'auto',
              cursor: 'pointer',
              WebkitTapHighlightColor: 'transparent',
              touchAction: 'manipulation',
            }}
          />
        </svg>
      </motion.div>
    </div>
  );
}
