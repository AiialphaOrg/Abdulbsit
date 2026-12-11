import React from 'react';
import { soundManager } from '../utils/audio';
import { ArrowUpRight, Instagram, Youtube } from 'lucide-react';

// Authentic Official WhatsApp Logo SVG
function WhatsAppIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function Contact({ data }) {
  const contact = data?.contact || {
    heading: "Fine.\nI’ll do it.",
    punchline: "I've complained about almost every render crash and late revision I've ever dealt with.\nI'd happily complain about yours too."
  };
  const instagramUrl = data?.creator?.socials?.instagram || "https://www.instagram.com/visual_appeal_/";
  
  // WhatsApp configuration with pre-filled message indicating contact from portfolio
  const whatsappNumber = data?.creator?.whatsapp || "";
  const whatsappPreFilled = encodeURIComponent(
    data?.creator?.whatsappMessage || "Hi Abdulbasit, I'm reaching out from your portfolio website regarding a project."
  );
  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${whatsappPreFilled}`
    : `https://wa.me/?text=${whatsappPreFilled}`;

  return (
    <section id="contact" className="py-20 sm:py-32 px-4 sm:px-8 border-b border-white/10 bg-neutral-950 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center space-y-8 sm:space-y-10">
        {/* Heading - same size as the other headings */}
        <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold font-display text-white uppercase tracking-tight leading-[0.95] text-center select-none whitespace-pre-line">
          {contact.heading}
        </h2>

        {/* Humorous Punchline */}
        <p className="max-w-xl mx-auto text-sm sm:text-lg text-neutral-400 font-light leading-relaxed whitespace-pre-line px-2">
          {contact.punchline}
        </p>

        {/* Action Button: Just WhatsApp (no email for now) */}
        <div className="flex items-center justify-center pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundManager.playClick()}
            className="w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-white text-black hover:bg-neutral-200 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 active:scale-95 shadow-xl flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4 fill-black" />
            <span>Chat on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Social Links Row - Exactly 3 socials: Instagram, WhatsApp (logo only), YouTube */}
        <div className="pt-8 border-t border-white/10 flex items-center justify-center gap-6 text-xs sm:text-lg font-mono text-neutral-400 uppercase tracking-widest">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundManager.playClick()}
            className="hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Instagram className="w-8 h-8" />
            <span>Instagram</span>
          </a>

          <span className="text-white/20">•</span>

   

          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundManager.playClick()}
            className="hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Youtube className="w-8 h-8" />
            <span>YouTube</span>
          </a>
        </div>
      </div>
    </section>
  );
}
