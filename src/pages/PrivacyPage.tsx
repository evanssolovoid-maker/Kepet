import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-lg text-kepet-charcoal dark:text-gray-300 mb-6">
                Last updated: {new Date().toLocaleDateString()}
              </p>
              <section className="mb-8">
                <h2 className="text-2xl font-heading font-bold text-kepet-charcoal dark:text-white mb-4">
                  Introduction
                </h2>
                <p className="text-kepet-charcoal dark:text-gray-300 leading-relaxed mb-4">
                  Kepet ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy
                  explains how we collect, use, disclose, and safeguard your information when you visit our
                  website.
                </p>
              </section>
              <section className="mb-8">
                <h2 className="text-2xl font-heading font-bold text-kepet-charcoal dark:text-white mb-4">
                  Information We Collect
                </h2>
                <p className="text-kepet-charcoal dark:text-gray-300 leading-relaxed mb-4">
                  We may collect information that you provide directly to us, including:
                </p>
                <ul className="list-disc pl-6 text-kepet-charcoal dark:text-gray-300 space-y-2">
                  <li>Name and contact information</li>
                  <li>Email address</li>
                  <li>Phone number</li>
                  <li>Company information</li>
                  <li>Any other information you choose to provide</li>
                </ul>
              </section>
              <section className="mb-8">
                <h2 className="text-2xl font-heading font-bold text-kepet-charcoal dark:text-white mb-4">
                  How We Use Your Information
                </h2>
                <p className="text-kepet-charcoal dark:text-gray-300 leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc pl-6 text-kepet-charcoal dark:text-gray-300 space-y-2">
                  <li>Respond to your inquiries and provide customer service</li>
                  <li>Send you updates about our services</li>
                  <li>Improve our website and services</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </section>
              <section className="mb-8">
                <h2 className="text-2xl font-heading font-bold text-kepet-charcoal dark:text-white mb-4">
                  Contact Us
                </h2>
                <p className="text-kepet-charcoal dark:text-gray-300 leading-relaxed">
                  If you have questions about this Privacy Policy, please contact us at{' '}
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


