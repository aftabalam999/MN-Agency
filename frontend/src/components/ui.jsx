import { Link } from 'react-router-dom';

// Shared building blocks for the public website, in the MN Agency style.

export const btnMain =
  'inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-mnpink to-mnorange px-7 font-bold text-white shadow-[0_10px_24px_-10px_rgba(255,45,135,0.7)] transition hover:opacity-95 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-mnorange disabled:opacity-60';
export const btnGhost =
  'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border-2 border-mnline bg-white px-7 font-bold text-text-primary transition hover:border-mnpink focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-mnorange';
export const btnWhite =
  'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-white px-7 font-bold text-mnpink transition hover:bg-white/90 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white';

// A link that works for both inside pages (/about) and outside sites (https://…)
export const SmartLink = ({ to = '', children, ...props }) =>
  /^(https?:|mailto:|tel:)/.test(to) ? (
    <a href={to} target={to.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" {...props}>{children}</a>
  ) : (
    <Link to={to || '/'} {...props}>{children}</Link>
  );

const tones = {
  white: 'bg-white text-text-primary',
  blush: 'bg-mnblush text-text-primary',
  plum: 'bg-mnplum text-white',
};

// A full-width band with the content centred inside.
export const Band = ({ tone = 'white', className = '', inner = '', children, id }) => (
  <section id={id} className={`${tones[tone]} ${className}`}>
    <div className={`mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24 ${inner}`}>{children}</div>
  </section>
);

export const Pill = ({ children, dark }) =>
  children ? (
    <div className={`mb-5 inline-flex rounded-full px-4 py-1.5 text-sm font-bold ${dark ? 'bg-white/15 text-white' : 'bg-white/80 text-mnpink ring-1 ring-mnline'}`}>{children}</div>
  ) : null;

export const H2 = ({ children, className = '' }) => (
  <h2 className={`text-3xl font-black leading-[1.1] tracking-tight md:text-5xl ${className}`}>{children}</h2>
);

export const Lead = ({ children, dark, className = '' }) =>
  children ? <p className={`mt-3 max-w-2xl text-lg leading-relaxed ${dark ? 'text-[#e9d6f0]' : 'text-text-secondary'} ${className}`}>{children}</p> : null;

// Top band of every inner page.
// Older saved titles may contain HTML tags; show them as plain text.
const plain = (t) => String(t ?? '').replace(/<[^>]*>/g, '');

export const PageHero = ({ pill, title, subtitle, children, aside }) => (
  <section className="relative bg-mnblush bg-[radial-gradient(60%_90%_at_90%_10%,rgba(255,138,31,0.28),transparent_70%),radial-gradient(50%_80%_at_0%_100%,rgba(255,45,135,0.22),transparent_70%)]">
    <div className={`mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:px-8 md:py-20 ${aside ? 'lg:grid-cols-[1.2fr_0.8fr]' : ''}`}>
      <div className="min-w-0">
        <Pill>{pill}</Pill>
        <h1 className="text-4xl font-black leading-[1.05] tracking-tight text-text-primary md:text-6xl">{plain(title)}</h1>
        {subtitle && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text-secondary">{plain(subtitle)}</p>}
        {children}
      </div>
      {aside && <div className="min-w-0">{aside}</div>}
    </div>
  </section>
);

export const NumberBadge = ({ n }) => (
  <span className="mb-4 grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-mnpink to-mnorange text-lg font-black text-white">{n}</span>
);

// Pink gradient call-to-action band.
export const CtaBand = ({ title, text, button, to = '/contact', secondary }) => (
  <section className="bg-white">
    <div className="mx-auto max-w-7xl px-4 pb-16 md:px-8 md:pb-24">
      <div className="flex flex-col items-start gap-6 rounded-[32px] bg-gradient-to-r from-mnpink to-mnorange p-8 text-white md:flex-row md:items-center md:justify-between md:p-12">
        <div className="min-w-0">
          <h2 className="text-3xl font-black leading-tight md:text-4xl">{title}</h2>
          {text && <p className="mt-2 max-w-xl text-lg text-white/90">{text}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          {button && <SmartLink to={to} className={btnWhite}>{button}</SmartLink>}
          {secondary}
        </div>
      </div>
    </div>
  </section>
);

export const Empty = ({ children }) => (
  <div className="col-span-full rounded-3xl border-2 border-dashed border-mnline p-10 text-center text-text-secondary">{children}</div>
);

// Plain text with blank lines as paragraphs and "- " lines as bullets.
export const RichText = ({ text = '', className = '' }) => {
  const blocks = String(text).split(/\n\s*\n/);
  return (
    <div className={`space-y-4 leading-relaxed ${className}`}>
      {blocks.map((block, i) => {
        const lines = block.split('\n').filter((l) => l.trim());
        const bullets = lines.filter((l) => /^\s*[-•]\s+/.test(l));
        const plain = lines.filter((l) => !/^\s*[-•]\s+/.test(l));
        return (
          <div key={i} className="space-y-3">
            {plain.length > 0 && <p>{plain.join(' ')}</p>}
            {bullets.length > 0 && (
              <ul className="space-y-2">
                {bullets.map((b, j) => (
                  <li key={j} className="flex gap-3">
                    <span className="mt-2.5 h-2 w-2 flex-none rounded-full bg-mnpink" />
                    <span>{b.replace(/^\s*[-•]\s+/, '')}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
};

export const LoadingGrid = ({ count = 6, className = 'sm:grid-cols-2 lg:grid-cols-3', h = 'h-72' }) => (
  <div className={`grid gap-6 ${className}`}>
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className={`${h} animate-pulse rounded-3xl bg-mnblush`} />
    ))}
  </div>
);

export const WhatsAppIcon = ({ className = 'h-6 w-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.82 9.82 0 0 1 9.88 9.89c0 5.45-4.43 9.88-9.88 9.88zm8.41-18.3A11.8 11.8 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.4z" />
  </svg>
);

export const MailIcon = ({ className = 'h-6 w-6' }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3.5 6l8.5 7 8.5-7" />
  </svg>
);

// WhatsApp / email contact cards, from the Global settings.
export const ContactCards = ({ global, message }) => {
  const wa = global.whatsapp ? `https://wa.me/${String(global.whatsapp).replace(/\D/g, '')}?text=${encodeURIComponent(message || `Hi ${global.owner}, I want to join ${global.name1} ${global.name2}.`)}` : null;
  return (
    <div className="grid gap-4">
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-3xl border-2 border-mnline bg-white p-5 transition hover:border-[#25d366]">
          <span className="grid h-12 w-12 flex-none place-items-center rounded-full bg-[#25d366] text-white"><WhatsAppIcon /></span>
          <span className="min-w-0">
            <b className="block text-lg text-text-primary">Chat on WhatsApp</b>
            <span className="text-text-secondary">+{String(global.whatsapp).replace(/\D/g, '')}</span>
          </span>
        </a>
      )}
      {global.email && (
        <a href={`mailto:${global.email}`} className="flex items-center gap-4 rounded-3xl border-2 border-mnline bg-white p-5 transition hover:border-mnpink">
          <span className="grid h-12 w-12 flex-none place-items-center rounded-full bg-mnpink text-white"><MailIcon /></span>
          <span className="min-w-0">
            <b className="block text-lg text-text-primary">Email us</b>
            <span className="break-all text-text-secondary">{global.email}</span>
          </span>
        </a>
      )}
      {global.supportHours && (
        <div className="flex items-center gap-4 rounded-3xl border-2 border-mnline bg-white p-5">
          <span className="grid h-12 w-12 flex-none place-items-center rounded-full bg-mnplum text-white">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
          </span>
          <span className="min-w-0">
            <b className="block text-lg text-text-primary">Support hours</b>
            <span className="text-text-secondary">{global.supportHours}</span>
          </span>
        </div>
      )}
      {!wa && !global.email && (
        <p className="rounded-3xl border-2 border-dashed border-mnline p-5 text-text-secondary">
          Add the WhatsApp number and email in Admin → Site content → Brand and contact.
        </p>
      )}
    </div>
  );
};
