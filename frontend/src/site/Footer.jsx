import { Link } from 'react-router-dom';
import useContent from '../hooks/useContent';
import { SocialIcon } from './icons';

const Footer = () => {
  const { content: footer, global } = useContent('footer');
  const socials = (footer.socials || []).filter((s) => s?.url);
  const links = (footer.links || []).filter((l) => l?.label);

  return (
    <footer className="bg-white">
      <div className={`mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-10 gap-y-6 px-4 py-14 md:px-16 ${socials.length ? 'md:justify-between' : ''}`}>
        {socials.length > 0 && (
          <ul className="flex flex-wrap items-center justify-center gap-6 md:gap-10" aria-label="Social media">
            {socials.map((s) => (
              <li key={s.name + s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="block transition hover:-translate-y-0.5">
                  <SocialIcon name={s.name} />
                </a>
              </li>
            ))}
          </ul>
        )}
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 md:gap-x-12">
          {links.map((l) => (
            <li key={l.label + l.path}>
              {/^https?:/.test(l.path) ? (
                <a href={l.path} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-[#2f6fb0] hover:underline">{l.label}</a>
              ) : (
                <Link to={l.path || '/'} className="text-lg font-semibold text-[#2f6fb0] hover:underline">{l.label}</Link>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-[#f0ebf5] px-4 py-5 text-center text-sm text-[#8a829b]">
        © {new Date().getFullYear()} {footer.copyright}{global.owner ? ` Owned by ${global.owner}.` : ''}
      </div>
    </footer>
  );
};

export default Footer;
