import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import BentoGrid from './components/BentoGrid';
import Clients from './components/Clients';
import Skills from './components/Skills';
import PhotoDesk from './components/PhotoDesk';
import About from './components/About';
import Contact from './components/Contact';
import LoopFooter from './components/LoopFooter';
import { portfolioData } from './data/portfolioData';

export default function App() {
  const [data, setData] = useState(portfolioData);

  useEffect(() => {
    // Dynamic runtime fetch from /data.json so you can add works without touching source code!
    fetch('/data.json')
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error('Fallback to bundled data');
      })
      .then((jsonData) => {
        if (jsonData && jsonData.creator) {
          setData(jsonData);
        }
      })
      .catch((err) => {
        // Gracefully keep portfolioData on error or offline
      });
  }, []);

  const handleOpenContact = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-black text-white selection:bg-white selection:text-black relative">
      {/* Fixed Navigation Bar */}
      <Navbar data={data} onOpenContact={handleOpenContact} />

      {/* Main Content flow matching jorgerieraflores.com structure */}
      <main id="main" className="w-full max-w-full overflow-x-hidden">
        {/* 1. Hero / Intro with Eyes on You & Moniker */}
        <Hero data={data} />

        {/* 2. Philosophy & Anti-Case Study Manifesto */}
        <Manifesto data={data} />

        {/* 3. Things that paid the rent (Bento Grid) */}
        <BentoGrid data={data} />

        {/* 4. Clients / Collaborations */}
        <Clients data={data} />

        {/* 5. Skills: Things I keep getting hired for */}
        <Skills data={data} />

        {/* 6. Interactive Photo Deck */}
        <PhotoDesk data={data} />

        {/* 7. About: Who am I? */}
        <About data={data} />

        {/* 8. Contact: Fine. I’ll do it. */}
        <Contact data={data} />
      </main>

      {/* 9. Loop - Return to opening */}
      <LoopFooter data={data} />
    </div>
  );
}
