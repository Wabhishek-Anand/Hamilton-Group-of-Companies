import { MessageCircle } from 'lucide-react';
import { useState } from 'react';

export function WhatsAppButton() {
  const [isHovered, setIsHovered] = useState(false);
  const phoneNumber = "919631089486"; // must be WhatsApp-active number
  const message = "Hi, I'm interested in Hamilton Group services. Could you please provide more information?";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg transition-all duration-300 hover:shadow-xl relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="Contact us on WhatsApp"
      >
        <div className="flex items-center justify-center w-14 h-14">
          <MessageCircle className="w-6 h-6" />
        </div>

        {/* Expandable text */}
        <div
          className={`overflow-hidden transition-all duration-300 ${
            isHovered ? 'max-w-48 pr-4' : 'max-w-0'
          }`}
        >
          <span className="whitespace-nowrap text-sm font-medium">
            Chat with us on WhatsApp
          </span>
        </div>

        {/* Pulse animation */}
        {!isHovered && (
          <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20 pointer-events-none"></div>
        )}
      </a>
    </div>
  );
}
