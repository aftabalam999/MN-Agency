import { Link } from 'react-router-dom';
import { HandshakeIcon } from './icons';

// The hand-drawn curly line under a word in the titles.
export const Swoosh = ({ className = '' }) => (
  <svg className={`pointer-events-none absolute ${className}`} viewBox="0 0 260 90" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="mn-swoosh" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#a13cf2" />
        <stop offset="1" stopColor="#f472d0" />
      </linearGradient>
    </defs>
    <path
      d="M6 86C26 62 52 50 80 54c26 4 24 32 6 32-17 0-18-26 14-44 34-19 92-30 154-32"
      stroke="url(#mn-swoosh)" strokeWidth="6" strokeLinecap="round"
    />
  </svg>
);

// A title whose last word gets the curly line, like "Become an Agency".
export const SwooshTitle = ({ text = '', as = 'h2', className = '' }) => {
  const Tag = as;
  const words = String(text).trim().split(/\s+/);
  const last = words.pop() || '';
  return (
    <Tag className={`font-black tracking-tight text-mnink ${className}`}>
      {words.join(' ')}{words.length ? ' ' : ''}
      <span className="relative inline-block whitespace-nowrap">
        <span className="relative z-10">{last}</span>
        <Swoosh className="-bottom-[38%] -left-[22%] h-[110%] w-[150%] min-w-[130px]" />
      </span>
    </Tag>
  );
};

// The big gradient "agency link" button.
export const AgencyButton = ({ to, children, big }) => {
  const cls = big
    ? 'flex min-h-[64px] w-full items-center justify-center gap-3 rounded-2xl border-2 border-white/80 px-6 text-xl font-extrabold uppercase tracking-wide md:min-h-[78px] md:text-2xl'
    : 'inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full px-7 text-lg font-extrabold uppercase md:text-xl';
  const full = `${cls} bg-gradient-to-r from-[#9b2cf5] via-[#ff4fa3] to-[#ffa53b] text-white shadow-[0_14px_30px_-12px_rgba(155,44,245,.75)] transition hover:brightness-105 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-mnviolet`;
  const inner = <><HandshakeIcon className={big ? 'h-7 w-9 md:h-8 md:w-10' : 'h-6 w-8'} />{children}</>;
  if (/^(https?:|mailto:|tel:)/.test(to || '')) {
    return <a href={to} target="_blank" rel="noopener noreferrer" className={full}>{inner}</a>;
  }
  return <Link to={to || '/#contact'} className={full}>{inner}</Link>;
};

// Soft round bubbles and a star, for decoration on the cards.
export const Bubbles = ({ className = '' }) => (
  <div className={`pointer-events-none absolute ${className}`} aria-hidden="true">
    <span className="absolute left-0 top-0 h-10 w-10 rounded-full bg-[radial-gradient(circle_at_30%_30%,#fff,#c9f3ff_45%,#f7b6ff)] opacity-90" />
    <span className="absolute left-1 top-12 h-5 w-5 rounded-full bg-[radial-gradient(circle_at_30%_30%,#fff,#bfefff_50%,#f0b6ff)] opacity-80" />
  </div>
);

export const Star = ({ className = '' }) => (
  <svg className={`pointer-events-none absolute ${className}`} viewBox="0 0 48 48" aria-hidden="true">
    <defs>
      <linearGradient id="mn-star" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#b9f1ff" />
        <stop offset=".5" stopColor="#ffd3f4" />
        <stop offset="1" stopColor="#9fc4ff" />
      </linearGradient>
    </defs>
    <path fill="url(#mn-star)" d="M24 3c2 0 3 6 5 9s9 3 10 5-4 6-5 10 2 10 0 12-8-2-10-2-8 4-10 2 1-8 0-12-6-8-5-10 8-2 10-5 3-9 5-9z" />
  </svg>
);
