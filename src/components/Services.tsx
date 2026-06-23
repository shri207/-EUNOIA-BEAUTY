import { motion } from 'motion/react';
import { Scissors, Sparkles, Droplets, Heart } from 'lucide-react';

const services = [
  {
    icon: Scissors,
    title: 'Hair Studio',
    items: ['Haircut', 'Hair Styling', 'Hair Coloring', 'Hair Treatments'],
    price: 'Starting KD 8',
    color: 'bg-slate-400/20 text-slate-300'
  },
  {
    icon: Sparkles,
    title: 'Nail Bar',
    items: ['French Manicure', 'Pedicure', 'Gel Polish', 'Nail Care'],
    price: 'Starting KD 6',
    color: 'bg-indigo-400/20 text-indigo-300'
  },
  {
    icon: Droplets,
    title: 'Beauty Treatments',
    items: ['Facial', 'Cleanup', 'Skin Care', 'Eyebrows'],
    price: 'Starting KD 7',
    color: 'bg-blue-400/20 text-blue-300'
  },
  {
    icon: Heart,
    title: 'Relaxation',
    items: ['Head Massage', 'Spa Services', 'Hair Wash', 'Aromatherapy'],
    price: 'Starting KD 8',
    color: 'bg-slate-100/10 text-slate-100'
  }
];

export default function Services() {
  return (
    <section className="py-32 relative" id="services">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-[10px] tracking-[0.3em] text-blue-400 uppercase mb-4">
            Our Offerings
          </h2>
          <h3 className="text-4xl md:text-5xl font-light">
            Premium Services
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6 flex flex-col justify-between group cursor-pointer hover:bg-white/10"
              >
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className={`w-8 h-8 rounded-lg mb-4 flex items-center justify-center ${service.color}`}>
                    <span className="text-xs font-mono">0{i + 1}</span>
                  </div>
                  
                  <h4 className="text-xl font-light tracking-wide mb-6">
                    {service.title}
                  </h4>
                  
                  <ul className="flex flex-col gap-2 mb-8 flex-grow">
                    {service.items.map((item) => (
                      <li key={item} className="text-slate-500 text-xs flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-blue-500/50" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 mt-auto">
                    <span className="text-[10px] uppercase tracking-widest text-blue-400">
                      {service.price}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
