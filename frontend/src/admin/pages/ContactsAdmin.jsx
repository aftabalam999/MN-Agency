import { useState } from 'react';
import { toast } from 'react-hot-toast';
import api from '../../services/api';
import useCollection from '../useCollection';
import { waLink } from '../../hooks/useContent';
import { AdminTitle, Panel, EmptyRow, RowButton } from '../ui';

// Messages sent from the Contact page.
const ContactsAdmin = () => {
  const { items, loading, remove, reload } = useCollection('/contacts', 'Message');
  const [filter, setFilter] = useState('new');

  const setStatus = async (m, status) => {
    try {
      await api.put(`/contacts/${m._id}`, { status });
      reload();
    } catch {
      toast.error('Could not update the message');
    }
  };

  const shown = filter === 'all' ? items : items.filter((m) => m.status === filter);
  const count = (s) => items.filter((m) => m.status === s).length;

  return (
    <div>
      <AdminTitle title="Messages" text="Messages sent from the Contact page." />
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter messages">
        {[['new', `New (${count('new')})`], ['resolved', `Done (${count('resolved')})`], ['all', `All (${items.length})`]].map(([k, label]) => (
          <button key={k} onClick={() => setFilter(k)} aria-pressed={filter === k}
            className={`min-h-[44px] rounded-full px-4 font-semibold ${filter === k ? 'bg-gradient-to-r from-mnpink to-mnorange text-white' : 'bg-white text-text-primary ring-1 ring-mnline'}`}>
            {label}
          </button>
        ))}
      </div>
      <Panel>
        {loading ? <EmptyRow>Loading…</EmptyRow> : shown.length === 0 ? <EmptyRow>No messages here.</EmptyRow> : (
          <ul className="divide-y divide-mnline">
            {shown.map((m) => {
              const wa = waLink(m.phone, `Hi ${m.name}, thanks for contacting us.`);
              return (
                <li key={m._id} className="grid gap-2 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-bold text-text-primary">{m.name}</span>
                      {m.status === 'new' && <span className="ml-2 rounded-full bg-mnblush px-2 py-0.5 text-xs font-bold text-mnpink">New</span>}
                      <div className="text-sm text-text-secondary">{new Date(m.createdAt).toLocaleString()}</div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[40px] items-center rounded-xl px-3 text-sm font-bold text-[#0b7a55] hover:bg-[#e2fff0]">WhatsApp</a>}
                      <a href={`mailto:${m.email}`} className="inline-flex min-h-[40px] items-center rounded-xl px-3 text-sm font-bold text-mnpink hover:bg-mnblush">Email</a>
                      {m.status === 'new'
                        ? <RowButton onClick={() => setStatus(m, 'resolved')}>Mark done</RowButton>
                        : <RowButton onClick={() => setStatus(m, 'new')}>Mark new</RowButton>}
                      <RowButton danger onClick={() => remove(m._id, `the message from ${m.name}`)}>Delete</RowButton>
                    </div>
                  </div>
                  <div className="text-sm text-text-secondary">{m.email} · {m.phone}</div>
                  <p className="whitespace-pre-line rounded-2xl bg-[#faf6fb] p-3 text-text-primary">{m.message}</p>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>
    </div>
  );
};

export default ContactsAdmin;
