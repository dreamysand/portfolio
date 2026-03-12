import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  ChevronRight, 
  X, 
  Maximize2,
  Sword,
  Scroll as ScrollIcon,
  ShieldCheck,
  Gem
} from 'lucide-react';
import { projects } from '../data/projects';

export const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);

  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center font-serif text-[#d4a017] antialiased">
        <div className="text-center p-12 border-2 border-double border-[#d4a017]/30 bg-[#0c0c0c] shadow-2xl">
          <h1 className="text-4xl font-bold mb-8 uppercase tracking-[0.3em]">Artifact Lost in Time</h1>
          <Link to="/" className="inline-flex items-center gap-3 text-orange-500 hover:text-white transition-all group font-black uppercase tracking-widest text-xs">
            <Sword size={18} className="group-hover:-translate-x-2 transition-transform duration-300" />
            Return to Kingdom
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#050505] text-[#d4c4a8] pt-32 pb-40 min-h-screen relative overflow-x-hidden antialiased">
      {/* 📜 Custom Scrollbar Injection */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(212, 160, 23, 0.05); }
        .custom-scrollbar::-webkit-scrollbar-thumb { 
          background: #d4a017; 
          border-radius: 0px;
        }
      `}</style>

      {/* Background Decor */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Magic_Circle_1.svg/1024px-Magic_Circle_1.svg.png')] opacity-[0.02] invert -z-10 pointer-events-none animate-[spin_120s_linear_infinite]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* 🗺️ Breadcrumbs: Optimized Tracking */}
        <div className="flex items-center gap-4 text-[#8e846d] text-[10px] uppercase tracking-[0.4em] font-black mb-20 border-b border-[#d4a017]/10 pb-6">
          <Link to="/" className="hover:text-orange-500 transition-colors">The Kingdom</Link>
          <ChevronRight size={10} className="text-orange-500 opacity-50" />
          <span className="text-[#f3e7ad]/60">Archives</span>
          <ChevronRight size={10} className="text-orange-500 opacity-50" />
          <span className="text-orange-500">{project.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-40 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <ScrollIcon className="text-orange-500/70" size={20} />
              <span className="text-orange-500 font-serif italic tracking-[0.4em] text-xs uppercase font-bold">Documented Legacy</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight mb-10 text-[#f3e7ad] leading-[0.9] uppercase">
              {project.title}
            </h1>
            
            <div className="relative p-10 bg-[#0c0c0c] border-l-2 border-[#d4a017]/50 mb-12 italic shadow-xl">
              <p className="text-[#a89a7d] text-lg md:text-xl leading-relaxed font-serif tracking-wide">
                "{project.fullDescription}"
              </p>
            </div>

            <div className="flex flex-wrap gap-6">
              { project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative px-10 py-5 bg-[#8a1a1a] text-[#ffcd38] border border-[#ffcd38]/40 font-black uppercase tracking-[0.3em] text-[10px] flex items-center gap-3 transition-all hover:bg-[#a81a1a] active:scale-95 shadow-lg"
                >
                  Visit Realm <ExternalLink size={14} />
                </a>
              ) }
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 bg-transparent text-[#a89a7d] border border-[#d4a017]/20 font-black uppercase tracking-[0.3em] text-[10px] flex items-center gap-3 hover:text-white hover:border-[#d4a017]/50 transition-all active:scale-95"
              >
                Inspect Source <Github size={14} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative group cursor-zoom-in"
            onClick={() => setSelectedImg(project.image)}
          >
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-[#d4a017]/30 z-20" />
            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-[#d4a017]/30 z-20" />
            
            <div className="aspect-video bg-[#0f0f0f] p-2 border border-white/5 shadow-2xl overflow-hidden">
              <div className="w-full h-full overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-40" />
                <div className="absolute bottom-6 left-6 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="p-2 bg-[#d4a017] text-black">
                    <Maximize2 size={16} />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Enlarge Artifact</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 📸 Visual Gallery: Snap Scroll with Better UI */}
        <div className="mb-48">
          <div className="flex items-center gap-6 mb-16">
            <Gem className="text-[#d4a017]/60" size={24} />
            <h2 className="text-3xl font-serif font-bold text-[#f3e7ad] uppercase tracking-[0.2em]">Visual Records</h2>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-[#d4a017]/20 to-transparent" />
          </div>
          
          <div className="flex overflow-x-auto gap-10 pb-12 custom-scrollbar snap-x snap-mandatory">
            {project.gallery.map((img, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedImg(img)}
                className="flex-none w-[90%] md:w-[650px] aspect-video bg-[#0c0c0c] border border-white/5 p-2 cursor-zoom-in snap-center group relative shadow-2xl"
              >
                <img
                  src={img}
                  alt={`Record ${i}`}
                  className="w-full h-full object-cover filter brightness-90 group-hover:brightness-110 transition-all duration-700"
                />
                <div className="absolute bottom-4 right-4 bg-black/90 border border-[#d4a017]/30 px-4 py-2 text-[9px] font-black text-[#d4a017] tracking-[0.3em]">
                  REC_{String(i + 1).padStart(3, '0')}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ⚒️ Details & Tech Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-32">
          <div className="lg:col-span-2 space-y-16">
            <div className="space-y-4">
              <h2 className="text-4xl font-serif font-bold text-[#f3e7ad] uppercase tracking-tight flex items-center gap-4">
                <ShieldCheck className="text-orange-500" size={28} /> Core Enchantments
              </h2>
              <div className="w-20 h-1 bg-orange-500/20" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {project.features.map((feature, i) => (
                <div key={i} className="relative group">
                  <div className="flex items-start gap-6">
                    <div className="mt-1 w-10 h-10 border border-[#d4a017]/20 flex items-center justify-center shrink-0 group-hover:border-orange-500 transition-colors duration-500">
                      <CheckCircle2 className="text-orange-500/50 group-hover:text-orange-500 transition-colors" size={16} />
                    </div>
                    <div>
                      <h4 className="text-[#f3e7ad] font-serif font-bold mb-3 uppercase tracking-wider text-lg">{feature.title}</h4>
                      <p className="text-[#8e846d] text-sm leading-relaxed italic tracking-wide group-hover:text-[#a89a7d] transition-colors">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <div className="p-10 bg-[#0c0c0c] border border-[#d4a017]/10 relative shadow-2xl">
              <div className="absolute -top-3 left-6 bg-[#d4a017] px-4 py-1 text-black text-[10px] font-black uppercase tracking-[0.3em]">
                Materials Used
              </div>
              <div className="flex flex-wrap gap-4 pt-4">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-orange-950/10 border border-orange-900/30 text-orange-400/80 text-[10px] font-black uppercase tracking-[0.2em] hover:text-orange-300 hover:border-orange-500 transition-all cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 🔍 Artifact Enlarger (Modal) */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-6 sm:p-12 cursor-zoom-out"
            onClick={() => setSelectedImg(null)}
          >
            <button className="absolute top-8 right-8 text-[#d4a017] hover:text-white transition-all hover:rotate-90 duration-300">
              <X size={40} strokeWidth={1} />
            </button>

            <motion.img
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              src={selectedImg}
              className="max-w-full max-h-[85vh] border border-[#d4a017]/30 shadow-[0_0_100px_rgba(0,0,0,1)]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};