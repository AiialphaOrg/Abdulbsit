import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { soundManager } from '../utils/audio';

const INITIAL_VISIBLE = 6;

const WORK_NOTES = [
  {
    id: 'less-explaining',
    lines: ['LESS EXPLAINING.', 'MORE SHOWING.'],
    posClass: '-left-2 lg:left-2 top-2 items-start',
    rotateClass: '-rotate-6',
    arrowClass: 'ml-10 -mt-0.5 w-10 h-auto',
    arrowViewBox: '0 0 56 34',
    arrowBody: 'M 8 4 Q 24 14 46 28',
    arrowHead: 'M 36 27 L 47 29 L 43 19',
  },
  {
    id: 'click-card',
    lines: ['CLICK ANY CARD', 'FOR DETAILS.'],
    posClass: '-right-2 lg:right-2 top-2 items-end',
    rotateClass: 'rotate-6',
    arrowClass: 'mr-10 -mt-0.5 w-10 h-auto',
    arrowViewBox: '0 0 56 34',
    arrowBody: 'M 48 4 Q 32 14 10 28',
    arrowHead: 'M 20 27 L 9 29 L 13 19',
  },
];

// 9 Rich Bento Project Objects for Abdulbasit's Portfolio
export const bentoProjectsList = [
  {
    id: "great-many",
    title: "Great Many for Haircare",
    client: "Great Many",
    clientLogo: "GM",
    clientBg: "bg-[#1C352D]",
    category: "Brand Identity & Packaging",
    description: "Holistic brand identity, product packaging, and motion lookbook for a science-backed hair health & follicle restoration brand.",
    type: "great-many"
  },
  {
    id: "petal-ai",
    title: "Petal for Agency",
    client: "Petal",
    clientLogo: "PT",
    clientBg: "bg-amber-500",
    category: "AI Design & Creative Direction",
    description: "Quiet intelligence health AI brand, editorial photography, and intuitive biometric health widgets.",
    type: "petal"
  },
  {
    id: "solidcore-fitness",
    title: "[solidcore] for Fitness",
    client: "Solidcore",
    clientLogo: "[ ]",
    clientBg: "bg-[#002BCC]",
    category: "Campaign & Social Media Direction",
    description: "High-energy commercial videography, kinetic sound design, and viral social campaign rollout.",
    type: "solidcore"
  },
  {
    id: "gap-farrynheight",
    title: "Gap for Farrynheight",
    client: "Gap",
    clientLogo: "GAP",
    clientBg: "bg-[#002B66]",
    category: "Global Leadership & Editorial",
    description: "Global international leadership summit visuals, campaign typography, and denim movement direction.",
    type: "gap"
  },
  {
    id: "lz-yoghurt",
    title: "L&Z Yoghurt for Campaign",
    client: "L&Z Yoghurt",
    clientLogo: "L&Z",
    clientBg: "bg-[#003B94]",
    category: "Commercial Videography",
    description: "National TV and social commercial production with high-speed milk splash cinematography and 3D packshots.",
    type: "mosaic-a"
  },
  {
    id: "kaizen-3d",
    title: "Project: KAIZEN for Apex Studios",
    client: "Apex Studios",
    clientLogo: "APX",
    clientBg: "bg-neutral-800",
    category: "3D CGI & Octane Modeling",
    description: "Hard-surface mechanical 3D sculpting, procedural Octane shaders, and robotic motion sequence.",
    type: "mosaic-b"
  },
  {
    id: "hyperdrive-viral",
    title: "Hyperdrive for Viral Media",
    client: "Hyperdrive",
    clientLogo: "HYP",
    clientBg: "bg-purple-900",
    category: "IG & TikTok Viral Direction",
    description: "18.4M Views TikTok and Reels motion direction with retention-optimized audio editing.",
    type: "mosaic-c"
  },
  {
    id: "sound-culture",
    title: "Sound & Culture for Festival",
    client: "Sound & Culture",
    clientLogo: "LIVE",
    clientBg: "bg-amber-700",
    category: "Festival Key Visuals & Motion",
    description: "Stage visual systems, holographic typography posters, and sound-reactive 3D stage backdrops.",
    type: "mosaic-d"
  },
  {
    id: "moniepoint-fintech",
    title: "Moniepoint for FinTech",
    client: "Moniepoint",
    clientLogo: "MNP",
    clientBg: "bg-blue-700",
    category: "Brand Motion & 3D Assets",
    description: "Premium fintech banking campaign, realistic 3D coin physics, and dynamic micro-interactions.",
    type: "mosaic-e"
  }
];

export default function BentoGrid({ data }) {
  // Array of 9 cards with initial view of 6 cards ("See more" reveals all 9)
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const [selectedCard, setSelectedCard] = useState(null);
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
      step = (step + 1) % WORK_NOTES.length;
      schedule(hideCurrent, 2800);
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

  const projects = data?.bentoProjects?.length >= 9
    ? data.bentoProjects
    : bentoProjectsList;

  const handleCardClick = (cardInfo) => {
    soundManager.playClick();
    setSelectedCard(cardInfo);
  };

  const handleClose = () => {
    soundManager.playClick();
    setSelectedCard(null);
  };

  const toggleLoadMore = () => {
    soundManager.playClick();
    setVisibleCount((prev) => (prev >= projects.length ? INITIAL_VISIBLE : projects.length));
  };

  // Render authentic interior collage cells per project type
  const renderCardInterior = (project) => {
    switch (project.type) {
      case "great-many":
        return (
          <div className="flex flex-col gap-[3px] bg-white h-[460px] sm:h-[490px] lg:h-[510px] w-full select-none">
            {/* Row 1 */}
            <div className="grid grid-cols-12 gap-[3px] h-[30%] w-full bg-white">
              <div className="col-span-7 bg-[#F6E8B6] relative overflow-hidden flex items-center justify-between p-3.5">
                <div className="flex flex-col justify-center leading-none text-[#181818] font-bold text-[11px] sm:text-[13px] tracking-tight uppercase font-sans z-10 select-none">
                  <span className="opacity-90">Maximise</span>
                  <span>your hair</span>
                  <span className="opacity-80">potential</span>
                  <span className="opacity-60 text-[9px] mt-0.5">Maximise</span>
                  <span className="opacity-40 text-[9px]">your hair</span>
                </div>
                <div className="relative w-14 h-full flex items-center justify-center shrink-0">
                  <div className="w-6 h-20 rounded-full bg-neutral-900 border-2 border-amber-200/50 shadow-md flex flex-col items-center justify-center">
                    <span className="text-[5px] text-amber-200 font-mono -rotate-90">Great Many</span>
                  </div>
                </div>
              </div>
              <div className="col-span-5 bg-[#F5F5F3] flex items-center justify-center p-2 overflow-hidden">
                <svg viewBox="0 0 100 100" className="w-full h-full text-black">
                  <path
                    d="M 10,20 Q 25,5 40,20 T 70,20 T 100,20 M 10,40 Q 25,25 40,40 T 70,40 T 100,40 M 10,60 Q 25,45 40,60 T 70,60 T 100,60 M 10,80 Q 25,65 40,80 T 70,80 T 100,80"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
            {/* Row 2 */}
            <div className="grid grid-cols-12 gap-[3px] h-[33%] w-full bg-white">
              <div className="col-span-6 bg-[#869A85] text-white flex flex-col justify-between p-3 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-tight uppercase">Regrowth</span>
                  <span className="text-[7px] font-mono opacity-80">GREAT MANY</span>
                </div>
                <div className="flex flex-col items-center justify-end w-full mt-2">
                  <div className="flex items-end justify-center gap-2 mb-1">
                    <div className="w-[1.5px] h-7 bg-white/90"></div>
                    <div className="w-[1.5px] h-9 bg-white/90"></div>
                    <div className="w-[1.5px] h-6 bg-white/90"></div>
                  </div>
                  <div className="w-full h-3 bg-[#E9B6A8] rounded-xs flex items-center justify-around px-2">
                    <span className="w-1 h-1 rounded-full bg-white"></span>
                    <span className="w-1 h-1 rounded-full bg-white"></span>
                    <span className="w-1 h-1 rounded-full bg-white"></span>
                  </div>
                </div>
              </div>
              <div className="col-span-6 bg-[#EBE9E4] flex items-center justify-center p-4">
                <svg viewBox="0 0 80 80" className="w-16 h-16 text-black">
                  <path
                    d="M 20,55 L 20,35 C 20,25 32,25 32,35 L 32,45 C 32,55 44,55 44,45 L 44,25 C 44,15 56,15 56,25 L 56,55"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
            {/* Row 3 */}
            <div className="grid grid-cols-12 gap-[3px] h-[37%] w-full bg-white">
              <div className="col-span-7 bg-[#F4ECE1] relative flex items-center justify-center p-3 overflow-hidden">
                <div className="relative flex items-center justify-center">
                  <div className="w-7 h-24 bg-white rounded-sm shadow-xl flex flex-col items-center justify-between py-2 border border-black/10">
                    <div className="w-2.5 h-6 bg-black rounded-xs -mt-5"></div>
                    <span className="text-[5px] text-neutral-800 font-mono -rotate-90 tracking-widest uppercase">Scalp Treatment</span>
                    <span className="text-[4px] text-neutral-400 font-mono">30ml</span>
                  </div>
                  <div className="absolute -bottom-1 -right-4 w-12 h-2 bg-black/15 blur-xs rounded-full"></div>
                </div>
              </div>
              <div className="col-span-5 bg-[#E7AFA0] flex items-center justify-center p-3">
                <div className="w-12 h-20 bg-[#1D362E] rounded-full flex items-center justify-center shadow-md">
                  <div className="w-5 h-12 bg-[#E7AFA0] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        );

      case "petal":
        return (
          <div className="flex flex-col gap-[3px] bg-white h-[460px] sm:h-[490px] lg:h-[510px] w-full select-none">
            <div className="grid grid-cols-12 gap-[3px] h-[28%] w-full bg-white">
              <div className="col-span-4 bg-neutral-900 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
                  alt="Petal model"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="col-span-3 bg-[#F2F1EE] flex items-center justify-center p-1">
                <div className="w-11 h-11 rounded-full border border-black/10 bg-white shadow-xs flex items-center justify-center">
                  <span className="font-bold text-xs text-black tracking-tight font-sans">29%</span>
                </div>
              </div>
              <div className="col-span-5 bg-white p-2.5 flex flex-col justify-between border border-neutral-100 shadow-xs">
                <div>
                  <span className="text-[6px] font-bold text-neutral-400 uppercase tracking-widest block font-mono">PETAL</span>
                  <p className="text-[8px] font-medium text-black leading-tight mt-0.5">
                    Good morning, Grace.<br />Ready to check in?
                  </p>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-[9px] font-mono text-neutral-600">6:30</span>
                  <span className="px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-200 to-orange-300 text-black text-[9px] font-bold font-mono">
                    8.2
                  </span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-12 gap-[3px] h-[72%] w-full bg-white">
              <div className="col-span-5 flex flex-col gap-[3px] h-full bg-white">
                <div className="h-[52%] w-full bg-neutral-900 relative overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80"
                    alt="Petal Listen"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-2">
                    <span className="text-white text-[9px] font-medium tracking-tight">Listen closer.</span>
                  </div>
                </div>
                <div className="h-[48%] w-full bg-gradient-to-br from-[#E88C6F] to-[#E5AB51] p-2.5 flex flex-col justify-between text-white">
                  <span className="text-[6px] font-mono tracking-widest uppercase opacity-80">PETAL</span>
                  <div>
                    <span className="text-[10px] font-medium leading-none block">Listen closer.</span>
                    <span className="text-xl font-bold font-sans tracking-tight block leading-none mt-0.5">2026</span>
                  </div>
                </div>
              </div>
              <div className="col-span-7 bg-[#FFFDF9] relative overflow-hidden flex items-center justify-center p-3">
                <svg viewBox="0 0 200 240" className="w-full h-full max-h-[90%]">
                  <defs>
                    <linearGradient id="petalGlow2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFF176" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#FFB300" stopOpacity="0.95" />
                    </linearGradient>
                  </defs>
                  <path d="M 60,190 C 20,150 10,90 70,70 C 130,50 140,110 100,160 Z" fill="url(#petalGlow2)" transform="rotate(-35 100 130)" opacity="0.6" />
                  <path d="M 60,190 C 30,140 25,75 85,55 C 145,35 155,95 110,150 Z" fill="url(#petalGlow2)" transform="rotate(-18 100 130)" opacity="0.75" />
                  <path d="M 60,190 C 40,130 40,60 100,45 C 160,30 170,90 120,145 Z" fill="url(#petalGlow2)" transform="rotate(0 100 130)" opacity="0.9" />
                  <path d="M 60,190 C 50,120 60,50 120,40 C 175,30 185,85 135,140 Z" fill="url(#petalGlow2)" transform="rotate(18 100 130)" opacity="0.8" />
                  <path d="M 60,190 C 70,120 85,55 140,55 C 190,55 195,105 150,155 Z" fill="url(#petalGlow2)" transform="rotate(35 100 130)" opacity="0.65" />
                </svg>
                <div className="absolute right-2.5 top-6 bottom-6 flex items-center justify-center">
                  <div className="flex items-center gap-1.5 -rotate-90 origin-center text-[7px] font-mono tracking-widest uppercase text-black font-semibold bg-white/90 px-2 py-0.5 rounded-full border border-black/10 shadow-xs">
                    <span className="font-bold">[PETAL]</span>
                    <span>Quiet intelligence</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case "solidcore":
        return (
          <div className="flex flex-col gap-[3px] bg-white h-[460px] sm:h-[490px] lg:h-[510px] w-full select-none">
            <div className="grid grid-cols-12 gap-[3px] h-[32%] w-full bg-white">
              <div className="col-span-7 bg-[#002BCC] relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80"
                  alt="solidcore athlete"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#002BCC]/35 mix-blend-multiply"></div>
              </div>
              <div className="col-span-5 bg-white p-2.5 flex flex-col justify-between text-[#0033DD]">
                <div className="text-[7px] font-mono tracking-widest font-bold">[solidcore]</div>
                <div className="font-extrabold uppercase font-sans tracking-tight text-[10px] sm:text-[11px] leading-tight">
                  TOOK 1 BILLION CLASSES. WE DON’T KNOW HOW.
                </div>
                <div className="text-[6px] font-mono tracking-widest uppercase font-semibold text-[#0033DD]/80">
                  GET OBSESSED
                </div>
              </div>
            </div>
            <div className="grid grid-cols-12 gap-[3px] h-[68%] w-full bg-white">
              <div className="col-span-7 flex flex-col gap-[3px] h-full bg-white">
                <div className="h-[68%] w-full bg-[#002BCC] relative overflow-hidden flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=600&q=80"
                    alt="solidcore training"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#0028B8]/40 mix-blend-multiply"></div>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="text-white text-5xl sm:text-6xl font-light tracking-[0.5em] select-none drop-shadow-md">
                      [ &nbsp;]
                    </span>
                  </div>
                </div>
                <div className="h-[32%] w-full bg-[#001D8A] relative overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80"
                    alt="reformer wheels"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#0022AA]/45 mix-blend-multiply"></div>
                </div>
              </div>
              <div className="col-span-5 flex flex-col gap-[3px] h-full bg-white">
                <div className="h-[52%] w-full bg-[#002BCC] relative overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=500&q=80"
                    alt="solidcore legs"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#0028B8]/35 mix-blend-multiply"></div>
                </div>
                <div className="h-[48%] w-full bg-white p-2 flex flex-col justify-end text-[#0033DD] overflow-hidden">
                  <div className="text-[7px] font-mono font-bold leading-none mb-0.5 opacity-70">[solidcore]</div>
                  <div className="font-extrabold uppercase font-sans tracking-tighter text-2xl sm:text-3xl leading-[0.82] select-none">
                    'GET<br />OBS
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case "gap":
        // Exact Layout from user's attached GAP reference image (media_1795113359055_d35e57c1.jpg)
        return (
          <div className="flex flex-col gap-[3px] bg-white h-[460px] sm:h-[490px] lg:h-[510px] w-full select-none">
            {/* Top Row */}
            <div className="grid grid-cols-12 gap-[3px] h-[34%] w-full bg-white">
              {/* Top-Left: Tied Polo Sweater on grey/cream */}
              <div className="col-span-7 bg-[#E5E4DF] relative overflow-hidden p-2 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80"
                  alt="Gap sweater"
                  className="w-full h-full object-cover mix-blend-multiply"
                  loading="lazy"
                />
                <div className="absolute bottom-2 left-2 text-[6px] font-mono uppercase bg-white/90 p-1 leading-tight text-neutral-800">
                  <span className="font-bold block">GAP INC.</span>
                  LEADERSHIP 2025
                </div>
              </div>

              {/* Top-Right: Smiling girl in denim */}
              <div className="col-span-5 bg-neutral-900 relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=500&q=80"
                  alt="Gap denim girl"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-12 gap-[3px] h-[66%] w-full bg-white">
              {/* Left Tall Column: Man in trench coat with looping orange calligraphy */}
              <div className="col-span-7 bg-[#1F4E4B] relative overflow-hidden flex flex-col justify-between p-3">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
                  alt="Gap model"
                  className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-85"
                  loading="lazy"
                />
                {/* Looping orange script overlay */}
                <div className="relative z-10 w-full h-full flex flex-col justify-between pointer-events-none">
                  <span className="text-4xl sm:text-5xl font-black text-orange-500 tracking-tighter opacity-90 drop-shadow-sm font-display -rotate-6">
                    GAP INC
                  </span>
                  <div className="self-end bg-white text-orange-600 font-bold text-[7px] font-mono uppercase px-1.5 py-0.5 shadow-sm">
                    GAP INC. LEADERSHIP
                  </div>
                </div>
              </div>

              {/* Right Column: Blue Calligraphy Box + Man in Denim */}
              <div className="col-span-5 flex flex-col gap-[3px] h-full bg-white">
                {/* Royal Blue Calligraphy Square */}
                <div className="h-[44%] w-full bg-[#0047BA] flex items-center justify-center p-2 text-white relative overflow-hidden">
                  <div className="w-14 h-14 rounded-full border-2 border-white/60 flex items-center justify-center text-center p-1 font-bold text-[9px] uppercase tracking-wider font-mono">
                    GAP INC
                  </div>
                </div>

                {/* Standing man in full denim suit */}
                <div className="h-[56%] w-full bg-[#F4F4F4] relative overflow-hidden flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80"
                    alt="Gap Denim man"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 text-[6px] font-mono text-black bg-white/90 px-1 py-0.5">
                    SUMMIT 2025
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        // High-Quality Multi-Asset Bento Layout for Cards 5 through 9
        return (
          <div className="flex flex-col gap-[3px] bg-white h-[460px] sm:h-[490px] lg:h-[510px] w-full select-none">
            {/* Top row */}
            <div className="grid grid-cols-12 gap-[3px] h-[36%] w-full bg-white">
              <div className="col-span-7 bg-neutral-900 overflow-hidden relative">
                <img
                  src={project.collage?.topLeft || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80"}
                  alt=""
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="col-span-5 bg-neutral-950 p-3 flex flex-col justify-between text-white border-l border-white/10">
                <span className="text-[7px] font-mono tracking-widest text-neutral-400 uppercase">{project.client}</span>
                <span className="text-xs font-extrabold uppercase font-display leading-tight">{project.category}</span>
                <span className="text-[7px] font-mono text-emerald-400">● 4K CINEMA</span>
              </div>
            </div>
            {/* Bottom row */}
            <div className="grid grid-cols-12 gap-[3px] h-[64%] w-full bg-white">
              <div className="col-span-6 bg-neutral-900 overflow-hidden relative">
                <img
                  src={project.collage?.bottomLeft || "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80"}
                  alt=""
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="col-span-6 flex flex-col gap-[3px] h-full bg-white">
                <div className="h-[55%] w-full bg-neutral-900 overflow-hidden relative">
                  <img
                    src={project.collage?.topRight || "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80"}
                    alt=""
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="h-[45%] w-full bg-neutral-100 p-2.5 flex items-center justify-between text-black">
                  <div>
                    <span className="text-[6px] font-mono block text-neutral-500 uppercase">DIRECTOR CUT</span>
                    <span className="text-[10px] font-bold uppercase tracking-tight font-sans">2026 EDITION</span>
                  </div>
                  <span className="w-5 h-5 rounded-full bg-black text-white text-[8px] flex items-center justify-center font-bold">
                    ↗
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  const activeNote = activeNoteIndex >= 0 ? WORK_NOTES[activeNoteIndex] : null;

  return (
    <section id="work" className="py-20 sm:py-28 px-4 sm:px-6 md:px-8 bg-[#121212] w-full max-w-full overflow-hidden">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header matching condensed display system + flanking handwritten notes */}
        <div className="relative text-center mb-12 sm:mb-16 max-w-4xl mx-auto px-4">
          <h2 className="jr-display text-white text-center mb-6">
            <span className="block whitespace-normal sm:whitespace-nowrap">THINGS THAT</span>
            <span className="block whitespace-normal sm:whitespace-nowrap">PAID THE RENT.</span>
          </h2>

          <AnimatePresence mode="wait">
            {activeNote && (
              <motion.div
                key={activeNote.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.34, ease: 'easeOut' }}
                className={`hidden md:flex flex-col absolute ${activeNote.posClass} z-20 pointer-events-none select-none`}
              >
                <span
                  className={`jr-handwritten text-white/90 text-[clamp(14px,1.4vw,17px)] font-bold tracking-wide ${activeNote.rotateClass} uppercase leading-[1.02] text-center drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]`}
                >
                  {activeNote.lines.map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < activeNote.lines.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </span>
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
              </motion.div>
            )}
          </AnimatePresence>

          <p className="text-sm sm:text-base md:text-[17px] text-neutral-300 font-normal leading-relaxed text-center max-w-xl mx-auto">
            I’ve made enough case studies to know I don’t want to read another one. So I’m using bento boxes to show you the brands I’ve designed, at a glance. Less explaining. More showing.
          </p>
        </div>

        {/* 3-Column Bento Grid mapped dynamically over the 9 projects array */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          <AnimatePresence>
            {projects.slice(0, visibleCount).map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                // transition={{ duration: 0.35, delay: (idx % 3) * 0.08 }}
                onClick={() => handleCardClick(project)}
                className="w-full group cursor-pointer flex flex-col"
              >
                {/* 1. Outer Framed Card Container with crisp 4px white border and zero inner padding */}
                <div className="w-full rounded-md border-4 border-white bg-white overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.8)] transition-transform duration-300 group-hover:scale-[1.015]">
                  {renderCardInterior(project)}
                </div>

                {/* 2. Text & Logo Underneath (matching reference screenshot media_1795114275465_b31336b7.png) */}
                <div className="flex items-center gap-2 mt-3 px-0.5">
                  <div
                    className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full ${
                      project.clientBg || 'bg-[#002B66]'
                    } text-white flex items-center justify-center font-bold text-[8px] sm:text-[9px] tracking-wider uppercase shrink-0 shadow-xs font-sans`}
                  >
                    {project.clientLogo || 'AB'}
                  </div>
                  <div className="text-xs sm:text-[13px] tracking-normal text-left truncate">
                    <span className="font-bold text-white group-hover:text-neutral-200 transition-colors">
                      {project.title.split(' for ')[0]}
                    </span>
                    {project.title.includes(' for ') && (
                      <span className="text-neutral-400 font-normal ml-1">
                        for {project.title.split(' for ')[1]}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* "See more" Button matching exact reference .jr-see-more CSS */}
        <div className="flex items-center justify-center mt-12 sm:mt-16">
          <button
            type="button"
            onClick={toggleLoadMore}
            aria-expanded={visibleCount >= projects.length}
            className="w-[228px] max-w-full h-[44px] rounded-[9px] bg-white text-[#111111] hover:opacity-80 active:scale-[0.98] text-[15px] sm:text-[16px] font-bold leading-5 tracking-normal transition-all duration-200 cursor-pointer flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
          >
            {visibleCount >= projects.length ? "See less" : "See more"}
          </button>
        </div>
      </div>

      {/* Full Details Modal on Card Click */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
            onClick={handleClose}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl bg-neutral-900 border border-white/20 rounded-2xl p-6 sm:p-8 shadow-2xl text-white"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full ${selectedCard.clientBg} flex items-center justify-center text-white font-bold text-xs`}>
                    {selectedCard.clientLogo}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-display uppercase tracking-tight">{selectedCard.title}</h3>
                    <p className="text-xs font-mono text-neutral-400">{selectedCard.category}</p>
                  </div>
                </div>
                <button
                  onClick={handleClose}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-neutral-300 text-sm leading-relaxed mb-6">
                {selectedCard.description}
              </p>

              <div className="flex items-center justify-end">
                <button
                  onClick={handleClose}
                  className="px-5 py-2 rounded-full bg-white text-black font-semibold text-xs tracking-wide hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  Close Case Study
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}