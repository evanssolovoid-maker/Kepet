import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import kepetLogo from '../assets/kepet-logo.png';

export default function Footer() {
  const quickLinks = [
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/projects', label: 'Projects' },
    { path: '/contact', label: 'Contact' },
  ];

  const services = [
    { path: '/services/engineering', label: 'Engineering' },
    { path: '/services/real-estate', label: 'Real Estate' },
    { path: '/services/mining', label: 'Mining' },
    { path: '/services/construction', label: 'Construction' },
    { path: '/services/agriculture', label: 'Agriculture' },
    { path: '/services/general-trade', label: 'General Trade' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  return (
    <footer className="bg-kepet-charcoal-dark text-white">
      {/* Top Section */}
      <div className="container mx-auto px-6 py-12 md:py-16">
        <div className="flex flex-col items-center text-center mb-12">
          <img
            src={kepetLogo}
            alt="Kepet Logo"
            className="h-16 w-auto mb-4 filter brightness-0 invert"
          />
          <p className="text-kepet-gold text-lg md:text-xl font-medium">
            Where Innovation Meets Resilience
          </p>
        </div>

        {/* Middle Section - 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* About Kepet */}
          <div>
            <h3 className="text-xl font-heading font-bold mb-4 text-white">About Kepet</h3>
            <p className="text-white/80 leading-relaxed text-sm md:text-base">
              A diversified company operating across multiple industries, committed to delivering
              excellence and innovation in every project. The strength of a rock that can break
              other rocks.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-heading font-bold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/80 hover:text-kepet-gold transition-colors duration-300 text-sm md:text-base"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-heading font-bold mb-4 text-white">Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.path}>
                  <Link
                    to={service.path}
                    className="text-white/80 hover:text-kepet-gold transition-colors duration-300 text-sm md:text-base"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xl font-heading font-bold mb-4 text-white">Connect</h3>
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-kepet-gold flex-shrink-0" />
                <p className="text-white/80 text-sm">
                  Gudelle Block 7, Juba, South Sudan
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-kepet-gold flex-shrink-0" />
                <a
                  href="tel:+211980027965"
                  className="text-white/80 hover:text-kepet-gold transition-colors text-sm"
                >
                  +211 980027965
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-kepet-gold flex-shrink-0" />
                <a
                  href="mailto:info@kepet.com"
                  className="text-white/80 hover:text-kepet-gold transition-colors text-sm"
                >
                  info@kepet.com
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="text-kepet-gold hover:text-kepet-gold-light transition-colors duration-300"
                  >
                    <Icon className="w-6 h-6" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-kepet-gold/30">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/70">
            <p>© 2024 Kepet. All rights reserved.</p>
            <div className="flex gap-6">
              <Link
                to="/privacy"
                className="hover:text-kepet-gold transition-colors duration-300"
              >
                Privacy Policy
              </Link>
              <span className="text-white/30">|</span>
              <Link
                to="/terms"
                className="hover:text-kepet-gold transition-colors duration-300"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}