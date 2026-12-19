import { useState } from 'react';
import api from '../services/api';
import useContent from '../hooks/useContent';
import { PageHero, Band, ContactCards, btnMain } from '../components/ui';

// Messages arrive in Admin → Messages; the page text is in Admin → Site content → Contact page.
const empty = { name: '', email: '', phone: '', message: '' };
const input = 'w-full rounded-2xl border-2 border-mnline bg-white px-4 py-3 text-base text-text-primary outline-none transition focus:border-mnpink';

const Contact = () => {
  const { content: c, global } = useContent('page_contact');
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'loading', message: '' });
    try {
      await api.post('/contacts', form);
      setStatus({ state: 'success', message: c.successText });
      setForm(empty);
    } catch (error) {
      setStatus({ state: 'error', message: error.response?.data?.message || 'Could not send your message. Please try again or message us on WhatsApp.' });
    }
  };

  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <PageHero pill={c.pill} title={c.title} subtitle={c.subtitle} />
      <Band inner="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <form onSubmit={submit} className="grid gap-4 rounded-[28px] bg-white p-6 ring-1 ring-mnline md:p-8">
          <h2 className="text-2xl font-black text-text-primary">{c.formTitle}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 font-semibold text-text-primary">Your name
              <input id="contact-name" name="name" required autoComplete="name" value={form.name} onChange={set} className={input} />
            </label>
            <label className="grid gap-1.5 font-semibold text-text-primary">Phone or WhatsApp
              <input id="contact-phone" name="phone" type="tel" required autoComplete="tel" value={form.phone} onChange={set} className={input} />
            </label>
          </div>
          <label className="grid gap-1.5 font-semibold text-text-primary">Email
            <input id="contact-email" name="email" type="email" required autoComplete="email" value={form.email} onChange={set} className={input} />
          </label>
          <label className="grid gap-1.5 font-semibold text-text-primary">Message
            <textarea id="contact-message" name="message" required rows={5} value={form.message} onChange={set} className={input}
              placeholder="Tell us if you want to join as a host or agent, and your app user ID" />
          </label>
          {status.message && (
            <p role="status" className={`rounded-2xl px-4 py-3 font-semibold ${status.state === 'success' ? 'bg-[#e2fff0] text-[#0b7a55]' : 'bg-red-50 text-red-600'}`}>{status.message}</p>
          )}
          <button type="submit" disabled={status.state === 'loading'} className={btnMain}>
            {status.state === 'loading' ? 'Sending…' : 'Send message'}
          </button>
        </form>
        <div className="min-w-0">
          <h2 className="mb-5 text-2xl font-black text-text-primary">{c.sideTitle}</h2>
          <ContactCards global={global} />
        </div>
      </Band>
    </div>
  );
};

export default Contact;
