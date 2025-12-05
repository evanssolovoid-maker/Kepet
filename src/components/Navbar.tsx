import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useDarkMode } from '../contexts/DarkModeContext';
import kepetLogo from '../assets/kepet-logo.png';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode } = useDarkMode();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/projects', label: 'Projects' },
    { path: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const handleLogoClick = () => {
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white dark:bg-[#2C2C2C] shadow-md'
          : 'bg-white/95 dark:bg-[#2C2C2C]/95 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={handleLogoClick}
              className="flex items-center focus:outline-none focus:ring-2 focus:ring-kepet-gold rounded-md p-1"
              aria-label="Kepet Home"
            >
              <img
                src={kepetLogo}
                alt="Kepet Logo"
                className="h-12 w-auto hover:scale-105 transition-transform duration-300 cursor-pointer md:h-12"
              />
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1 flex-1 justify-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 relative ${
                  isActive(link.path)
                    ? 'text-kepet-green dark:text-kepet-green-light'
                    : 'text-kepet-charcoal dark:text-gray-300 hover:text-kepet-green dark:hover:text-kepet-green-light'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-kepet-gold"></span>
                )}
              </Link>
            ))}
          </div>

          {/* Dark Mode Toggle & CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-kepet-charcoal dark:text-[#E5E5E5] hover:bg-kepet-cream dark:hover:bg-[#2C2C2C] transition-transform transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-kepet-gold transform hover:scale-105"
              aria-label="Toggle dark mode"
            >
              <span className="text-xl" role="img" aria-hidden="true">
                {darkMode ? '☀️' : '🌙'}
              </span>
            </button>
            <Link
              to="/contact"
              className="bg-kepet-gold text-white px-6 py-2.5 rounded-md font-semibold hover:bg-kepet-gold-dark transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button & Dark Mode Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-kepet-charcoal dark:text-[#E5E5E5] hover:bg-kepet-cream dark:hover:bg-[#2C2C2C] transition-transform transition-colors duration-300"
              aria-label="Toggle dark mode"
            >
              <span className="text-xl" role="img" aria-hidden="true">
                {darkMode ? '☀️' : '🌙'}
              </span>
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-kepet-green dark:text-kepet-green-light focus:outline-none focus:ring-2 focus:ring-kepet-gold rounded-md p-2"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-white dark:bg-[#2C2C2C] z-40 mt-20">
          <div className="container mx-auto px-6 py-8">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link, index) => (
                <div key={link.path}>
                  <Link
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-4 py-3 rounded-md text-lg font-medium transition-colors duration-300 ${
                      isActive(link.path)
                        ? 'text-kepet-green dark:text-kepet-green-light bg-kepet-cream dark:bg-[#1A1A1A]'
                        : 'text-kepet-charcoal dark:text-gray-300 hover:text-kepet-green dark:hover:text-kepet-green-light hover:bg-kepet-cream dark:hover:bg-[#1A1A1A]'
                    }`}
                  >
                    {link.label}
                  </Link>
                  {index < navLinks.length - 1 && (
                    <div className="h-px bg-kepet-gold/30 my-2"></div>
                  )}
                </div>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-6 bg-kepet-gold text-white px-6 py-3 rounded-md font-semibold text-center hover:bg-kepet-gold-dark transition-all duration-300"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}