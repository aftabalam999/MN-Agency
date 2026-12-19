import useContent, { waLink } from '../hooks/useContent';
import { SmartLink, WhatsAppIcon, MailIcon } from './ui';
import Logo from './Logo';

const socialIcons = {
  facebook: 'M9 8H6v4h3v12h5V12h3.64L18 8h-4V6.33C14 5.38 14.19 5 15.12 5H18V0h-3.81C10.6 0 9 1.58 9 4.62V8z',
  instagram: 'M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z',
  youtube: 'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z',
  tiktok: 'M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.6-2.6 2.6 2.6 0 0 1 3.35-2.49V9.66a5.69 5.69 0 0 0-.75-.05A5.73 5.73 0 0 0 4.13 15.3a5.73 5.73 0 0 0 5.73 5.7 5.73 5.73 0 0 0 5.73-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.28 4.28 0 0 1-3.29-1.48z',
  twitter: 'M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.6l5.24 6.93 6.06-6.93zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41z',
  x: 'M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.6l5.24 6.93 6.06-6.93zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41z',
  telegram: 'M11.94 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5.89 8.17-1.97 9.28c-.14.66-.53.82-1.09.51l-3-2.21-1.45 1.39c-.16.16-.29.29-.6.29l.21-3.04 5.55-5.02c.24-.21-.05-.33-.37-.12l-6.86 4.32-2.96-.92c-.64-.2-.66-.64.14-.95l11.57-4.46c.54-.2 1.01.13.83.93z',
  linkedin: 'M19 0H5a5 5 0 0 0-5 5v14a5 5 0 0 0 5 5h14a5 5 0 0 0 5-5V5a5 5 0 0 0-5-5zM8 19H5V8h3v11zM6.5 6.73a1.76 1.76 0 1 1 0-3.53 1.76 1.76 0 0 1 0 3.53zM20 19h-3v-5.6c0-3.37-4-3.11-4 0V19h-3V8h3v1.77c1.4-2.59 7-2.78 7 2.47V19z',
};

const Footer = () => {
  const { content: footer, global } = useContent('footer');
  const socials = (footer.socials || []).filter((s) => s?.url);
  const links = (footer.links || []).filter((l) => l?.label);
  const wa = waLink(global.whatsapp, `Hi ${global.owner}, I have a question about ${global.name1} ${global.name2}.`);

  return (
    <footer className="mt-auto bg-[#1a0820] text-[#e9d6f0]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div className="min-w-0">
          <Logo global={global} light />
          <p className="mt-4 max-w-md leading-relaxed text-[#c9b8d2]">{footer.about}</p>
          {socials.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map((s) => {
                const path = socialIcons[String(s.name).trim().toLowerCase()];
                return (
                  <a key={s.name + s.url} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}
                    className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-mnpink">
                    {path ? <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={path} /></svg> : <span className="text-sm font-bold">{String(s.name).slice(0, 2)}</span>}
                  </a>
                );
              })}
            </div>
          )}
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">Links</h3>
          <ul className="grid gap-2.5">
            {links.map((l) => (
              <li key={l.label}><SmartLink to={l.path} className="hover:text-white">{l.label}</SmartLink></li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <h3 className="mb-4 font-bold text-white">Contact</h3>
          <ul className="grid gap-3">
            {wa && (
              <li><a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-white"><WhatsAppIcon className="h-5 w-5 flex-none text-[#25d366]" /> +{String(global.whatsapp).replace(/\D/g, '')}</a></li>
            )}
            {global.email && (
              <li><a href={`mailto:${global.email}`} className="flex items-center gap-2.5 break-all hover:text-white"><MailIcon className="h-5 w-5 flex-none text-mnpink" /> {global.email}</a></li>
            )}
            {global.address && <li>{global.address}</li>}
            {global.supportHours && <li className="text-[#c9b8d2]">{global.supportHours}</li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-sm text-[#a993b3] md:px-8">
          <span>© {new Date().getFullYear()} {footer.copyright}</span>
          {global.owner && <span>Owned by {global.owner}</span>}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
