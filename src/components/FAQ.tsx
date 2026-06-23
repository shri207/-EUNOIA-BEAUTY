import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'Do I need an appointment?',
    a: 'While we do accept walk-ins based on availability, we highly recommend booking an appointment to ensure you receive your desired service without any wait time.'
  },
  {
    q: 'Do you offer manicure and pedicure?',
    a: 'Yes, our Nail Bar offers a wide range of services including French manicures, pedicures, gel polish, and comprehensive nail care.'
  },
  {
    q: 'Are walk-ins accepted?',
    a: 'Walk-ins are welcome, but priority is given to booked appointments. To guarantee a spot, please book ahead via our website or WhatsApp.'
  },
  {
    q: 'What beauty treatments are available?',
    a: 'We offer facials, cleanups, advanced skin care treatments, and eyebrow threading/styling, all tailored to your skin type.'
  },
  {
    q: 'What are your business hours?',
    a: 'We are open every day from 10 AM to 9 PM. Holiday hours may vary, so please check our social media for updates.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 relative" id="faq">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-light tracking-wide">
            Common Questions
          </h2>
        </motion.div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
              >
                <span className="font-light tracking-wide text-sm sm:text-base pr-8">{faq.q}</span>
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  {openIndex === i ? (
                    <Minus className="w-4 h-4 text-blue-400" />
                  ) : (
                    <Plus className="w-4 h-4 text-slate-400" />
                  )}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="p-6 pt-0 text-slate-400 text-sm font-light leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
