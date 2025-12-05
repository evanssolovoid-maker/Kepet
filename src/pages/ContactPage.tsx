import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react';
import Footer from '../components/Footer';

const API_BASE_URL =
  (import.meta.env.VITE_API_URL as string | undefined) ||
  (import.meta.env as Record<string, string | undefined>).REACT_APP_API_URL ||
  'http://localhost:5000';

interface FormData {
  name: string;
  email: string;
  phone: string;
  serviceInterest: string;
  message: string;
}

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const services = [
    'Engineering',
    'Real Estate',
    'Mining',
    'Construction',
    'Agriculture',
    'General Trade',
  ];

  const onSubmit = async (data: FormData) => {
    try {
      setIsSubmitting(true);
      setSubmissionError('');
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          serviceInterest: data.serviceInterest,
          message: data.message,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.message || 'Something went wrong. Please try again.');
      }
      setIsSubmitted(true);
      reset();
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.message
          : 'We could not submit your request. Please try again shortly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const labelClasses =
    'block text-sm font-semibold text-[#2C3E50] dark:text-[#E5E5E5] mb-2';
  const baseFieldClasses =
    'w-full px-4 py-3 rounded-lg bg-white dark:bg-[#2C2C2C] text-[#2C3E50] dark:text-[#E5E5E5] placeholder:text-[#999999] dark:placeholder:text-[#808080] focus:outline-none focus:ring-2 transition-colors duration-200 shadow-sm';
  const fieldClasses = (hasError: boolean) =>
    `${baseFieldClasses} ${
      hasError
        ? 'border-red-500 focus:ring-red-500'
        : 'border-[#D0D5DD] dark:border-[#3A3A3A] focus:border-kepet-green focus:ring-kepet-green'
    }`;

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden bg-kepet-green-dark">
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
            Get in Touch
          </h1>
          <p className="text-xl md:text-2xl text-white/95">
            Ready to start a project? Let's discuss how we can help
          </p>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-white dark:bg-[#121212]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-[#F7F4EF] dark:bg-[#2C2C2C] border border-[#E6E1D9] dark:border-[#3A3A3A] p-6 md:p-8 rounded-2xl shadow-xl transition-colors duration-300"
            >
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="w-16 h-16 text-kepet-green mx-auto mb-4" />
                  <h3 className="text-2xl font-heading font-bold text-kepet-green dark:text-kepet-green-light mb-2">
                    Thank You!
                  </h3>
                  <p className="text-[#2C3E50] dark:text-[#E5E5E5]">
                    Your message has been sent successfully. We'll get back to you soon.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <label htmlFor="name" className={labelClasses}>
                      Name *
                    </label>
                    <input
                      {...register('name', { required: 'Name is required' })}
                      type="text"
                      id="name"
                      className={fieldClasses(Boolean(errors.name))}
                      placeholder="Your full name"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className={labelClasses}>
                      Email *
                    </label>
                    <input
                      {...register('email', {
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email address',
                        },
                      })}
                      type="email"
                      id="email"
                      className={fieldClasses(Boolean(errors.email))}
                      placeholder="your.email@example.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className={labelClasses}>
                      Phone
                    </label>
                    <input
                      {...register('phone')}
                      type="tel"
                      id="phone"
                      className={`${baseFieldClasses} border-[#D0D5DD] dark:border-[#3A3A3A] focus:border-kepet-green focus:ring-kepet-green`}
                      placeholder="+211 980027965"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className={labelClasses}>
                      Service Interest *
                    </label>
                    <select
                      {...register('serviceInterest', { required: 'Please select a service' })}
                      id="serviceInterest"
                      className={fieldClasses(Boolean(errors.serviceInterest))}
                    >
                      <option value="">Select a service</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                    {errors.serviceInterest && (
                      <p className="text-red-500 text-sm mt-1">{errors.serviceInterest.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClasses}>
                      Message *
                    </label>
                    <textarea
                      {...register('message', { required: 'Message is required' })}
                      id="message"
                      rows={5}
                      className={fieldClasses(Boolean(errors.message))}
                      placeholder="Tell us about your project..."
                    />
                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-kepet-green text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-kepet-green-dark transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-kepet-gold dark:bg-kepet-green-light dark:text-[#1A1A1A] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    {!isSubmitting && <Send className="w-5 h-5" />}
                  </button>
                  {submissionError && (
                    <p role="alert" className="text-sm text-red-500 text-center">
                      {submissionError}
                    </p>
                  )}
                </form>
              )}
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="bg-[#1B4D3E] dark:bg-[#2C5F2D] text-white p-6 md:p-8 rounded-2xl shadow-xl border border-[#285944] dark:border-[#3B7A4A] transition-colors duration-300">
                <h3 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-white">
                  Contact Information
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-kepet-gold p-3 rounded-full flex-shrink-0">
                      <MapPin className="w-6 h-6 text-kepet-charcoal" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1 text-white">Location</h4>
                      <p className="text-white/90">Gudelle Block 7, Juba, South Sudan</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-kepet-gold p-3 rounded-full flex-shrink-0">
                      <Phone className="w-6 h-6 text-kepet-charcoal" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1 text-white">Phone</h4>
                      <a href="tel:+211980027965" className="text-white/90 hover:text-kepet-gold transition-colors">
                        +211 980027965
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-kepet-gold p-3 rounded-full flex-shrink-0">
                      <Mail className="w-6 h-6 text-kepet-charcoal" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1 text-white">Email</h4>
                      <a href="mailto:info@kepet.com" className="text-white/90 hover:text-kepet-gold transition-colors">
                        info@kepet.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#F2F6F3] dark:bg-[#242424] rounded-2xl overflow-hidden shadow-lg h-64 border border-[#E0E5DF] dark:border-[#333333] transition-colors duration-300">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1910.0659527690057!2d31.545124009971833!3d4.868780612753325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sug!4v1764939549601!5m2!1sen!2sug"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                  title="Kepet Office Location - Gudelle Block 7, Juba, South Sudan"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}