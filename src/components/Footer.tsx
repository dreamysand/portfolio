import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Crown, 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  ShieldCheck, 
  ScrollText, 
  Map as MapIcon 
} from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#050505] border-t-2 border-double border-[#d4a017]/20 pt-28 pb-16 relative overflow-hidden antialiased">
      {/* 🌫️ Background Atmosphere */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-orange-500/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-500/5 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24">
          
          {/* 🏰 Logo & Manifesto */}
          <div className="col-span-1 md:col-span-2 space-y-10">
            <Link to="/" className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-gradient-to-br from-[#d4a017] to-[#8a6d3b] p-[1px] shadow-[0_0_20px_rgba(212,160,23,0.2)] group-hover:shadow-[0_0_30px_rgba(212,160,23,0.4)] transition-all duration-500">
                <div className="w-full h-full bg-[#050505] flex items-center justify-center group-hover:bg-transparent transition-colors">
                  <Crown className="text-[#d4a017] w-6 h-6 group-hover:text-black transition-colors" />
                </div>
              </div>
              <span className="text-2xl font-serif font-black tracking-[0.3em] text-[#f3e7ad] uppercase">
                DREAMY<span className="text-orange-500">SAND</span>
              </span>
            </Link>

            <p className="text-[#a89a7d] font-serif italic max-w-md leading-relaxed border-l border-[#d4a017]/30 pl-8 tracking-wide text-lg">
              "Scribed in the digital annals of the realm. Forging immutable artifacts through the ancient arts of Full-Stack Sorcery and Defensive Wards."
            </p>
            
            {/* Allied Guilds (Socials) */}
            <div className="flex gap-5">
              {[
                { Icon: Github, label: 'Vault' },
                { Icon: Linkedin, label: 'Alliance' },
                { Icon: Twitter, label: 'Messenger' },
                { Icon: Mail, label: 'Raven' }
              ].map(({ Icon, label }, i) => (
                <a
                  key={i}
                  href="#"
                  className="group relative w-12 h-12 flex items-center justify-center text-[#d4a017] border border-[#d4a017]/20 bg-[#0c0c0c] hover:bg-[#d4a017] hover:text-black transition-all duration-500"
                >
                  <Icon size={18} />
                  {/* JRPG Tooltip */}
                  <span className="absolute -top-12 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-[#1a1a1a] text-[#d4a017] text-[10px] font-black px-3 py-1.5 border border-[#d4a017]/50 pointer-events-none uppercase tracking-[0.2em] translate-y-2 group-hover:translate-y-0 shadow-2xl">
                    {label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* 🗺️ World Map (Nav) */}
          <div className="space-y-10">
            <div className="flex items-center gap-3">
              <MapIcon size={16} className="text-orange-500/70" />
              <h4 className="text-[#f3e7ad] font-serif font-bold uppercase tracking-[0.3em] text-xs">World Map</h4>
            </div>
            <ul className="space-y-6">
              {['About', 'Skills', 'Projects', 'Experience'].map((item) => (
                <li key={item}>
                  <Link
                    to={`/#${item.toLowerCase()}`}
                    className="group text-[#8e846d] font-serif italic text-lg hover:text-orange-500 transition-all flex items-center gap-3 tracking-wide"
                  >
                    <span className="text-[10px] text-orange-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">✦</span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 🛡️ Stronghold (Contact) */}
          <div className="space-y-10">
            <div className="flex items-center gap-3">
              <ShieldCheck size={16} className="text-orange-500/70" />
              <h4 className="text-[#f3e7ad] font-serif font-bold uppercase tracking-[0.3em] text-xs">The Stronghold</h4>
            </div>
            <ul className="space-y-6 font-serif italic text-[#8e846d] text-lg tracking-wide">
              <li className="flex items-center gap-4">
                <div className="w-1.5 h-1.5 bg-[#d4a017]/40 rotate-45" />
                Region: <span className="text-[#a89a7d]">Indonesia</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-1.5 h-1.5 bg-[#d4a017]/40 rotate-45" />
                <span className="underline decoration-[#d4a017]/20 underline-offset-8 group-hover:text-orange-500 group-hover:decoration-orange-500 transition-all">
                  alex.dev@archives.com
                </span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-1.5 h-1.5 bg-[#d4a017]/40 rotate-45" />
                Signal: <span className="text-[#a89a7d]">+62 812 3456 7890</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 📜 Footer Bottom: The Ledger */}
        <div className="pt-12 border-t border-[#d4a017]/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4 opacity-50">
            <ScrollText size={14} className="text-[#d4a017]" />
            <p className="text-[#a89a7d] text-[10px] font-serif tracking-[0.2em] uppercase">
              © Year {new Date().getFullYear()} — Scribed by Alex Dev
            </p>
          </div>
          
          <div className="flex gap-10 text-[10px] font-black uppercase tracking-[0.3em]">
            <a href="#" className="text-[#a89a7d]/40 hover:text-orange-500 transition-colors">Treaty of Privacy</a>
            <a href="#" className="text-[#a89a7d]/40 hover:text-orange-500 transition-colors">Code of Conduct</a>
          </div>
        </div>
      </div>
    </footer>
  );
};