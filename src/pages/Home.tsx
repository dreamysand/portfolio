import React, { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import emailjs from '@emailjs/browser';
import { 
  ShieldAlert, 
  Map as MapIcon, 
  Flame, 
  Scroll as ScrollIcon, 
  Compass, 
  Crown, 
  Sword, 
  Feather,
  Gem,
  ShieldCheck, 
  History, 
  Sparkles,
  ChevronDown,
  LayoutGrid
} from 'lucide-react';
import { projects, skills, timeline } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { SkillCard } from '../components/SkillCard';
import { TimelineItem } from '../components/TimelineItem';

export const Home = () => {
  const [showAllSkills, setShowAllSkills] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // 1. Logic Pengurutan Proyek (Terbaru di atas)
  const sortedProjects = useMemo(() => {
    return [...projects].sort((a, b) => b.year - a.year);
  }, []);

  const displayedProjects = showAllProjects 
    ? sortedProjects 
    : sortedProjects.slice(0, 4);

  const displayedSkills = showAllSkills ? skills : skills.slice(0, 8);

  // 2. Logic Pengiriman Email (EmailJS)
  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSending(true);

    // Ganti string di bawah dengan ID dari Dashboard EmailJS kamu
    emailjs.sendForm(
      'service_h0r3s9m', 
      'template_ivve7n8', 
      formRef.current,
      'Y6XVF9szciB4H_tai'
    )
    .then(() => {
      alert("The raven has been sent! The contract is sealed.");
      formRef.current?.reset();
    })
    .catch((error) => {
      console.error("Email Error:", error);
      alert("The magic failed. The message was intercepted.");
    })
    .finally(() => {
      setIsSending(false);
    });
  };

  return (
    <div className="bg-[#050505] text-[#d4c4a8] selection:bg-orange-900 selection:text-white overflow-x-hidden antialiased">
      {/* 🏰 Overlay Efek Kuno */}
      <div className="fixed inset-0 pointer-events-none z-[60] opacity-20 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]" />
      <div className="fixed inset-0 pointer-events-none z-[60] shadow-[inset_0_0_150px_rgba(0,0,0,0.9)]" />

      {/* ⚔️ HERO SECTION */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Magic_Circle_1.svg/1024px-Magic_Circle_1.svg.png')] opacity-[0.05] invert animate-[spin_100s_linear_infinite] -z-10 filter blur-[1px]" />

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-6 mb-10"
          >
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-orange-500/50" />
            <span className="font-serif italic tracking-[0.5em] text-orange-500 uppercase text-[10px] font-black">Architect of the Digital Order</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-orange-500/50" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-6xl md:text-[10rem] font-serif font-black mb-10 tracking-tighter leading-[0.85] text-transparent bg-clip-text bg-gradient-to-b from-[#f3e7ad] via-[#d4a017] to-[#8a6d3b]"
          >
            FULLSTACK <br /> <span className="text-white/95">ARCHITECT</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-[#a89a7d] font-serif italic leading-relaxed mb-16 px-4"
          >
            "Forging high-performance artifacts from the ether of code. Turning complex visions into legendary digital kingdoms."
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-8"
          >
            <button 
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative px-12 py-5 bg-[#8a1a1a] border border-[#ffcd38]/50 text-[#ffcd38] font-black uppercase tracking-[0.3em] text-xs hover:bg-[#a81a1a] transition-all duration-500 shadow-[0_20px_40px_rgba(138,26,26,0.3)]"
            >
              <span className="flex items-center gap-4 relative z-10">
                <Sword size={18} className="group-hover:rotate-45 transition-transform duration-500" />
                View Grimoire
              </span>
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="group px-12 py-5 border border-[#d4c4a8]/20 text-[#d4c4a8] font-black uppercase tracking-[0.3em] text-xs hover:border-orange-500 hover:text-orange-500 transition-all duration-500"
            >
              <span className="flex items-center gap-4">
                <Feather size={18} /> Send Envoy
              </span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* 🛡️ ABOUT SECTION */}
      <section id="about" className="py-40 bg-[#050505] relative overflow-hidden border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 aspect-[4/5] bg-[#0c0c0e] border border-[#d4a017]/20 p-4 shadow-[0_30px_60px_rgba(0,0,0,0.8)]">
                <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#d4a017] -translate-x-4 -translate-y-4" />
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#d4a017] translate-x-4 translate-y-4" />
                
                <img 
                  src="/images/profile.jpg" 
                  alt="The Architect" 
                  className="w-full h-full object-cover grayscale brightness-50 hover:grayscale-0 hover:brightness-100 transition-all duration-1000"
                />
                
                <div className="absolute -bottom-10 -left-10 bg-[#0a0a0a] border border-[#d4a017]/40 p-8 shadow-2xl hidden md:block backdrop-blur-xl">
                  <p className="text-orange-500 font-black text-[9px] uppercase tracking-[0.4em] mb-3">Current Status</p>
                  <h3 className="text-[#f3e7ad] font-serif text-2xl font-bold italic">Level 24 Fullstack Mage</h3>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-8">
                <History className="text-orange-500" size={18} />
                <span className="text-orange-500 font-serif italic tracking-[0.4em] text-[10px] font-black uppercase">The Biography</span>
              </div>
              
              <h2 className="text-5xl md:text-6xl font-serif font-bold text-[#f3e7ad] mb-10 leading-[1.1] uppercase">
                A Journey Through <br /> <span className="text-white">The Logical Void</span>
              </h2>

              <div className="space-y-8 text-[#a89a7d] font-serif text-lg leading-relaxed italic border-l border-orange-500/20 pl-8">
                <p>"In a world built upon logic and algorithms, I chose the path of a code forger — dedicating years to mastering the craft of building resilient digital realms."</p>
                <p>Like a master blacksmith, I transform raw ideas into powerful digital creations. Each line of code is carefully crafted, blending logic and creativity to form systems built to endure.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 📜 SKILLS SECTION */}
      <section id="skills" className="py-40 bg-[#080808] relative">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex flex-col items-center mb-24">
            <Crown className="text-[#d4a017] mb-6 opacity-50" size={40} />
            <h2 className="text-4xl md:text-5xl font-serif font-black text-[#f3e7ad] uppercase tracking-[0.2em]">Mastered Disciplines</h2>
            <div className="w-24 h-[1px] bg-orange-500/50 mt-6" />
          </div>
          
          <motion.div layout className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <AnimatePresence mode='popLayout'>
              {displayedSkills.map((skill) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  key={skill.name}
                >
                  <SkillCard skill={skill} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <div className="mt-20 flex justify-center">
            <button 
              onClick={() => setShowAllSkills(!showAllSkills)}
              className="group flex items-center gap-4 text-[#d4a017] font-black text-[10px] uppercase tracking-[0.5em] hover:text-white transition-all px-8 py-4 border border-[#d4a017]/20 hover:border-[#d4a017]"
            >
              <LayoutGrid size={14} />
              {showAllSkills ? 'Close Grimoire' : 'Reveal All Attributes'}
              <ChevronDown size={14} className={cn("transition-transform duration-500", showAllSkills && "rotate-180")} />
            </button>
          </div>
        </div>
      </section>

      {/* 🗺️ PROJECTS SECTION */}
      <section id="projects" className="py-40 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
            <div className="flex items-center gap-8">
              <div className="p-5 bg-[#1a1a1a] border border-[#d4a017]/30 shadow-2xl">
                <MapIcon className="text-orange-500" size={32} />
              </div>
              <div>
                <span className="text-orange-500 font-serif italic text-[10px] font-black uppercase tracking-[0.5em]">Quest Log</span>
                <h2 className="text-5xl font-serif font-black text-white uppercase tracking-tighter mt-2">Active Expeditions</h2>
              </div>
            </div>
            <div className="hidden lg:block h-[1px] flex-1 mx-16 bg-gradient-to-r from-orange-500/20 to-transparent" />
          </div>
          
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <AnimatePresence mode='popLayout'>
              {displayedProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  key={project.id}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <div className="mt-24 flex justify-center">
            <button 
              onClick={() => setShowAllProjects(!showAllProjects)}
              className="px-12 py-5 bg-[#111] border border-white/5 text-[#a89a7d] font-black uppercase tracking-[0.4em] text-[10px] hover:text-white hover:border-[#d4a017]/50 transition-all flex items-center gap-4 shadow-2xl"
            >
              <Sparkles size={14} className="text-orange-500" />
              {showAllProjects ? 'Minimize Archives' : 'Behold All Artifacts'}
            </button>
          </div>
        </div>
      </section>

      {/* 🏮 CONTACT SECTION */}
      <section id="contact" className="py-40 bg-black">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-[#0c0c0e] border border-[#d4a017]/20 p-10 md:p-24 relative overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.8)]"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
               <Crown size={120} />
            </div>

            <div className="relative z-10 text-center">
              <Flame className="text-orange-600 mx-auto mb-10 animate-pulse" size={50} />
              <h2 className="text-4xl md:text-5xl font-serif font-black text-[#f3e7ad] mb-8 uppercase tracking-[0.2em]">Commission a Masterpiece</h2>
              <p className="text-[#a89a7d] mb-16 font-serif italic text-lg opacity-80">
                Ready to embark on a new quest? Speak your terms and the archives shall respond.
              </p>

              <form ref={formRef} onSubmit={sendEmail} className="space-y-8 text-left">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[9px] uppercase tracking-[0.4em] font-black text-orange-500/80 ml-1">Identity (Name)</label>
                    <input 
                      name="from_name" // Sesuaikan dengan template EmailJS
                      required
                      type="text" 
                      placeholder="Your Name" 
                      className="w-full bg-[#050505] border border-white/5 p-5 text-[#f3e7ad] focus:border-[#d4a017] outline-none transition-all font-serif placeholder:opacity-20 italic" 
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[9px] uppercase tracking-[0.4em] font-black text-orange-500/80 ml-1">Ravens Nest (Email)</label>
                    <input 
                      name="from_email" // Sesuaikan dengan template EmailJS
                      required
                      type="email" 
                      placeholder="email@kingdom.com" 
                      className="w-full bg-[#050505] border border-white/5 p-5 text-[#f3e7ad] focus:border-[#d4a017] outline-none transition-all font-serif placeholder:opacity-20 italic" 
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[9px] uppercase tracking-[0.4em] font-black text-orange-500/80 ml-1">The Contract (Message)</label>
                  <textarea 
                    name="message" // Sesuaikan dengan template EmailJS
                    required
                    rows={5} 
                    placeholder="Describe your vision..." 
                    className="w-full bg-[#050505] border border-white/5 p-5 text-[#f3e7ad] focus:border-[#d4a017] outline-none transition-all font-serif placeholder:opacity-20 italic resize-none" 
                  />
                </div>
                <button 
                  type="submit"
                  disabled={isSending}
                  className="w-full py-7 bg-gradient-to-b from-[#d4a017] to-[#8a6d3b] text-black font-black uppercase tracking-[0.5em] text-xs hover:brightness-125 transition-all shadow-[0_20px_40px_rgba(212,160,23,0.2)] active:scale-95 flex items-center justify-center gap-4 disabled:opacity-50"
                >
                  {isSending ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black"></div>
                  ) : (
                    <>
                      <Gem size={18} />
                      Seal the Contract
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 📜 Footer Mini */}
      <footer className="py-12 bg-black text-center border-t border-white/5">
        <p className="text-[9px] font-black uppercase tracking-[0.8em] text-white/20">
          © 2026 DreamySand — Built with Mana & Logic
        </p>
      </footer>
    </div>
  );
};

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}