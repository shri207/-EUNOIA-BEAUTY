import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

const links = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out flex justify-center w-full',
          scrolled ? 'py-6 px-6' : 'py-8 px-6 md:px-10'
        )}
      >
        <div className={cn(
          "flex items-center justify-between w-full transition-all duration-500",
          scrolled ? "max-w-4xl bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-8 py-3" : "max-w-7xl bg-transparent"
        )}>
          <a href="#" className="flex items-center gap-4 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-400 flex items-center justify-center border border-white/30">
              <span className="text-xs font-bold tracking-widest text-white">EB</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-light tracking-[0.2em] uppercase text-white">Eunoia</h1>
              <p className="text-[9px] uppercase tracking-[0.3em] text-blue-400">Beauty Bar</p>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-widest text-slate-300 hover:text-blue-400 transition-colors relative group"
              >
                {link.name}
              </a>
            ))}
            <div className="w-px h-4 bg-white/20" />
            <a
              href="#appointment"
              className="text-xs uppercase tracking-widest font-bold text-blue-400 hover:text-blue-300 transition-colors"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-slate-300 hover:text-white"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-dark-bg/95 backdrop-blur-2xl flex flex-col justify-center items-center p-6"
          >
            <button
              className="absolute top-6 right-6 p-2 text-white/50 hover:text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <div className="flex flex-col items-center gap-8 text-center">
              {links.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-2xl font-light uppercase tracking-[0.2em] hover:text-blue-400 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                href="#appointment"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 px-8 py-4 rounded-xl bg-blue-500 text-white font-bold text-xs uppercase tracking-widest hover:bg-blue-400 transition-all shadow-lg shadow-blue-500/20"
                onClick={() => setMobileMenuOpen(false)}
              >
                Book Appointment
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
