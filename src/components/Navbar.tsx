import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Crown, Shield, Sparkles, Gem } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const navLinks = [
  { name: 'Biography', href: '/#about', icon: '📜' },
  { name: 'Attributes', href: '/#skills', icon: '⚔️' },
  { name: 'Grimoire', href: '/#projects', icon: '📖' },
  { name: 'Chronicles', href: '/#experience', icon: '🏛️' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    if (href.startsWith('/#')) {
      const id = href.substring(2);
      if (location.pathname === '/') {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-[100] transition-all duration-700 antialiased',
        scrolled
          ? 'bg-[#050505]/90 backdrop-blur-xl border-b border-[#d4a017]/20 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.6)]'
          : 'bg-transparent py-8'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* 👑 Royal Emblem & Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-4 group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-b from-[#d4a017] to-[#8a6d3b] p-[1px] shadow-[0_0_20px_rgba(212,160,23,0.3)] group-hover:shadow-[0_0_30px_rgba(212,160,23,0.5)] transition-all duration-500">
                <div className="w-full h-full bg-[#050505] flex items-center justify-center group-hover:bg-transparent transition-colors">
                  <Crown className="text-[#d4a017] w-6 h-6 group-hover:text-black transition-colors" />
                </div>
              </div>
              {/* LVL Badge */}
              <div className="absolute -bottom-1 -right-2 bg-red-700 text-[#f3e7ad] text-[9px] font-black px-1.5 py-0.5 border border-[#f3e7ad]/30 shadow-lg tracking-tighter">
                LV.24
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-serif font-black tracking-[0.3em] text-[#f3e7ad] leading-none uppercase group-hover:text-white transition-colors">
                DREAMY<span className="text-orange-500">SAND</span>
              </span>
              <span className="text-[9px] text-orange-500/70 uppercase tracking-[0.4em] font-black mt-1.5">The Great Architect</span>
            </div>
          </Link>

          {/* 🛡️ Desktop Navigation */}
          <div className="hidden md:flex items-center gap-12">
            <div className="flex items-center gap-10 border-r border-white/5 pr-12">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className="group relative flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-[#a89a7d] hover:text-[#f3e7ad] transition-all"
                >
                  <span className="text-orange-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">✦</span>
                  {link.name}
                  <motion.div 
                    className="absolute -bottom-1.5 left-0 w-0 h-[1px] bg-orange-500 group-hover:w-full transition-all duration-500"
                  />
                </Link>
              ))}
            </div>

            {/* CTA Button ala Inventory Item */}
            <button className="relative px-6 py-2.5 bg-[#1a1a1a] border border-[#d4a017]/30 text-[#d4a017] text-[10px] font-black uppercase tracking-[0.3em] hover:bg-[#d4a017] hover:text-black transition-all duration-500 group overflow-hidden">
               <span className="relative z-10 flex items-center gap-2">
                 <Gem size={12} />
                 Enlist
               </span>
               <div className="absolute inset-0 translate-y-full group-hover:translate-y-0 bg-[#d4a017] transition-transform duration-300 -z-0" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            className="md:hidden text-[#d4a017] w-12 h-12 flex items-center justify-center border border-[#d4a017]/20 bg-[#0f0f0f] active:scale-90 transition-all"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* 📜 Mobile Parchment Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[55] md:hidden"
            />
            
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-[80%] max-w-sm bg-[#0a0a0a] border-l border-[#d4a017]/30 shadow-[-20px_0_50px_rgba(0,0,0,0.9)] md:hidden z-[60]"
            >
              <div className="p-10 flex flex-col h-full">
                <div className="flex justify-between items-center mb-16">
                  <span className="text-[10px] font-black text-orange-500 tracking-[0.4em] uppercase">Navigation</span>
                  <button onClick={() => setIsOpen(false)} className="text-[#d4a017] p-2 hover:rotate-90 transition-transform duration-300">
                    <X size={28} />
                  </button>
                </div>
                
                <div className="space-y-12">
                  {navLinks.map((link, i) => (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      key={link.name}
                    >
                      <Link
                        to={link.href}
                        onClick={() => handleLinkClick(link.href)}
                        className="flex items-center gap-6 text-3xl font-serif font-bold text-[#a89a7d] hover:text-[#f3e7ad] transition-all group"
                      >
                        <span className="text-2xl group-hover:scale-125 transition-transform duration-300 filter grayscale group-hover:grayscale-0">
                          {link.icon}
                        </span>
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-auto">
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-[#d4a017]/30 to-transparent mb-10" />
                  <button className="w-full bg-[#8a1a1a] text-[#ffcd38] py-6 font-black uppercase tracking-[0.3em] text-xs border border-[#ffcd38]/40 shadow-[0_10px_30px_rgba(138,26,26,0.4)] flex items-center justify-center gap-3 active:scale-95 transition-all">
                    <Gem size={18} className="animate-pulse" />
                    Enlist Hero
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};