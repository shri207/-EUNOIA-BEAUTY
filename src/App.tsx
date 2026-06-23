import { useEffect } from 'react';
import Lenis from 'lenis';
import { motion, useScroll, useSpring } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Timeline from './components/Timeline';
import Gallery from './components/Gallery';
import Packages from './components/Packages';
import Testimonials from './components/Testimonials';
import WhyUs from './components/WhyUs';
import FAQ from './components/FAQ';
import Appointment from './components/Appointment';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-electric-blue selection:text-black">
      {/* Global Scroll Progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-blue-400 origin-left z-[60]"
        style={{ scaleX }}
      />

      {/* Aurora Background */}
      <div className="fixed inset-0 z-[-1] pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] bg-indigo-600/20 blur-[120px] rounded-full animate-blob" />
        <div className="absolute top-[40%] -right-[10%] w-[50vw] h-[50vw] bg-blue-500/20 blur-[100px] rounded-full animate-blob" style={{ animationDelay: '2s' }} />
        <div className="absolute -bottom-[20%] left-[20%] w-[40vw] h-[40vw] bg-purple-500/10 blur-[90px] rounded-full animate-blob" style={{ animationDelay: '4s' }} />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      </div>

      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Services />
        <Timeline />
        <Gallery />
        <Packages />
        <WhyUs />
        <Testimonials />
        <FAQ />
        <Appointment />
        <Contact />
      </main>

      <Footer />

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/96565763661"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-blue-500 rounded-full shadow-lg shadow-blue-500/20 flex items-center justify-center hover:scale-110 transition-all duration-300 group"
      >
        <MessageCircle className="w-6 h-6 text-white group-hover:-translate-y-1 transition-transform duration-300" />
      </a>
    </div>
  );
}
