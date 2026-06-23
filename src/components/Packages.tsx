import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const packages = [
  {
    name: 'Essential',
    price: 'KD 12',
    features: ['Hair Wash', 'Styling', 'Manicure'],
    highlight: false
  },
  {
    name: 'Premium',
    price: 'KD 25',
    features: ['Facial', 'Hair Treatment', 'Pedicure', 'Basic Styling'],
    highlight: true
  },
  {
    name: 'Signature',
    price: 'KD 40',
    features: ['Hair Styling', 'Premium Facial', 'Gel Polish', 'Massage'],
    highlight: false
  }
];

export default function Packages() {
  return (
    <section className="py-32 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(125,249,255,0.05),transparent_50%)]" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-light tracking-wide">
            Curated Packages
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative p-8 rounded-[2.5rem] border transition-all duration-300 hover:-translate-y-2 ${
                pkg.highlight 
                  ? 'bg-gradient-to-br from-indigo-600/20 to-transparent backdrop-blur-2xl border-white/20' 
                  : 'bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10'
              }`}
            >
              {pkg.highlight && (
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/10 blur-3xl pointer-events-none" />
              )}
              {pkg.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-lg shadow-blue-500/20">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-xl font-light tracking-wide mb-2">{pkg.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-3xl font-light text-white">{pkg.price}</span>
              </div>

              <ul className="flex flex-col gap-4 mb-8">
                {pkg.features.map(feature => (
                  <li key={feature} className="flex items-center gap-3 text-slate-400 text-xs">
                    <div className="flex-shrink-0 w-4 h-4 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <Check className="w-2 h-2 text-blue-400" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#appointment"
                className={`w-full py-3 rounded-xl flex items-center justify-center font-bold text-xs uppercase tracking-widest transition-all ${
                  pkg.highlight
                    ? 'bg-blue-500 text-white hover:bg-blue-400 shadow-lg shadow-blue-500/20'
                    : 'bg-white/5 text-slate-300 hover:text-white border border-white/10 hover:bg-white/10'
                }`}
              >
                Choose {pkg.name}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
