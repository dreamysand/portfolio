import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, BookOpen } from 'lucide-react';
import { TimelineEvent } from '../types';

interface TimelineItemProps {
  event: TimelineEvent;
  index: number;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({ event, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="relative pl-16 pb-20 border-l border-dashed border-[#d4a017]/10 last:pb-8 group"
    >
      {/* 🛡️ Era Marker (The Seal) */}
      <div className="absolute left-[-11px] top-0 w-5 h-5 bg-[#050505] flex items-center justify-center z-10 transition-transform duration-500 group-hover:scale-125">
        <div className="absolute inset-0 bg-[#d4a017]/10 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity" />
        <Shield 
          size={16} 
          className="text-[#d4a017] fill-[#050505] group-hover:fill-[#d4a017] group-hover:text-black transition-all duration-500" 
        />
      </div>
      
      {/* 📅 Era Metadata */}
      <div className="flex items-center gap-4 mb-5">
        <div className="h-[1px] w-8 bg-gradient-to-r from-[#d4a017]/40 to-transparent" />
        <span className="text-orange-500 font-serif italic text-[11px] font-black tracking-[0.4em] uppercase">
          {event.year} — The Great Forge
        </span>
        <Sparkles size={10} className="text-orange-500/50 animate-pulse" />
      </div>
      
      {/* 📜 The Event Scroll */}
      <div className="bg-[#0c0c0e] border border-[#d4a017]/10 p-8 relative group-hover:border-[#d4a017]/40 transition-all duration-700 shadow-[20px_20px_50px_rgba(0,0,0,0.5)]">
        {/* Subtle Paper Texture Effect */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-[0.03] pointer-events-none" />
        
        {/* Corner Accent (Top Right) */}
        <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-30 transition-opacity">
          <BookOpen size={14} className="text-[#d4a017]" />
        </div>
        
        <h4 className="text-xl font-serif font-extrabold text-[#f3e7ad] mb-4 group-hover:text-white transition-colors uppercase tracking-widest leading-tight">
          {event.title}
        </h4>
        
        <p className="text-[#8e846d] font-serif text-sm leading-relaxed italic border-l-2 border-[#d4a017]/10 pl-6 group-hover:text-[#a89a7d] group-hover:border-[#d4a017]/40 transition-all duration-500">
          "{event.description}"
        </p>

        {/* Quest Status Indicator */}
        <div className="mt-6 flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-green-900 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
          <span className="text-[8px] font-black text-white/30 uppercase tracking-[0.2em]">Objective Completed</span>
        </div>
      </div>

      {/* Vertical Connection Line Shadow */}
      <div className="absolute left-[-1px] top-5 bottom-0 w-[2px] bg-gradient-to-b from-[#d4a017]/30 via-[#d4a017]/5 to-transparent -z-10 group-hover:from-orange-500/50 transition-all duration-700" />
    </motion.div>
  );
};