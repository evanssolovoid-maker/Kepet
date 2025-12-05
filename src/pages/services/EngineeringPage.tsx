import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Wrench, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import Footer from '../../components/Footer';

export default function EngineeringPage() {
  const features = [
    'Infrastructure design and development',
    'Project management and execution',
    'Technical consulting and advisory',
    'Quality assurance and compliance',
    'Sustainable engineering solutions',
    'Innovation and technology integration',
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden bg-kepet-green-dark">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/images/engineer/e2.webp)' }}>
          <div className="absolute inset-0 bg-kepet-green-dark/85"></div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
            Engineering Services
          </h1>
          <p className="text-xl md:text-2xl text-white/95">
            Innovative and sustainable engineering solutions
          </p>
        </motion.div>
      </section>

      {/* Breadcrumb */}
      <section className="py-4 bg-kepet-cream dark:bg-[#2C2C2C]">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-kepet-charcoal dark:text-gray-300 hover:text-kepet-green">Home</Link>
            <span className="text-kepet-charcoal/50">/</span>
            <Link to="/services" className="text-kepet-charcoal dark:text-gray-300 hover:text-kepet-green">Services</Link>
            <span className="text-kepet-charcoal/50">/</span>
            <span className="text-kepet-green">Engineering</span>
          </div>
        </div>
      </section>

      {/* What We Offer */}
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
                Our engineering services combine technical excellence with innovative thinking to deliver
                solutions that stand the test of time. We specialize in infrastructure development,
                project management, and technical consulting across multiple sectors.
              </p>
              <p className="text-lg text-kepet-charcoal dark:text-gray-300 leading-relaxed">
                From initial concept to final implementation, our team ensures every project meets
                the highest standards of quality, safety, and sustainability.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img
                src="/images/engineer/e3.webp"
                alt="Engineering Services"
                className="w-full rounded-lg shadow-xl"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800';
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Features */}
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

      {/* Our Approach */}
      <section className="py-16 md:py-24 bg-white dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-6 text-center">
              Our Approach
            </h2>
            <p className="text-lg text-kepet-charcoal dark:text-gray-300 leading-relaxed mb-6">
              We take a holistic approach to engineering, considering not just the technical requirements
              but also environmental impact, community needs, and long-term sustainability. Our team
              works closely with clients to understand their vision and deliver solutions that exceed
              expectations.
            </p>
            <p className="text-lg text-kepet-charcoal dark:text-gray-300 leading-relaxed">
              Every project is managed with precision, from initial planning through final delivery,
              ensuring quality, safety, and efficiency at every stage.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-kepet-green-dark">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Contact us today to discuss your engineering needs
            </p>
            <Link
              to="/contact"
              className="inline-block bg-kepet-gold text-kepet-charcoal px-8 py-4 rounded-md font-semibold text-lg hover:bg-kepet-gold-light transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2 mx-auto"
            >
              Request Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}


