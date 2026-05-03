import { useEffect, useState } from 'react';
import api from '../../services/api';
import Card from '../../components/Card';

const ContactsAdmin = () => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const fetchMessages = async () => {
      try { const { data } = await api.get('/contacts'); setMessages(data); } 
      catch (err) { console.error(err); }
    };
    fetchMessages();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-text-primary mb-8">Message Inbox</h1>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-text-secondary">
                <th className="p-4">Date</th><th className="p-4">Client</th><th className="p-4">Contact</th><th className="p-4">Message</th><th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {messages.map(msg => (
                <tr key={msg._id} className={`border-b last:border-0 hover:bg-gray-50 transition-colors ${msg.status==='new'?'bg-primary/5':''}`}>
                  <td className="p-4 whitespace-nowrap">{new Date(msg.createdAt).toLocaleDateString()}</td>
                  <td className="p-4 font-medium">{msg.name}</td>
                  <td className="p-4">
                     <p>{msg.email}</p>
                     <p className="text-sm text-gray-500">{msg.phone}</p>
                  </td>
                  <td className="p-4 max-w-md">{msg.message}</td>
                  <td className="p-4">
                     <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${msg.status==='new' ? 'bg-[#E6F7F5] text-primary' : 'bg-gray-100 text-gray-600'}`}>{msg.status}</span>
                  </td>
                </tr>
              ))}
              {messages.length === 0 && (
                <tr><td colSpan="5" className="p-4 text-center text-gray-500">No messages in inbox.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
export default ContactsAdmin;
