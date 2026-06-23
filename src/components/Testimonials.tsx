import { motion } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCards } from 'swiper/modules';
import { Star, Quote } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/effect-cards';

const testimonials = [
  {
    name: 'Fatima Al-B.',
    text: 'Had an amazing experience. The manicure, pedicure and hairstyling were done perfectly. Staff were professional and detail-oriented.',
    rating: 5
  },
  {
    name: 'Sarah M.',
    text: 'The futuristic vibe and the aurora lighting make you feel like you are in another dimension. The facial treatment was divine.',
    rating: 5
  },
  {
    name: 'Nour K.',
    text: 'Best hair studio in Kuwait City. They listened to exactly what I wanted and the results exceeded my expectations.',
    rating: 5
  },
  {
    name: 'Amira T.',
    text: 'A truly relaxing environment. The head massage relieved all my stress. Highly recommend Eunoia for a premium escape.',
    rating: 4
  },
  {
    name: 'Layla H.',
    text: 'Impeccable hygiene standards and super friendly staff. The gel polish lasted for weeks without chipping.',
    rating: 5
  },
  {
    name: 'Dalia R.',
    text: 'Loved the attention to detail. The whole beauty journey is curated so perfectly. I will definitely be coming back.',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-light mb-6 leading-tight">
            Loved by our <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-white">Clients</span>
          </h2>
          <p className="text-slate-400 text-sm font-light max-w-md leading-relaxed">
            Don't just take our word for it. Read what our beautiful clients have to say about their experience at Eunoia.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-full max-w-sm mx-auto lg:max-w-none"
        >
          <Swiper
            effect={'cards'}
            grabCursor={true}
            modules={[EffectCards, Autoplay]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            className="w-[300px] sm:w-[340px]"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i} className="rounded-[2.5rem] bg-white/5 backdrop-blur-2xl border border-white/10 p-8 flex flex-col relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/10 blur-3xl pointer-events-none transition-opacity duration-500 opacity-0 group-hover:opacity-100" />
                <Quote className="w-8 h-8 text-blue-400/30 mb-6" />
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, index) => (
                    <Star 
                      key={index} 
                      className={`w-3.5 h-3.5 ${index < t.rating ? 'text-blue-400 fill-blue-400' : 'text-white/20'}`} 
                    />
                  ))}
                </div>
                <p className="text-slate-300 font-light text-sm leading-relaxed mb-8 flex-grow">"{t.text}"</p>
                <div className="border-t border-white/10 pt-4 mt-auto">
                  <span className="text-[10px] uppercase tracking-widest text-blue-400">{t.name}</span>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
