import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Wrench, Building2, Pickaxe, Construction, Wheat, ShoppingCart, ArrowRight } from 'lucide-react';

const getServicePath = (title: string) => {
  const pathMap: { [key: string]: string } = {
    'Engineering': '/services/engineering',
    'Real Estate': '/services/real-estate',
    'Mining': '/services/mining',
    'Construction': '/services/construction',
    'Agriculture': '/services/agriculture',
    'General Trade': '/services/general-trade',
  };
  return pathMap[title] || '/services';
};

export default function Services() {
  const services = [
    {
      icon: Wrench,
      title: 'Engineering',
      description: 'Innovative and sustainable engineering solutions',
      color: 'green',
    },
    {
      icon: Building2,
      title: 'Real Estate',
      description: 'Transforming spaces, creating sustainable communities',
      color: 'gold',
    },
    {
      icon: Pickaxe,
      title: 'Mining',
      description: 'Responsible mining with environmental conservation',
      color: 'green',
    },
    {
      icon: Construction,
      title: 'Construction',
      description: 'Precision, quality, and safety-focused projects',
      color: 'gold',
    },
    {
      icon: Wheat,
      title: 'Agriculture',
      description: 'Modern sustainable farming practices',
      color: 'green',
    },
    {
      icon: ShoppingCart,
      title: 'General Trade',
      description: 'Facilitating global commerce and partnerships',
      color: 'gold',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-kepet-cream dark:bg-[#2C2C2C]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-4">
            Our Services
          </h2>
          <div className="w-24 h-1 bg-kepet-gold mx-auto mb-4"></div>
          <p className="text-lg text-kepet-charcoal dark:text-gray-300 max-w-2xl mx-auto">
            Comprehensive solutions across six key industries
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            const isGold = service.color === 'gold';

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="group bg-white dark:bg-[#1A1A1A] p-6 md:p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden"
              >
                {/* Hover border effect */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-kepet-green transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>

                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div
                    className={`p-4 rounded-full ${
                      isGold
                        ? 'bg-kepet-gold'
                        : 'bg-kepet-green'
                    } group-hover:rotate-6 transition-transform duration-300`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-heading font-bold text-kepet-charcoal dark:text-white mb-3 text-center">
                  {service.title}
                </h3>
                <p className="text-kepet-charcoal dark:text-gray-300 text-center mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Learn More Link */}
                <div className="text-center">
                  <Link
                    to={getServicePath(service.title)}
                    className="inline-flex items-center gap-2 text-kepet-gold font-semibold hover:text-kepet-gold-dark transition-colors duration-300 group-hover:gap-3"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
