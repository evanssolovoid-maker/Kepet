import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import Footer from '../components/Footer';

export default function NotFoundPage() {
  return (
    <>
      <section className="py-16 md:py-24 bg-white dark:bg-[#1A1A1A] min-h-[60vh] flex items-center">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto"
          >
            <h1 className="text-6xl md:text-8xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-4">
              404
            </h1>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-kepet-charcoal dark:text-white mb-6">
              Page Not Found
            </h2>
            <p className="text-lg text-kepet-charcoal dark:text-gray-300 mb-8">
              The page you're looking for doesn't exist or has been moved.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="inline-flex items-center gap-2 bg-kepet-green dark:bg-kepet-green-light text-white px-8 py-4 rounded-md font-semibold hover:bg-kepet-green-dark dark:hover:bg-kepet-green transition-all duration-300 transform hover:scale-105"
              >
                <Home className="w-5 h-5" />
                Go Home
              </Link>
              <button
                onClick={() => window.history.back()}
                className="inline-flex items-center gap-2 border-2 border-kepet-green dark:border-kepet-green-light text-kepet-green dark:text-kepet-green-light px-8 py-4 rounded-md font-semibold hover:bg-kepet-green/10 dark:hover:bg-kepet-green/20 transition-all duration-300"
              >
                <ArrowLeft className="w-5 h-5" />
                Go Back
              </button>
            </div>
          </motion.div>
        </div>
      </section>
      <Footer />
    </>
  );
}


