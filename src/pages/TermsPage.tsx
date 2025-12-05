import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

export default function TermsPage() {
  return (
    <>
      <section className="py-16 md:py-24 bg-white dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-6">
              Terms of Service
            </h1>
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-lg text-kepet-charcoal dark:text-gray-300 mb-6">
                Last updated: {new Date().toLocaleDateString()}
              </p>
              <section className="mb-8">
                <h2 className="text-2xl font-heading font-bold text-kepet-charcoal dark:text-white mb-4">
                  Agreement to Terms
                </h2>
                <p className="text-kepet-charcoal dark:text-gray-300 leading-relaxed mb-4">
                  By accessing and using this website, you accept and agree to be bound by the terms
                  and provision of this agreement.
                </p>
              </section>
              <section className="mb-8">
                <h2 className="text-2xl font-heading font-bold text-kepet-charcoal dark:text-white mb-4">
                  Use License
                </h2>
                <p className="text-kepet-charcoal dark:text-gray-300 leading-relaxed mb-4">
                  Permission is granted to temporarily download one copy of the materials on Kepet's
                  website for personal, non-commercial transitory viewing only.
                </p>
              </section>
              <section className="mb-8">
                <h2 className="text-2xl font-heading font-bold text-kepet-charcoal dark:text-white mb-4">
                  Disclaimer
                </h2>
                <p className="text-kepet-charcoal dark:text-gray-300 leading-relaxed mb-4">
                  The materials on Kepet's website are provided on an 'as is' basis. Kepet makes no
                  warranties, expressed or implied, and hereby disclaims and negates all other warranties.
                </p>
              </section>
              <section className="mb-8">
                <h2 className="text-2xl font-heading font-bold text-kepet-charcoal dark:text-white mb-4">
                  Contact Information
                </h2>
                <p className="text-kepet-charcoal dark:text-gray-300 leading-relaxed">
                  For questions about these Terms of Service, please contact us at{' '}
                  <a href="mailto:info@kepet.com" className="text-kepet-green dark:text-kepet-green-light hover:underline">
                    info@kepet.com
                  </a>
                </p>
              </section>
            </div>
            <div className="mt-8">
              <Link
                to="/"
                className="text-kepet-green dark:text-kepet-green-light hover:underline font-semibold"
              >
                ← Back to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      <Footer />
    </>
  );
}


