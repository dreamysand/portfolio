import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldQuestion, Sword, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-[#0c0c0e] border border-[#d4a017]/20 rounded-none overflow-hidden hover:border-[#d4a017]/60 transition-all duration-700 shadow-2xl flex flex-col h-full antialiased"
    >
      {/* 🏛️ Corner Ornaments (Enhanced for Sharpness) */}
      <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#d4a017] z-20" />
      <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[#d4a017] z-20" />
      <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-[#d4a017] z-20" />
      <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[#d4a017] z-20" />

      {/* 🖼️ Project Illustration */}
      <div className="relative aspect-video overflow-hidden border-b border-[#d4a017]/10">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover grayscale brightness-[0.6] group-hover:grayscale-0 group-hover:scale-110 group-hover:brightness-100 transition-all duration-1000 ease-out"
          referrerPolicy="no-referrer"
        />
        {/* Vignette & Grain Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_20%,rgba(0,0,0,0.8)_100%)] pointer-events-none opacity-60" />
        
        {/* Rank Badge ala RPG Status */}
        <div className="absolute top-4 right-4 bg-black/90 border border-[#d4a017]/50 px-3 py-1.5 flex items-center gap-2 backdrop-blur-sm shadow-xl transform group-hover:scale-110 transition-transform">
           <ShieldQuestion size={10} className="text-orange-500 animate-pulse" />
           <span className="text-[9px] font-black text-[#f3e7ad] uppercase tracking-[0.2em] italic">Rank: A-Class</span>
        </div>
      </div>
      
      {/* 📜 Content (The Artifact Lore) */}
      <div className="p-8 flex-1 flex flex-col relative bg-[#0c0c0e]">
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-orange-950/20 text-orange-400 text-[8px] font-black uppercase tracking-[0.3em] border border-orange-900/40"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <h3 className="text-2xl font-serif font-bold text-[#f3e7ad] mb-4 group-hover:text-orange-500 transition-colors uppercase tracking-tight leading-tight">
          {project.title}
        </h3>
        
        <p className="text-[#8e846d] font-serif text-sm mb-8 line-clamp-2 leading-relaxed italic border-l-2 border-[#d4a017]/20 pl-5 tracking-wide group-hover:text-[#a89a7d] transition-colors">
          "{project.description}"
        </p>
        
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5">
          <Link
            to={`/project/${project.id}`}
            className="group/link flex items-center gap-3 text-[#d4a017] font-black text-[10px] uppercase tracking-[0.4em] hover:text-white transition-all"
          >
            <Sword size={14} className="group-hover/link:-translate-y-1 group-hover/link:rotate-12 transition-transform duration-300" />
            Investigate
          </Link>

          <Compass className="text-[#d4a017]/10 group-hover:text-orange-500/30 group-hover:rotate-45 transition-all duration-700" size={20} />
        </div>
      </div>

      {/* Glow Effect (Sweeping Aura) */}
      <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/5 to-transparent -rotate-45 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[2000ms] pointer-events-none" />
    </motion.div>
  );
};