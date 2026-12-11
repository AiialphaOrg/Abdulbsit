import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundManager } from '../utils/audio';
import { X } from 'lucide-react';

const defaultPhotos = [
  {
    id: "desk-1",
    title: "Annapurna Base, Nepal",
    meta: "Sony a7sIII • 35mm • ISO 400",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80",
    baseX: -180,
    baseY: -15,
    baseRotate: -15
  },
  {
    id: "desk-2",
    title: "Kano Camel Herds",
    meta: "Leica Q2 • 28mm • f/2.8",
    image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80",
    baseX: -120,
    baseY: 10,
    baseRotate: -9
  },
  {
    id: "desk-3",
    title: "Mountain Nomad",
    meta: "Hasselblad 500C • Kodak Portra",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
    baseX: -60,
    baseY: -20,
    baseRotate: -4
  },
  {
    id: "desk-4",
    title: "Market Vendor, Kathmandu",
    meta: "RED Komodo • 50mm Anamorphic",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    baseX: 0,
    baseY: -5,
    baseRotate: 1
  },
  {
    id: "desk-5",
    title: "Harvest Basket",
    meta: "Sony a7IV • 24-70mm GM",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    baseX: 60,
    baseY: -22,
    baseRotate: 6
  },
  {
    id: "desk-6",
    title: "Laughter in Oaxaca",
    meta: "Contax T2 • Fuji 400H",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
    baseX: 120,
    baseY: 12,
    baseRotate: 12
  },
  {
    id: "desk-7",
    title: "Tokyo Alley Lights",
    meta: "Sony FX3 • 35mm T1.5",
    image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80",
    baseX: 180,
    baseY: -10,
    baseRotate: 18
  }
];

export default function PhotoDesk({ data }) {
  const deskRef = useRef(null);
  const [photosState, setPhotosState] = useState(() => {
    const isMob = typeof window !== 'undefined' && window.innerWidth < 640;
    const scale = isMob ? 0.45 : 1;
    return defaultPhotos.map((p) => ({
      ...p,
      x: p.baseX * scale,
      y: p.baseY * scale,
      rotate: p.baseRotate
    }));
  });
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [activeZIndex, setActiveZIndex] = useState({});

  const bringToFront = (id) => {
    soundManager.playClick();
    setActiveZIndex((prev) => ({
      ...prev,
      [id]: Math.max(10, ...(Object.values(prev) || [10])) + 1,
    }));
  };

  const handleDoubleClick = (item) => {
    soundManager.playClick();
    setSelectedPhoto(item);
  };

  // Tidy up button: neatly resets the polaroids to the fanned arc
  const handleTidyUp = () => {
    soundManager.playClick();
    setPhotosState((prev) =>
      prev.map((p) => ({
        ...p,
        x: p.baseX,
        y: p.baseY,
        rotate: p.baseRotate
      }))
    );
  };

  // Shuffle button: generously scatters polaroids across the spacious desk canvas
  const handleShuffle = () => {
    soundManager.playClick();
    setPhotosState((prev) =>
      prev.map((p) => {
        const spreadX = typeof window !== 'undefined' && window.innerWidth < 640 ? 130 : 380;
        const spreadY = typeof window !== 'undefined' && window.innerWidth < 640 ? 170 : 260;
        return {
          ...p,
          x: (Math.random() - 0.5) * spreadX * 2,
          y: (Math.random() - 0.5) * spreadY * 2,
          rotate: (Math.random() - 0.5) * 36
        };
      })
    );
  };

  return (
    <section
      id="photo-desk"
      className="relative py-20 sm:py-32 px-4 sm:px-8 border-b border-white/10 bg-black w-full max-w-full overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
        {/* Title matching the scale and styling of the other sections */}
        <div className="text-center mb-10 sm:mb-16 px-4">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold font-display text-white uppercase tracking-tight text-center leading-[1.15] max-w-4xl mx-auto">
            <span className="block">WHAT I DO WHEN</span>
            <span className="block">NOBODY NEEDS A VIDEO OR 3D RENDER.</span>
          </h2>
        </div>

        {/* Spacious Interactive Polaroid Desk Canvas */}
        <div
          ref={deskRef}
          className="relative w-full max-w-6xl h-[520px] sm:h-[680px] md:h-[780px] lg:h-[840px] flex items-center justify-center overflow-hidden sm:overflow-visible my-2"
        >
          {photosState.map((item, index) => {
            const z = activeZIndex[item.id] || index + 5;
            return (
              <motion.div
                key={item.id}
                drag
                dragConstraints={deskRef}
                dragElastic={0.12}
                dragMomentum={true}
                whileDrag={{ scale: 1.06, cursor: 'grabbing' }}
                onDragStart={() => bringToFront(item.id)}
                onDoubleClick={() => handleDoubleClick(item)}
                onClick={() => bringToFront(item.id)}
                animate={{
                  x: item.x,
                  y: item.y,
                  rotate: item.rotate
                }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                style={{ zIndex: z }}
                className="absolute w-44 sm:w-56 md:w-60 p-2 sm:p-2.5 pb-6 sm:pb-7 bg-white text-black rounded-sm shadow-[0_20px_45px_rgba(0,0,0,0.9)] cursor-grab active:cursor-grabbing border border-neutral-300 transition-shadow hover:shadow-[0_25px_60px_rgba(255,255,255,0.18)]"
              >
                {/* Polaroid Photo Frame */}
                <div className="relative aspect-[4/5] bg-neutral-900 rounded-xs overflow-hidden mb-2 pointer-events-none">
                  <img
                    src={item.image}
                    alt={item.title}
                    draggable={false}
                    className="w-full h-full object-cover pointer-events-none"
                    loading="lazy"
                  />
                </div>

                {/* Polaroid Bottom Margin Camera Meta (Fine Print) */}
                <div className="flex items-center justify-between text-[7px] sm:text-[8px] text-neutral-500 font-mono tracking-tight px-0.5 leading-none overflow-hidden pointer-events-none">
                  <span className="truncate">{item.title}</span>
                  <span className="truncate ml-1 opacity-70">{item.meta}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Subtitle helper text */}
        <p className="mt-6 text-xs sm:text-sm text-neutral-400 font-mono tracking-wider text-center">
          Move things around. Double-click for a closer look.
        </p>

        {/* Two Interactive Pill Buttons */}
        <div className="flex items-center justify-center gap-3 mt-4">
          <button
            onClick={handleTidyUp}
            className="px-6 py-2.5 rounded-full bg-white text-black hover:bg-neutral-200 text-xs font-bold font-mono tracking-wide transition-all active:scale-95 cursor-pointer shadow-lg"
          >
            Tidy up
          </button>
          <button
            onClick={handleShuffle}
            className="px-6 py-2.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white text-xs font-bold font-mono tracking-wide transition-all active:scale-95 cursor-pointer"
          >
            Shuffle
          </button>
        </div>
      </div>

      {/* Expanded Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-white text-black p-4 sm:p-5 rounded-xl shadow-2xl"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/10 hover:bg-black/20 text-black flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[4/5] bg-neutral-900 rounded-lg overflow-hidden mb-3">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="text-base font-bold uppercase tracking-tight">{selectedPhoto.title}</h3>
              <p className="text-xs font-mono text-neutral-600 mt-0.5">{selectedPhoto.meta}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}