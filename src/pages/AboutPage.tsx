import { motion } from 'framer-motion';
import { Building2, Briefcase, Globe, Award, Target, Rocket, Heart, TrendingUp, Lightbulb, Shield, Mountain, Leaf, Users, Clock } from 'lucide-react';
import Footer from '../components/Footer';

export default function AboutPage() {
  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Pioneering Solutions for Tomorrow',
      detail: 'We continuously push boundaries, embracing cutting-edge technologies and methodologies to deliver solutions that anticipate future needs and drive industry transformation.',
      color: 'gold',
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'Transparency and Trust',
      detail: 'Every decision we make is guided by unwavering ethical principles. We build lasting relationships through honesty, accountability, and transparent communication.',
      color: 'green',
    },
    {
      icon: Mountain,
      title: 'Resilience',
      description: 'Overcoming Challenges',
      detail: 'Like the rock that breaks other rocks, we face adversity with determination and strength. Our resilience enables us to deliver results even in the most challenging circumstances.',
      color: 'gold',
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'Caring for Today, Preserving for Tomorrow',
      detail: 'We are committed to responsible practices that protect our environment while creating value. Sustainability is not an option—it is our responsibility to future generations.',
      color: 'green',
    },
  ];

  const missionPillars = [
    { icon: Rocket, title: 'Innovate', description: 'Pioneering cutting-edge solutions' },
    { icon: TrendingUp, title: 'Build', description: 'Constructing lasting infrastructure' },
    { icon: Heart, title: 'Sustain', description: 'Protecting our planet' },
    { icon: Target, title: 'Grow', description: 'Expanding opportunities' },
  ];

  const stats = [
    { icon: Briefcase, number: '10+', label: 'Years in Business' },
    { icon: Building2, number: '500+', label: 'Projects Completed' },
    { icon: Award, number: '6', label: 'Industries Served' },
    { icon: Globe, number: '5+', label: 'Countries Operating' },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-kepet-green-dark">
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
            About Kepet
          </h1>
          <p className="text-xl md:text-2xl text-white/95">
            The Strength of a Rock That Can Break Other Rocks
          </p>
        </motion.div>
      </section>

      {/* Company Introduction */}
      <section className="py-16 md:py-24 bg-white dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-6">
              Our Story
            </h2>
            <p className="text-lg text-kepet-charcoal dark:text-gray-300 leading-relaxed mb-6">
              Kepet is a diversified company operating across multiple industries, committed to
              delivering excellence and innovation in every project we undertake. Our name
              reflects our core philosophy—the strength of a rock that can break other rocks.
            </p>
            <p className="text-lg text-kepet-charcoal dark:text-gray-300 leading-relaxed">
              Founded with a vision to create lasting impact across Engineering, Real Estate,
              Mining, Construction, Agriculture, and General Trade, we have grown into a trusted
              partner for businesses and communities seeking sustainable, innovative solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Meaning of Kepet */}
      <section className="py-16 md:py-24 bg-kepet-cream dark:bg-[#2C2C2C]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto bg-kepet-green/10 dark:bg-kepet-green/20 border-l-4 border-kepet-gold p-8 md:p-10 rounded-lg"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-6">
              The Meaning of Kepet
            </h2>
            <p className="text-lg text-kepet-charcoal dark:text-gray-300 leading-relaxed mb-4">
              <span className="font-semibold text-kepet-green dark:text-kepet-green-light">"Kepet"</span> embodies
              the strength of a rock that can break other rocks—a testament to our resilience,
              determination, and ability to overcome any challenge.
            </p>
            <p className="text-lg text-kepet-charcoal dark:text-gray-300 leading-relaxed">
              This philosophy drives everything we do, from engineering complex infrastructure
              to nurturing sustainable agricultural practices. We are unbreakable, unwavering,
              and unstoppable in our pursuit of excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-24 bg-white dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-kepet-cream dark:bg-[#2C2C2C] p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
                >
                  <div className="flex justify-center mb-4">
                    <div className="bg-kepet-green/10 dark:bg-kepet-green/20 p-3 rounded-full">
                      <Icon className="w-8 h-8 text-kepet-green dark:text-kepet-green-light" />
                    </div>
                  </div>
                  <div className="text-4xl md:text-5xl font-heading font-bold text-kepet-gold mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm md:text-base font-medium text-kepet-green dark:text-kepet-green-light">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-kepet-cream dark:bg-[#2C2C2C]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-kepet-charcoal dark:text-gray-300 max-w-2xl mx-auto">
              The principles that guide every decision, every project, and every relationship
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              const isGold = value.color === 'gold';
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white dark:bg-[#1A1A1A] p-6 md:p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border-l-4 border-transparent hover:border-kepet-green"
                >
                  <div className="flex justify-center mb-6">
                    <div
                      className={`p-4 rounded-full ${
                        isGold ? 'bg-kepet-gold' : 'bg-kepet-green'
                      }`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl md:text-2xl font-heading font-bold text-kepet-charcoal dark:text-white mb-3 text-center">
                    {value.title}
                  </h3>
                  <p className="text-kepet-charcoal dark:text-gray-300 mb-4 text-center font-semibold">
                    {value.description}
                  </p>
                  <p className="text-kepet-charcoal/70 dark:text-gray-400 text-center leading-relaxed">
                    {value.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 md:py-24 bg-white dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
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

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 md:p-10 rounded-lg border-2 border-kepet-gold dark:border-kepet-gold"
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
              <div className="grid grid-cols-2 gap-4">
                {missionPillars.map((pillar, index) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={index} className="text-center">
                      <div className="inline-flex p-3 rounded-full bg-kepet-gold mb-3">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="font-heading font-bold text-kepet-charcoal dark:text-white mb-1">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-kepet-charcoal/70 dark:text-gray-400">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-kepet-green-dark">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              Partner With Us
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join us in building a sustainable, innovative future across industries
            </p>
            <a
              href="/contact"
              className="inline-block bg-kepet-gold text-kepet-charcoal px-8 py-4 rounded-md font-semibold text-lg hover:bg-kepet-gold-light transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}