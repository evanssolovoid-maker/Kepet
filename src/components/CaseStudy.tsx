import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';

export default function CaseStudy() {
  const keyResults = [
    'Environmental stewardship',
    'Community empowerment',
    'Economic contribution',
  ];

  return (
    <section id="projects" className="py-16 md:py-24 bg-kepet-green-dark text-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center max-w-6xl mx-auto">
          {/* Image Left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img
                src="/images/mining/m3.webp"
                alt="Sustainable Mining in South Sudan"
                className="w-full h-[400px] object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800';
                }}
              />
              <div className="absolute inset-0 bg-kepet-green/20"></div>
            </div>
          </motion.div>

          {/* Content Right */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 text-white">
              Sustainable Mining in South Sudan
            </h2>
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
              Our commitment to responsible resource extraction demonstrates how industry excellence
              can coexist with environmental protection and community development. This project
              showcases Kepet's dedication to sustainable practices across all operations.
            </p>

            {/* Key Results */}
            <div className="space-y-4 mb-8">
              {keyResults.map((result, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-6 h-6 text-kepet-gold flex-shrink-0" />
                  <span className="text-lg text-white/95">{result}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <Link to="/projects/south-sudan">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-kepet-gold text-kepet-charcoal px-8 py-4 rounded-md font-semibold text-lg hover:bg-kepet-gold-light transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                View Full Case Study
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
