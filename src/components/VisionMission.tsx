import { motion } from 'framer-motion';
import { Target, Rocket, Heart, TrendingUp } from 'lucide-react';

export default function VisionMission() {
  const missionPillars = [
    {
      icon: Rocket,
      title: 'Innovate',
      description: 'Pioneering cutting-edge solutions',
      color: 'green',
    },
    {
      icon: TrendingUp,
      title: 'Build',
      description: 'Constructing lasting infrastructure',
      color: 'gold',
    },
    {
      icon: Heart,
      title: 'Sustain',
      description: 'Protecting our planet',
      color: 'green',
    },
    {
      icon: Target,
      title: 'Grow',
      description: 'Expanding opportunities',
      color: 'gold',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white dark:bg-[#1A1A1A]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="bg-kepet-green/5 dark:bg-kepet-green/10 p-8 md:p-10 rounded-lg border-l-4 border-kepet-green"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-kepet-green p-3 rounded-full">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-kepet-green dark:text-kepet-green-light">
                Our Vision
              </h2>
            </div>
            <p className="text-lg md:text-xl text-kepet-charcoal dark:text-gray-300 leading-relaxed">
              Be a trailblazer propelling progress and leaving an enduring legacy. We envision a
              future where innovation, sustainability, and excellence converge to create lasting
              value for communities, industries, and generations to come.
            </p>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="p-8 md:p-10 rounded-lg border-2 border-kepet-gold"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-kepet-gold p-3 rounded-full">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-kepet-charcoal dark:text-white">
                Our Mission
              </h2>
            </div>
            <p className="text-lg text-kepet-charcoal dark:text-gray-300 mb-8 leading-relaxed">
              To deliver exceptional value through four core pillars:
            </p>

            {/* Mission Pillars */}
            <div className="grid grid-cols-2 gap-4">
              {missionPillars.map((pillar, index) => {
                const Icon = pillar.icon;
                const isGold = pillar.color === 'gold';

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="text-center"
                  >
                    <div
                      className={`inline-flex p-3 rounded-full mb-3 ${
                        isGold
                          ? 'bg-kepet-gold'
                          : 'bg-kepet-green'
                      }`}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-heading font-bold text-kepet-charcoal dark:text-white mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-kepet-charcoal dark:text-gray-300">
                      {pillar.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
