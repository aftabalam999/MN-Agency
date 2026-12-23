import useContent, { waLink } from '../hooks/useContent';
import { WhatsAppIcon } from './icons';

// Round WhatsApp button in the bottom corner, once a number is set.
const WhatsAppFloat = () => {
  const { global } = useContent();
  const wa = global.showWhatsAppButton ? waLink(global.whatsapp, `Hi ${global.owner}, I want to know more about ${global.name}.`) : null;
  if (!wa) return null;
  return (
    <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_28px_-8px_rgba(37,211,102,.7)] transition hover:scale-105 md:bottom-7 md:right-7 md:h-16 md:w-16">
      <WhatsAppIcon className="h-8 w-8 md:h-9 md:w-9" />
    </a>
  );
};

export default WhatsAppFloat;
