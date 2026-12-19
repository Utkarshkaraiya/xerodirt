import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/917558597336?text=Hi%20Xerodirt!%20I%20would%20like%20to%20book%20a%20cleaning%20service."
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp"
      id="whatsapp-float"
    >
      <FaWhatsapp className="h-6 w-6" />
    </a>
  );
}
