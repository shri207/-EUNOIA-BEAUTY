import { motion } from 'motion/react';

const steps = [
  { id: '01', title: 'Consultation', desc: 'Understanding your unique beauty goals.' },
  { id: '02', title: 'Treatment', desc: 'Precision execution by our experts.' },
  { id: '03', title: 'Beauty Session', desc: 'Relax and enjoy the transformation.' },
  { id: '04', title: 'Styling', desc: 'Adding the perfect finishing details.' },
  { id: '05', title: 'Final Touch', desc: 'Ready to shine.' },
];

export default function Timeline() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-white/[0.02]" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-light tracking-wide">
            The Beauty Journey
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-[28px] left-[28px] w-[calc(100%-56px)] h-px bg-white/10 hidden lg:block" />
          
          <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-4 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 relative group-hover:bg-white/10 transition-all cursor-default">
                  <span className="font-light text-blue-400">{step.id}</span>
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 rounded-full bg-blue-500/0 group-hover:bg-blue-500/20 blur-md transition-colors" />
                </div>
                <h4 className="text-sm font-light tracking-wide mb-2 text-white">
                  {step.title}
                </h4>
                <p className="text-xs text-slate-500 max-w-[150px]">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
