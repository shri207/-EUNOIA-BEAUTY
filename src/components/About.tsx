import { motion } from 'motion/react';

const stats = [
  { value: '5000+', label: 'Happy Clients' },
  { value: '8+', label: 'Beauty Specialists' },
  { value: '6+', label: 'Years Experience' },
  { value: '4.0★', label: 'Customer Rating' },
];

export default function About() {
  return (
    <section className="py-32 relative" id="about">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Text Content */}
          <div className="flex flex-col gap-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-[10px] tracking-[0.3em] text-blue-400 uppercase mb-4">
                About Eunoia
              </h2>
              <h3 className="text-4xl md:text-5xl font-light leading-tight tracking-wide">
                Where Beauty, Relaxation and Creativity Come Together.
              </h3>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-slate-400 text-sm font-light leading-relaxed max-w-lg"
            >
              Eunoia Beauty Bar is a destination designed for the modern individual. We combine advanced techniques with a relaxing atmosphere to provide a highly personalized experience for every client.
            </motion.p>
          </div>

          {/* Right: Stats Grid */}
          <div className="grid grid-cols-2 gap-4 relative">
            <div className="absolute inset-0 bg-indigo-500/10 blur-[100px] rounded-full" />
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass-card p-6 flex flex-col gap-1 hover:bg-white/10 transition-all cursor-default"
              >
                <span className="text-2xl md:text-3xl font-light text-white">
                  {stat.value.replace('★', '')}
                  {stat.value.includes('★') && <span className="text-blue-400 text-lg ml-1">★</span>}
                </span>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
