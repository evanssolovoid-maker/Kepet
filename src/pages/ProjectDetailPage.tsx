import { useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle,
  MapPin,
  CalendarDays,
  Tag,
  Activity,
} from 'lucide-react';
import Footer from '../components/Footer';
import { getProjectById, projectDetails } from '../data/projectDetails';
import type { ProjectDetail } from '../data/projectDetails';

export default function ProjectDetailPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const project = getProjectById(projectId ?? 'south-sudan');

  const relatedProjects = useMemo(() => {
    const explicit: ProjectDetail[] = (project?.relatedIds || [])
      .map((id) => getProjectById(id))
      .filter((detail): detail is ProjectDetail => Boolean(detail));

    if (!project) return [];

    if (explicit.length >= 3) {
      return explicit.slice(0, 3);
    }

    const extras = projectDetails.filter(
      (detail) =>
        detail.id !== project.id &&
        !explicit.some((existing) => existing.id === detail.id)
    );

    return [...explicit, ...extras].slice(0, 3);
  }, [project]);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const infoItems = [
    { label: 'Industry', value: project.industry, icon: Tag },
    { label: 'Location', value: project.location, icon: MapPin },
    { label: 'Timeline', value: project.timeline, icon: CalendarDays },
    { label: 'Status', value: project.status, icon: Activity },
  ];

  const [impactPrimary, impactSecondary] = project.impact;

  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${project.heroImage})` }}
        >
          <div className="absolute inset-0 bg-kepet-green-dark/80" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        >
          <p className="text-sm uppercase tracking-[0.4em] text-kepet-gold mb-4">
            {project.industry}
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-4">
            {project.title}
          </h1>
          <p className="text-xl md:text-2xl text-white/95">
            {project.heroSubtitle}
          </p>
        </motion.div>
      </section>

      {/* Breadcrumb */}
      <section className="py-4 bg-kepet-cream dark:bg-[#2C2C2C]">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-center gap-2 text-sm text-kepet-charcoal dark:text-[#E5E5E5]">
            <Link
              to="/"
              className="hover:text-kepet-green dark:hover:text-kepet-green-light"
            >
              Home
            </Link>
            <span className="text-kepet-charcoal/60">/</span>
            <Link
              to="/projects"
              className="hover:text-kepet-green dark:hover:text-kepet-green-light"
            >
              Projects
            </Link>
            <span className="text-kepet-charcoal/60">/</span>
            <span className="text-kepet-green dark:text-kepet-green-light">
              {project.title}
            </span>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 md:py-20 bg-white dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-[#F7F4EF] dark:bg-[#2C2C2C] border border-[#E6E1D9] dark:border-[#3A3A3A] rounded-2xl p-8 shadow-xl transition-colors">
              <h2 className="text-2xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-4">
                Project Overview
              </h2>
              <p className="text-lg text-[#2C3E50] dark:text-[#E5E5E5] leading-relaxed mb-6">
                {project.overview}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {infoItems.map(({ label, value, icon: Icon }) => (
                  <div
                    key={label}
                    className="flex items-start gap-3 bg-white dark:bg-[#1A1A1A] border border-[#E6E1D9] dark:border-[#3A3A3A] rounded-xl p-4 shadow-sm"
                  >
                    <div className="bg-kepet-gold/20 text-kepet-green dark:text-kepet-green-light rounded-full p-2">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-wide text-[#2C3E50]/70 dark:text-[#B0B0B0] font-semibold">
                        {label}
                      </p>
                      <p className="text-base font-medium text-[#2C3E50] dark:text-[#E5E5E5]">
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid gap-4"
            >
              <img
                src={project.cardImage}
                alt={project.title}
                className="w-full h-72 object-cover rounded-2xl shadow-xl"
              />
              <div className="bg-kepet-green text-white rounded-2xl p-6 shadow-lg">
                <p className="text-lg font-semibold mb-2">Summary</p>
                <p className="text-white/90 leading-relaxed">{project.summary}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 md:py-20 bg-kepet-cream dark:bg-[#212121]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.highlights.map((highlight, index) => (
              <motion.div
                key={highlight.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-[#1A1A1A] border border-[#E6E1D9] dark:border-[#3A3A3A] rounded-2xl p-6 shadow-md text-center"
              >
                <p className="text-sm uppercase tracking-wide text-[#2C3E50]/70 dark:text-[#B0B0B0] mb-2">
                  {highlight.label}
                </p>
                <p className="text-4xl font-heading font-bold text-kepet-gold mb-2">
                  {highlight.value}
                </p>
                <p className="text-sm text-[#2C3E50] dark:text-[#B0B0B0]">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Background */}
      <section className="py-16 md:py-20 bg-white dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h2 className="text-3xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-6">
                Background
              </h2>
              <div className="space-y-4 text-lg text-[#2C3E50] dark:text-[#E5E5E5] leading-relaxed">
                {project.background.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="bg-[#F7F4EF] dark:bg-[#2C2C2C] rounded-2xl p-8 border border-[#E6E1D9] dark:border-[#3A3A3A] shadow-xl">
              <h3 className="text-2xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-4">
                Key Outcomes
              </h3>
              {impactPrimary && (
                <p className="text-[#2C3E50] dark:text-[#E5E5E5] leading-relaxed">
                  {impactPrimary}
                </p>
              )}
              {impactSecondary && (
                <p className="text-[#2C3E50] dark:text-[#E5E5E5] leading-relaxed mt-4">
                  {impactSecondary}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Challenges & Solutions */}
      <section className="py-16 md:py-20 bg-kepet-green-dark">
        <div className="container mx-auto px-6 max-w-6xl text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h2 className="text-3xl font-heading font-bold mb-4">Challenges</h2>
              <ul className="space-y-4">
                {project.challenges.map((challenge) => (
                  <li
                    key={challenge}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/15"
                  >
                    {challenge}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-heading font-bold mb-4">Solutions</h2>
              <ul className="space-y-4">
                {project.solutions.map((solution) => (
                  <li
                    key={solution}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/15"
                  >
                    {solution}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Results & Impact */}
      <section className="py-16 md:py-20 bg-white dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h2 className="text-3xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-4">
                Results
              </h2>
              <ul className="space-y-4">
                {project.results.map((result) => (
                  <li
                    key={result}
                    className="flex items-start gap-3 bg-[#F7F4EF] dark:bg-[#2C2C2C] border border-[#E6E1D9] dark:border-[#3A3A3A] rounded-xl p-4"
                  >
                    <CheckCircle className="w-5 h-5 text-kepet-gold flex-shrink-0" />
                    <p className="text-[#2C3E50] dark:text-[#E5E5E5] leading-relaxed">{result}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-4">
                Impact
              </h2>
              <ul className="space-y-4">
                {project.impact.map((result) => (
                  <li
                    key={result}
                    className="flex items-start gap-3 bg-[#F7F4EF] dark:bg-[#2C2C2C] border border-[#E6E1D9] dark:border-[#3A3A3A] rounded-xl p-4"
                  >
                    <CheckCircle className="w-5 h-5 text-kepet-gold flex-shrink-0" />
                    <p className="text-[#2C3E50] dark:text-[#E5E5E5] leading-relaxed">{result}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-20 bg-kepet-cream dark:bg-[#212121]">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-3xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-8">
            Project Gallery
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.gallery.map((image) => (
              <img
                key={image.src}
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover rounded-2xl shadow-lg"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 md:py-20 bg-white dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-8 text-center">
            Key Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.achievements.map((achievement) => (
              <div
                key={achievement}
                className="bg-[#F7F4EF] dark:bg-[#2C2C2C] border border-[#E6E1D9] dark:border-[#3A3A3A] rounded-2xl p-6 shadow-md flex items-start gap-3"
              >
                <CheckCircle className="w-5 h-5 text-kepet-gold mt-1 flex-shrink-0" />
                <p className="text-[#2C3E50] dark:text-[#E5E5E5] leading-relaxed">{achievement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="py-16 md:py-20 bg-kepet-cream dark:bg-[#212121]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-kepet-green mb-2">
                Related Projects
              </p>
              <h2 className="text-3xl font-heading font-bold text-[#2C3E50] dark:text-[#E5E5E5]">
                Explore More Success Stories
              </h2>
            </div>
            <Link
              to="/projects"
              className="text-kepet-green dark:text-kepet-green-light font-semibold hover:underline"
            >
              View all projects
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((related) => (
              <Link
                key={related?.id}
                to={`/projects/${related?.id}`}
                className="bg-white dark:bg-[#1A1A1A] border border-[#E6E1D9] dark:border-[#3A3A3A] rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <img
                  src={related?.cardImage}
                  alt={related?.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-5">
                  <p className="text-sm uppercase tracking-wide text-kepet-gold mb-2">
                    {related?.industry}
                  </p>
                  <h3 className="text-xl font-heading font-bold text-[#2C3E50] dark:text-[#E5E5E5] mb-2">
                    {related?.title}
                  </h3>
                  <p className="text-sm text-[#2C3E50]/80 dark:text-[#B0B0B0] leading-relaxed">
                    {related?.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-[#1B4D3E] text-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 md:p-12 flex flex-col gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-kepet-gold mb-2">
                Work With Us
              </p>
              <h2 className="text-3xl font-heading font-bold mb-4">
                Interested in this project?
              </h2>
              <p className="text-white/90">
                Our team can replicate and tailor these results for your organization. Talk to us
                about consulting, delivery partnerships, or investment opportunities.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto bg-kepet-gold text-kepet-charcoal px-8 py-4 rounded-xl font-semibold text-center hover:bg-kepet-gold-dark transition-all duration-300"
              >
                Contact Us About This Project
              </Link>
              <Link
                to="/projects"
                className="w-full sm:w-auto border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-center hover:bg-white hover:text-kepet-green transition-all duration-300"
              >
                Browse More Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Back Link */}
      <section className="py-8 bg-white dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-kepet-green dark:text-kepet-green-light hover:text-kepet-green-dark font-semibold"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Projects
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}

