import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Navbar height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/images/mining/m1.webp)',
        }}
      >
        {/* Dark Green Overlay - 85% opacity */}
        <div className="absolute inset-0 bg-kepet-green-dark/85"></div>
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 leading-tight"
        >
          Pioneering Progress, Forging a Stalwart Legacy
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-white/95 mb-4 font-medium"
        >
          Where Innovation Meets Resilience
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-white/90 mb-10 max-w-3xl mx-auto"
        >
          Dynamic solutions across Engineering, Real Estate, Mining, Construction, Agriculture, and Trade
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-2xl mx-auto"
        >
          <button
            onClick={() => scrollToSection('services')}
            className="w-full sm:w-auto min-h-[48px] px-8 py-4 bg-kepet-gold text-white rounded-lg font-semibold text-lg hover:bg-kepet-gold-dark transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-flex items-center justify-center gap-2 text-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-kepet-gold"
          >
            Explore Services
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => scrollToSection('projects')}
            className="w-full sm:w-auto min-h-[48px] px-8 py-4 border-2 border-white text-white rounded-lg font-semibold text-lg inline-flex items-center justify-center text-center hover:bg-white hover:text-kepet-green transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
          >
            Our Projects
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.button
          onClick={() => scrollToSection('introduction')}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-white/80 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-kepet-gold rounded-full p-2"
          aria-label="Scroll down"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.button>
      </motion.div>
    </section>
  );
}
