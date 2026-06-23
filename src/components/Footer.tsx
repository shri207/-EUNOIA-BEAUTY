import { motion } from 'motion/react';
import { ArrowUp, Sparkles, Instagram, MessageCircle, Facebook } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative mt-20">
      <div className="max-w-7xl mx-auto px-10 relative z-10 pt-20 pb-10">
        
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16 border-t border-white/10 pt-16">
          <div className="flex flex-col gap-6 md:w-1/3">
            <a href="#" className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-400 flex items-center justify-center border border-white/30">
                <span className="text-xs font-bold tracking-widest text-white">EB</span>
              </div>
              <div>
                <h1 className="text-xl font-light tracking-[0.2em] uppercase text-white">Eunoia</h1>
                <p className="text-[9px] uppercase tracking-[0.3em] text-blue-400">Beauty Bar</p>
              </div>
            </a>
            <p className="text-slate-400 text-xs font-light leading-relaxed">
              Premium care enhanced with technical precision. Personalized experiences tailored to your unique aesthetic DNA.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-12">
            <div className="flex flex-col gap-4">
              <p className="text-[10px] uppercase tracking-widest text-slate-500">Links</p>
              {['Home', 'About', 'Gallery', 'FAQ'].map(link => (
                <a key={link} href={`#${link.toLowerCase()}`} className="text-xs font-light text-slate-300 hover:text-blue-400 transition-colors w-fit">
                  {link}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <p className="text-[10px] uppercase tracking-widest text-slate-500">Social</p>
              <a href="#" className="text-xs font-light text-slate-300 hover:text-blue-400 transition-colors">Instagram</a>
              <a href="https://wa.me/96565763661" className="text-xs font-light text-slate-300 hover:text-blue-400 transition-colors">WhatsApp</a>
              <a href="#" className="text-xs font-light text-slate-300 hover:text-blue-400 transition-colors">Facebook</a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5 text-[9px] uppercase tracking-[0.2em] text-slate-500">
          <p>© 2026 Eunoia Beauty Bar. All Rights Reserved.</p>
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-blue-400 transition-colors group"
          >
            Back to Top 
            <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-blue-500/20 group-hover:border-blue-500 transition-colors">
              <ArrowUp className="w-3 h-3" />
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
}
