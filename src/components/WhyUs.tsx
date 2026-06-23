import { motion } from 'motion/react';
import { Heart, ShieldCheck, Sparkles, Shield } from 'lucide-react'; // Simulating circular cards

const reasons = [
  { title: 'Personalized Care', icon: Heart },
  { title: 'Professional Team', icon: ShieldCheck },
  { title: 'Relaxing Environment', icon: Sparkles },
  { title: 'Premium Products', icon: Shield },
  { title: 'Hygiene Standards', icon: ShieldCheck },
  { title: 'Customer Satisfaction', icon: Heart },
];

export default function WhyUs() {
  return (
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-light tracking-wide">
            Why Choose Us
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 max-w-4xl mx-auto">
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center mb-6 relative overflow-hidden group-hover:bg-white/10 transition-colors cursor-default">
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <Icon className="w-8 h-8 text-slate-300 group-hover:text-blue-400 group-hover:scale-110 transition-all duration-500 relative z-10" />
                </div>
                <h4 className="text-xs sm:text-sm font-light tracking-wide text-slate-400 group-hover:text-white transition-colors">
                  {reason.title}
                </h4>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
