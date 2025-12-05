import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/211980027965?text=Hello%20Kepet%2C%20I%20would%20like%20to%20inquire%20about%20your%20services';

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={`group fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[60] h-14 w-14 sm:h-[60px] sm:w-[60px] flex items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-[#25D366]/50 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <MessageCircle className="w-7 h-7" aria-hidden="true" />
      <span className="sr-only">Chat with us on WhatsApp</span>
      <span className="absolute -top-10 right-1/2 translate-x-1/2 text-xs bg-black/80 text-white px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200">
        Chat with us
      </span>
    </a>
  );
}

