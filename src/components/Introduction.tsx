import { motion } from 'framer-motion';
import { Building2, Briefcase, Globe, Award } from 'lucide-react';

export default function Introduction() {
  const stats = [
    { icon: Briefcase, number: '10+', label: 'Years in Business' },
    { icon: Building2, number: '500+', label: 'Projects Completed' },
    { icon: Award, number: '6', label: 'Industries Served' },
    { icon: Globe, number: '5+', label: 'Countries Operating' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="introduction" className="py-16 md:py-24 bg-kepet-cream dark:bg-[#2C2C2C]">
      <div className="container mx-auto px-6">
        {/* Company Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-6">
            About Kepet
          </h2>
          <p className="text-lg md:text-xl text-kepet-charcoal dark:text-gray-300 leading-relaxed mb-8">
            Kepet is a diversified company operating across multiple industries, committed to
            delivering excellence and innovation in every project we undertake. Our name
            reflects our core philosophy—the strength of a rock that can break other rocks.
          </p>

          {/* Highlight Box - Meaning of Kepet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-kepet-green/10 border-l-4 border-kepet-gold p-6 md:p-8 rounded-lg"
          >
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-4">
              The Strength of a Rock
            </h3>
            <p className="text-lg text-kepet-charcoal dark:text-gray-300 leading-relaxed">
              <span className="font-semibold text-kepet-green">"Kepet"</span> embodies the
              strength of a rock that can break other rocks—a testament to our resilience,
              determination, and ability to overcome any challenge. This philosophy drives
              everything we do, from engineering complex infrastructure to nurturing sustainable
              agricultural practices.
            </p>
          </motion.div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-5xl mx-auto"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white dark:bg-[#1A1A1A] p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="bg-kepet-green/10 p-3 rounded-full">
                    <Icon className="w-8 h-8 text-kepet-green" />
                  </div>
                </div>
                <div className="text-4xl md:text-5xl font-heading font-bold text-kepet-gold mb-2">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base font-medium text-kepet-green">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
