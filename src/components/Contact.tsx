import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Instagram, Facebook, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section className="py-32 relative" id="contact">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-12"
        >
          <div>
            <h2 className="text-[10px] tracking-[0.3em] text-blue-400 uppercase mb-4">Find Us</h2>
            <h3 className="text-4xl md:text-5xl font-light mb-4">
              Visit Us
            </h3>
            <p className="text-slate-400 text-sm font-light leading-relaxed">
              We look forward to welcoming you to our beauty haven.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <div className="glass-card p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4 text-blue-400" />
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-widest text-slate-500 mb-1">Address</h4>
                <p className="text-sm font-light text-slate-300">Kuwait City<br />Block 4</p>
              </div>
            </div>
            
            <div className="glass-card p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                <Phone className="w-4 h-4 text-blue-400" />
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-widest text-slate-500 mb-1">Phone & WhatsApp</h4>
                <a href="tel:+96565763661" className="text-sm font-light text-slate-300 hover:text-blue-400 transition-colors block">
                  +965 6576 3661
                </a>
              </div>
            </div>

            <div className="glass-card p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                <Clock className="w-4 h-4 text-blue-400" />
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-widest text-slate-500 mb-1">Business Hours</h4>
                <p className="text-sm font-light text-slate-300">10 AM – 9 PM<br />Everyday</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="h-[400px] lg:h-full min-h-[400px] rounded-[3rem] overflow-hidden bg-white/5 border border-white/10 relative"
        >
          {/* Conceptual map placeholder with futuristic styling */}
          <div className="absolute inset-0 bg-[#030712]" />
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,theme(colors.blue.500)_0%,transparent_60%)]" />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-6 h-6 bg-blue-500 rounded-full relative animate-pulse flex items-center justify-center">
              <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-75" />
              <div className="w-2 h-2 bg-white rounded-full relative z-10" />
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 mt-4 px-4 py-2 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold text-white whitespace-nowrap shadow-lg">
              Eunoia Beauty Bar
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
