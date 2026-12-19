import { useState } from 'react';
import api from '../services/api';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Button from '../components/Button';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'loading', message: '' });
    try {
      await api.post('/contacts', formData);
      setStatus({ state: 'success', message: 'Message sent successfully! We will get back to you soon.' });
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error(error);
      setStatus({ state: 'error', message: error.response?.data?.message || 'Failed to send message.' });
    }
  };

  return (
    <div className="ui-section max-w-4xl">
      <SectionTitle pill="Support" title="Get In Touch" subtext="Have questions about joining, recharging, or managing your account? Drop us a line." />
      
      <Card className="mt-10">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-text-primary mb-2">Name</label>
              <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow bg-background/50" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-text-primary mb-2">Email</label>
              <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow bg-background/50" placeholder="john@example.com" />
            </div>
          </div>
          <div>
             <label className="block text-sm font-semibold text-text-primary mb-2">Phone</label>
             <input type="text" name="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow bg-background/50" placeholder="+1 234 567 8900" />
          </div>
          <div>
             <label className="block text-sm font-semibold text-text-primary mb-2">Message</label>
             <textarea name="message" required rows="5" value={formData.message} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow bg-background/50" placeholder="How can we help?"></textarea>
          </div>
          
          {status.message && (
            <div className={`p-4 rounded-xl font-medium text-center ${status.state === 'success' ? 'bg-[#ffe0ef] text-primary' : 'bg-red-50 text-red-600'}`}>
              {status.message}
            </div>
          )}

          <Button type="submit" disabled={status.state === 'loading'} className="w-full">
            {status.state === 'loading' ? 'Sending...' : 'Send Message'}
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default Contact;
