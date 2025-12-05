import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Footer from '../components/Footer';
import { projectDetails } from '../data/projectDetails';

export default function ProjectsPage() {
  const industries = ['All', 'Mining', 'Engineering', 'Real Estate', 'Construction', 'Agriculture', 'General Trade'];
  const [selectedIndustry, setSelectedIndustry] = React.useState('All');

  const filteredProjects = selectedIndustry === 'All'
    ? projectDetails
    : projectDetails.filter(p => p.industry === selectedIndustry);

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
            Our Projects
          </h1>
          <p className="text-xl md:text-2xl text-white/95">
            Showcasing excellence across industries
          </p>
        </motion.div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-kepet-cream dark:bg-[#2C2C2C]">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap gap-4 justify-center">
            {industries.map((industry) => (
              <button
                key={industry}
                onClick={() => setSelectedIndustry(industry)}
                className={`px-6 py-2 rounded-md font-medium transition-all duration-300 ${
                  selectedIndustry === industry
                    ? 'bg-kepet-green dark:bg-kepet-green-light text-white'
                    : 'bg-white dark:bg-[#1A1A1A] text-kepet-charcoal dark:text-gray-300 hover:bg-kepet-green/10 dark:hover:bg-kepet-green/20'
                }`}
              >
                {industry}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 md:py-24 bg-white dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
            {filteredProjects.map((project, index) => {
              const Icon = project.icon;
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`group bg-kepet-cream dark:bg-[#2C2C2C] rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden ${
                    project.featured ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.cardImage}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800';
                      }}
                    />
                    <div className="absolute top-4 left-4">
                      <div className="bg-kepet-green p-2 rounded-full">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="bg-kepet-gold text-kepet-charcoal px-3 py-1 rounded-full text-sm font-semibold">
                        {project.industry}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl md:text-2xl font-heading font-bold text-kepet-charcoal dark:text-white mb-3">
                      {project.title}
                    </h3>
                    <p className="text-kepet-charcoal/70 dark:text-gray-400 mb-6 leading-relaxed">
                      {project.summary}
                    </p>
                    <Link
                      to={`/projects/${project.id}`}
                      className="inline-flex items-center gap-2 text-kepet-gold font-semibold hover:text-kepet-gold-dark transition-colors duration-300 group-hover:gap-3"
                    >
                      View Details
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
