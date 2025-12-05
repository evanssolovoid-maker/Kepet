import { motion } from 'framer-motion';
import {
  Globe,
  Leaf,
  Cpu,
  Users,
  Lightbulb,
  GraduationCap,
} from 'lucide-react';

export default function FutureAspirations() {
  const aspirations = [
    {
      icon: Globe,
      title: 'Global Expansion',
      description: 'Extending our reach to new markets',
      color: 'gold',
    },
    {
      icon: Leaf,
      title: 'Green Initiatives',
      description: 'Leading in sustainable practices',
      color: 'green',
    },
    {
      icon: Cpu,
      title: 'Technology Integration',
      description: 'Leveraging innovation for efficiency',
      color: 'gold',
    },
    {
      icon: Users,
      title: 'Community Engagement',
      description: 'Building stronger local partnerships',
      color: 'green',
    },
    {
      icon: Lightbulb,
      title: 'Innovation Hubs',
      description: 'Creating centers of excellence',
      color: 'gold',
    },
    {
      icon: GraduationCap,
      title: 'Talent Development',
      description: 'Nurturing the next generation',
      color: 'green',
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section className="py-16 md:py-24 bg-kepet-cream dark:bg-[#2C2C2C]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-4">
            Future Aspirations
          </h2>
          <p className="text-lg text-kepet-charcoal dark:text-gray-300 max-w-2xl mx-auto">
            Building tomorrow's legacy today
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto"
        >
          {aspirations.map((aspiration, index) => {
            const Icon = aspiration.icon;
            const isGold = aspiration.color === 'gold';

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="bg-white dark:bg-[#1A1A1A] p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="flex justify-center mb-4">
                  <div
                    className={`p-3 rounded-full ${
                      isGold
                        ? 'bg-kepet-gold'
                        : 'bg-kepet-green'
                    }`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <h3 className="text-lg md:text-xl font-heading font-bold text-kepet-charcoal dark:text-white mb-2">
                  {aspiration.title}
                </h3>
                <p className="text-sm md:text-base text-kepet-charcoal dark:text-gray-300">
                  {aspiration.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
