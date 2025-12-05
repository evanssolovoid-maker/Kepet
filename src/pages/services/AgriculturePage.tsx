import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Wheat, CheckCircle, ArrowRight } from 'lucide-react';
import Footer from '../../components/Footer';

export default function AgriculturePage() {
  const features = [
    'Sustainable farming practices',
    'Crop management and optimization',
    'Agricultural technology integration',
    'Soil health and conservation',
    'Irrigation and water management',
    'Market access and distribution',
  ];

  return (
    <>
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden bg-kepet-green-dark">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/images/agric/a1.webp)' }}>
          <div className="absolute inset-0 bg-kepet-green-dark/85"></div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
            Agriculture Services
          </h1>
          <p className="text-xl md:text-2xl text-white/95">Modern sustainable farming practices</p>
        </motion.div>
      </section>

      <section className="py-4 bg-kepet-cream dark:bg-[#2C2C2C]">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-kepet-charcoal dark:text-gray-300 hover:text-kepet-green">Home</Link>
            <span className="text-kepet-charcoal/50">/</span>
            <Link to="/services" className="text-kepet-charcoal dark:text-gray-300 hover:text-kepet-green">Services</Link>
            <span className="text-kepet-charcoal/50">/</span>
            <span className="text-kepet-green">Agriculture</span>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-6">
                What We Offer
              </h2>
              <p className="text-lg text-kepet-charcoal dark:text-gray-300 leading-relaxed mb-6">
                Our agriculture services promote modern, sustainable farming practices that increase
                productivity while protecting the environment. We help farmers adopt innovative
                techniques and technologies.
              </p>
              <p className="text-lg text-kepet-charcoal dark:text-gray-300 leading-relaxed">
                From crop management to market access, we support the entire agricultural value
                chain, ensuring food security and economic growth.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="/images/agric/a2.webp"
                alt="Agriculture"
                className="w-full rounded-lg shadow-xl"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800';
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-kepet-cream dark:bg-[#2C2C2C]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-4">
              Key Features
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4 bg-white dark:bg-[#1A1A1A] p-6 rounded-lg shadow-md"
              >
                <CheckCircle className="w-6 h-6 text-kepet-green flex-shrink-0 mt-1" />
                <p className="text-kepet-charcoal dark:text-gray-300">{feature}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-kepet-green-dark">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              Grow With Sustainable Agriculture
            </h2>
            <Link
              to="/contact"
              className="inline-block bg-kepet-gold text-kepet-charcoal px-8 py-4 rounded-md font-semibold text-lg hover:bg-kepet-gold-light transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2 mx-auto"
            >
              Contact Us
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}


