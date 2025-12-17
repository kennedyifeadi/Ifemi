import React, { useState, useEffect, useMemo } from 'react';
import {motion, AnimatePresence } from 'framer-motion';
import video1 from './assets/Video1.mp4';
import video2 from './assets/Video2.mp4';
import video3 from './assets/Video3.mp4';
import video4 from './assets/Video4.mp4';
import { 
  Heart, 
  Lock, 
  Calendar, 
  Camera, 
  Music, 
  MessageCircle, 
  ChevronRight, 
  Sparkles,
  Quote
} from 'lucide-react';

/**
 * --- CONFIGURATION ---
 */
const CONTENT = {
  herName: "Posimi",
  birthdayDate: "18th of December",
  password: "ifemi",
  spotifyLink: "https://open.spotify.com/playlist/2Mvw2HZmihPKWVhG2zMX3c",
  letter: {
    salutation: "My Dearest Ifemi,",
    body: [
      "Happy Birthday, my love. Today isn't just a celebration of the day you were born, but a celebration of every life you've touched simply by existing—especially mine.",
      "In a world that often feels chaotic, you are my peace. You have this incredible way of making everything better just by being in the room. Your strength inspires me, your kindness humbles me, and your love sustains me.",
      "I built this little corner of the internet for you because a regular gift didn't feel like enough. I wanted to capture a glimpse of how much you mean to me.",
      "Here's to another year of your beautiful smile, your contagious laughter, and us creating a lifetime of memories together."
    ],
    closing: "Forever Yours."
  },
  timeline: [
    { date: "The Spark", title: "Where it all began", desc: "The day our paths crossed and my world changed forever." },
    { date: "A Special Moment", title: "When I knew", desc: "That specific afternoon when I realized you were the one I wanted to walk through life with." },
    { date: "Today", title: "Your 2025 Birthday", desc: "Another chapter of your beautiful story. I'm so lucky to be a part of it." }
  ],
  gallery: [
    { url: video1, caption: "Your Radiant Smile" },
    { url: video2, caption: "Peaceful Moments" },
    { url: video3, caption: "Together, Always" },
    { url: video4, caption: "Eternal Light" }
  ]
};

// --- HELPER COMPONENTS ---

const FloatingHearts = () => {
  const hearts = useMemo(() => [...Array(10)].map((_, i) => ({
    id: i,
    left: `${Math.random() * 90 + 5}%`,
    delay: Math.random() * 5,
    duration: 20 + Math.random() * 10,
    size: 15 + Math.random() * 20
  })), []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute text-rose-200/20"
          initial={{ y: "110vh", x: h.left }}
          animate={{ y: "-10vh" }}
          transition={{ 
            duration: h.duration, 
            repeat: Infinity, 
            ease: "linear", 
            delay: h.delay 
          }}
        >
          <Heart size={h.size} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
};

const SectionHeading = ({ icon: Icon, title, subtitle }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="flex flex-col items-center mb-12 md:mb-16 text-center px-6"
  >
    <div className="p-3 bg-rose-100 rounded-2xl text-rose-500 mb-4 shadow-sm">
      <Icon size={24} className="md:w-7 md:h-7" />
    </div>
    <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 tracking-tight mb-2 italic px-2">
      {title}
    </h2>
    {subtitle && <p className="text-rose-400 font-medium tracking-widest uppercase text-[10px] md:text-xs">{subtitle}</p>}
    <div className="w-16 h-1 bg-gradient-to-r from-transparent via-rose-300 to-transparent mt-4 rounded-full" />
  </motion.div>
);

const PasswordGate = ({ onUnlock }) => {
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.toLowerCase().trim() === CONTENT.password.toLowerCase()) {
      onUnlock();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 bg-rose-50 flex items-center justify-center p-4 z-[100]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl text-center border border-rose-100"
      >
        <div className="mb-6 md:mb-8 relative inline-block">
          <div className="absolute inset-0 bg-rose-200 blur-xl opacity-50 rounded-full animate-pulse"></div>
          <div className="relative p-5 bg-gradient-to-br from-rose-400 to-red-500 rounded-3xl text-white shadow-lg">
            <Lock size={32} />
          </div>
        </div>
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-800 mb-2">For Your Eyes Only</h2>
        <p className="text-sm md:text-base text-gray-500 mb-8 md:mb-10 leading-relaxed italic">
          Enter the secret word to unlock your gift.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full px-4 py-3 bg-rose-50/50 border-2 border-rose-100 rounded-xl focus:outline-none focus:border-rose-300 text-center text-lg transition-all"
            placeholder="Secret Word"
          />
          <button className="w-full bg-gradient-to-r from-rose-500 to-red-600 text-white py-4 rounded-xl font-bold text-lg shadow-xl shadow-rose-200 hover:shadow-rose-300 transition-all active:scale-[0.98]">
            Unlock
          </button>
        </form>
        <AnimatePresence>
          {error && (
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 text-rose-500 font-medium text-sm"
            >
              That's not it, try again! ❤️
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [surprise, setSurprise] = useState(null);

  useEffect(() => {
    if (unlocked) {
      window.scrollTo(0, 0);
      const timer = setTimeout(() => {
        setSurprise("You are truly one of a kind.");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [unlocked]);

  if (!unlocked) return <PasswordGate onUnlock={() => setUnlocked(true)} />;

  return (
    <div className="min-h-screen bg-[#FFFDFD] text-gray-800 selection:bg-rose-200 overflow-x-hidden scroll-smooth">
      <FloatingHearts />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[100svh] flex flex-col items-center justify-center px-6 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="z-10 text-center"
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="mb-6"
          >
            <Heart className="text-rose-500 mx-auto fill-rose-500 drop-shadow-glow" size={64} />
          </motion.div>
          
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-8xl font-serif font-black text-transparent bg-clip-text bg-gradient-to-b from-rose-600 to-red-800 mb-4 leading-tight"
          >
            Happy Birthday, <br /> {CONTENT.herName}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-base md:text-2xl text-rose-400 font-light tracking-[0.15em] uppercase italic"
          >
            {CONTENT.birthdayDate} • My Everything
          </motion.p>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 text-rose-300"
        >
          <div className="w-px h-10 bg-rose-200 mx-auto" />
        </motion.div>
      </section>

      {/* 2. LOVE LETTER */}
      <section className="relative py-20 md:py-32 px-4 max-w-3xl mx-auto">
        <SectionHeading icon={MessageCircle} title="My Letter To You" subtitle="Heart to Heart" />
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1 }}
          className="relative bg-white p-8 md:p-16 rounded-[2.5rem] shadow-xl border border-rose-50 z-10"
        >
          <Quote className="absolute -top-4 -left-2 text-rose-100 opacity-50 md:opacity-100" size={60} />
          
          <div className="space-y-6 md:space-y-8 text-base md:text-xl leading-[1.8] text-gray-700 font-serif italic">
            <p className="text-rose-600 font-bold not-italic text-xl md:text-2xl mb-4">{CONTENT.letter.salutation}</p>
            {CONTENT.letter.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <div className="pt-6 flex flex-col items-end">
              <div className="w-16 h-px bg-rose-200 mb-3" />
              <p className="text-rose-500 font-bold text-xl md:text-2xl font-serif">{CONTENT.letter.closing}</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. TIMELINE */}
      <section className="py-20 md:py-32 px-6 relative">
        <SectionHeading icon={Calendar} title="Our Beautiful Story" subtitle="Timeline of Us" />
        
        <div className="max-w-2xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-rose-100 via-rose-300 to-rose-100" />
          
          <div className="space-y-12 md:space-y-20">
            {CONTENT.timeline.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-start md:items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 md:w-10 md:h-10 bg-white rounded-full border-4 border-rose-400 z-10 flex items-center justify-center shadow-lg">
                  <Sparkles size={14} className="text-rose-500" />
                </div>
                
                {/* Content Card */}
                <div className="w-full md:w-[45%] pl-12 md:pl-0">
                  <div className="bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-lg border border-rose-50 hover:border-rose-200 transition-colors">
                    <span className="text-rose-500 font-bold text-[10px] md:text-xs tracking-widest uppercase mb-1 block">
                      {item.date}
                    </span>
                    <h3 className="text-lg md:text-xl font-serif font-bold text-gray-800 mb-2">{item.title}</h3>
                    <p className="text-sm md:text-base text-gray-500 leading-relaxed italic">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GALLERY */}
      <section className="py-20 md:py-32 px-4 bg-rose-50/20">
        <SectionHeading icon={Camera} title="Moments of Magic" subtitle="A Visual Archive" />
        
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8">
          {CONTENT.gallery.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="group relative rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-xl aspect-[4/5] bg-rose-100"
            >
              <video 
                src={img.url} 
                alt={img.caption} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                loading="lazy"
                autoPlay
                muted
                loop
              ></video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 md:p-10">
                <p className="text-white text-base md:text-xl font-serif italic text-center">{img.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. SPOTIFY SECTION */}
      <section className="py-20 md:py-32 px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-gray-900 to-black rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-20 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
            <Music size={160} className="text-white" />
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Music className="text-[#1DB954] mx-auto mb-6 md:mb-8" size={48} />
            <h2 className="text-2xl md:text-5xl font-serif font-bold text-white mb-4">Our Soundtrack</h2>
            <p className="text-gray-400 text-sm md:text-lg mb-8 md:mb-12 max-w-xl mx-auto italic leading-relaxed">
              Every song on this playlist holds a fragment of a memory we share. 
            </p>
            <a 
              href={CONTENT.spotifyLink}
              target="_blank" 
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 md:gap-4 bg-[#1DB954] text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-bold text-base md:text-xl shadow-xl hover:bg-[#1ed760] transition-all active:scale-[0.98]"
            >
              Play Our Songs <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 md:py-24 text-center px-6">
        <div className="flex justify-center gap-4 mb-6">
          <Heart className="text-rose-300 fill-rose-300" size={20} />
          <Heart className="text-rose-500 fill-rose-500" size={28} />
          <Heart className="text-rose-300 fill-rose-300" size={20} />
        </div>
        <p className="text-rose-400 font-serif text-base italic mb-2">
          Handcrafted with all my love for {CONTENT.herName}
        </p>
        <p className="text-rose-200 text-[10px] uppercase tracking-[0.3em] font-bold">Forever & Always • 2025</p>
      </footer>

      {/* INTERACTIVE POPUP SURPRISE */}
      <AnimatePresence>
        {surprise && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed bottom-6 right-6 left-6 md:left-auto md:w-80 z-[80] bg-white border border-rose-100 p-6 rounded-2xl shadow-2xl flex items-start gap-4"
          >
            <div className="bg-rose-100 p-2 rounded-lg text-rose-500">
              <Sparkles size={20} />
            </div>
            <div className="flex-1">
              <p className="font-serif italic text-gray-700 text-sm md:text-base leading-relaxed">"{surprise}"</p>
            </div>
            <button 
              onClick={() => setSurprise(null)} 
              className="text-gray-300 hover:text-rose-400 transition-colors p-1"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Inter:wght@300;400;500;600;700&display=swap');
        
        body {
          font-family: 'Inter', sans-serif;
          overscroll-behavior-y: none;
        }
        
        .font-serif {
          font-family: 'Playfair Display', serif;
        }

        .drop-shadow-glow {
          filter: drop-shadow(0 0 15px rgba(244, 63, 94, 0.4));
        }

        /* Optimization for smooth scrolling on mobile */
        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        @media (max-width: 640px) {
          h1 {
            word-spacing: 100vw; /* Forces wrap on very small screens */
          }
        }
      `}} />
    </div>
  );
}