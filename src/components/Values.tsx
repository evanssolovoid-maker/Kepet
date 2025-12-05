import { motion } from 'framer-motion';
import { Lightbulb, Shield, Mountain, Leaf } from 'lucide-react';

export default function Values() {
  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Pioneering Solutions for Tomorrow',
      color: 'gold',
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'Transparency and Trust',
      color: 'green',
    },
    {
      icon: Mountain,
      title: 'Resilience',
      description: 'Overcoming Challenges',
      color: 'gold',
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'Caring for Today, Preserving for Tomorrow',
      color: 'green',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section className="py-16 md:py-24 bg-white dark:bg-[#1A1A1A]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-4">
            Our Core Values
          </h2>
          <p className="text-lg text-kepet-charcoal dark:text-gray-300 max-w-2xl mx-auto">
            The principles that guide every decision, every project, and every relationship
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto"
        >
          {values.map((value, index) => {
            const Icon = value.icon;
            const isGold = value.color === 'gold';

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="group bg-white dark:bg-[#2C2C2C] p-6 md:p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden border-l-4 border-transparent hover:border-kepet-green"
              >
                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div
                    className={`p-4 rounded-full ${
                      isGold
                        ? 'bg-kepet-gold'
                        : 'bg-kepet-green'
                    } group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className={`w-8 h-8 ${
                      isGold ? 'text-white' : 'text-white'
                    }`} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-heading font-bold text-kepet-charcoal dark:text-white mb-3 text-center">
                  {value.title}
                </h3>
                <p className="text-kepet-charcoal dark:text-gray-300 text-center leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
