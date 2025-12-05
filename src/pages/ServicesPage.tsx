import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Wrench, Building2, Pickaxe, Construction, Wheat, ShoppingCart, ArrowRight, CheckCircle } from 'lucide-react';
import Footer from '../components/Footer';

const services = [
  {
    icon: Wrench,
    title: 'Engineering',
    description: 'Innovative and sustainable engineering solutions',
    path: '/services/engineering',
    color: 'green',
    features: ['Infrastructure Design', 'Project Management', 'Technical Consulting'],
  },
  {
    icon: Building2,
    title: 'Real Estate',
    description: 'Transforming spaces, creating sustainable communities',
    path: '/services/real-estate',
    color: 'gold',
    features: ['Property Development', 'Commercial Spaces', 'Community Planning'],
  },
  {
    icon: Pickaxe,
    title: 'Mining',
    description: 'Responsible mining with environmental conservation',
    path: '/services/mining',
    color: 'green',
    features: ['Resource Extraction', 'Environmental Compliance', 'Safety Standards'],
  },
  {
    icon: Construction,
    title: 'Construction',
    description: 'Precision, quality, and safety-focused projects',
    path: '/services/construction',
    color: 'gold',
    features: ['Building Construction', 'Infrastructure', 'Quality Assurance'],
  },
  {
    icon: Wheat,
    title: 'Agriculture',
    description: 'Modern sustainable farming practices',
    path: '/services/agriculture',
    color: 'green',
    features: ['Sustainable Farming', 'Crop Management', 'Agricultural Technology'],
  },
  {
    icon: ShoppingCart,
    title: 'General Trade',
    description: 'Facilitating global commerce and partnerships',
    path: '/services/general-trade',
    color: 'gold',
    features: ['Import/Export', 'Trade Partnerships', 'Market Access'],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden bg-kepet-green-dark">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/images/mining/m1.webp)' }}>
          <div className="absolute inset-0 bg-kepet-green-dark/85"></div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl text-white/95">
            Comprehensive solutions across six key industries
          </p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 bg-white dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isGold = service.color === 'gold';

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group bg-kepet-cream dark:bg-[#2C2C2C] p-6 md:p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-kepet-green transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>

                  <div className="flex justify-center mb-6">
                    <div
                      className={`p-4 rounded-full ${
                        isGold ? 'bg-kepet-gold' : 'bg-kepet-green'
                      } group-hover:rotate-6 transition-transform duration-300`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  <h3 className="text-xl md:text-2xl font-heading font-bold text-kepet-charcoal dark:text-white mb-3 text-center">
                    {service.title}
                  </h3>
                  <p className="text-kepet-charcoal/70 dark:text-gray-400 text-center mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-kepet-charcoal dark:text-gray-300">
                        <CheckCircle className="w-4 h-4 text-kepet-green flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={service.path}
                    className="block text-center bg-kepet-green dark:bg-kepet-green-light text-white px-6 py-3 rounded-md font-semibold hover:bg-kepet-green-dark dark:hover:bg-kepet-green transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Kepet */}
      <section className="py-16 md:py-24 bg-kepet-cream dark:bg-[#2C2C2C]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-6">
              Why Choose Kepet?
            </h2>
            <p className="text-lg text-kepet-charcoal dark:text-gray-300 leading-relaxed mb-8">
              With over a decade of experience across six diverse industries, we bring unparalleled
              expertise, innovation, and commitment to every project. Our integrated approach ensures
              that your needs are met with comprehensive, sustainable solutions.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-kepet-gold text-kepet-charcoal px-8 py-4 rounded-md font-semibold text-lg hover:bg-kepet-gold-dark transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Contact Us Today
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}