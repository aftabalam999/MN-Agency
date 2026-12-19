import useContent, { waLink } from '../hooks/useContent';
import { WhatsAppIcon } from './ui';

// Floating WhatsApp button on every public page, once a number is set
// in Admin → Site content → Brand and contact.
const WhatsAppButton = () => {
  const { global } = useContent();
  const href = waLink(global.whatsapp, `Hi ${global.owner}, I'm interested in joining ${global.name1} ${global.name2}.`);
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105">
      <WhatsAppIcon className="h-8 w-8" />
    </a>
  );
};

export default WhatsAppButton;
