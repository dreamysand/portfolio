import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'motion/react';
import { Skill } from '../types';

interface SkillCardProps {
  skill: Skill;
}

export const SkillCard: React.FC<SkillCardProps> = ({ skill }) => {
  // @ts-ignore
  const Icon = Icons[skill.icon] || Icons.Code2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      viewport={{ once: true }}
      className="relative p-8 bg-[#0c0c0e] border border-[#d4a017]/10 flex flex-col items-center text-center gap-6 transition-all duration-500 group overflow-hidden antialiased"
    >
      {/* 💠 Rune Background Glow (Aura Focus) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,160,23,0.08)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      {/* 🛡️ Icon Frame (The Socket) */}
      <div className="relative z-10 w-20 h-20 flex items-center justify-center">
        {/* Decorative Rotating Frame */}
        <div className="absolute inset-0 border border-dashed border-[#d4a017]/20 group-hover:border-[#d4a017]/50 group-hover:rotate-180 transition-all duration-1000 ease-in-out" />
        <div className="absolute inset-2 border border-double border-[#d4a017]/10 group-hover:border-[#d4a017]/30 transition-all duration-700" />
        
        {/* Core Icon Box */}
        <div className="w-12 h-12 bg-[#141414] border border-[#d4a017]/40 flex items-center justify-center text-[#d4a017] group-hover:text-black group-hover:bg-[#d4a017] transition-all duration-300 shadow-2xl z-10">
          <Icon size={22} strokeWidth={1.5} className="group-hover:scale-110 transition-transform duration-500" />
        </div>
      </div>

      <div className="relative z-10 space-y-3">
        <div>
          <h4 className="text-[#f3e7ad] font-serif font-bold text-lg tracking-[0.05em] uppercase group-hover:text-white transition-colors">
            {skill.name}
          </h4>
          
          {/* Ability Level/Tier (Diamond Indicators) */}
          <div className="flex items-center justify-center gap-1.5 mt-2">
            {[1, 2, 3].map((star) => (
              <div 
                key={star} 
                className="w-1.5 h-1.5 bg-[#d4a017]/20 group-hover:bg-orange-500 rotate-45 transition-colors duration-500" 
              />
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-white/5">
          <p className="text-[#8e846d] text-[9px] font-black uppercase tracking-[0.4em] italic leading-none group-hover:text-orange-500/80 transition-colors">
            Class: {skill.category}
          </p>
        </div>
      </div>

      {/* Decorative Symbols (Subtle Details) */}
      <div className="absolute top-2 right-2 opacity-10 group-hover:opacity-40 transition-opacity">
        <Icons.Sparkles size={12} className="text-[#d4a017]" />
      </div>
      <div className="absolute bottom-2 left-2 opacity-5">
        <span className="text-[8px] font-black text-[#d4a017]">ATTR_ID_{skill.name.substring(0,3).toUpperCase()}</span>
      </div>
    </motion.div>
  );
};