import { useState } from 'react';
import ImageUploader from '../../components/ImageUploader';
import Button from '../../components/Button';
import useCollection from '../useCollection';
import { AdminTitle, Panel, Input, EmptyRow, RowButton } from '../ui';

const blank = { name: '', logo: '', agencyId: '', coinSellerId: '', joinLink: '' };

const ServicesAdmin = () => {
  const { items, loading, save, remove } = useCollection('/services', 'Service');
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (await save(editing, form)) { setForm(blank); setEditing(null); }
  };

  const edit = (s) => {
    setEditing(s._id);
    setForm({ ...blank, ...s });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <AdminTitle title="Services" text="Live-streaming apps shown on the Services page, with your agency IDs and join links." />
      <Panel title={editing ? `Edit ${form.name || 'app'}` : 'Add an app'} className="mb-6">
        <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
          <Input label="App name" id="svc-name" required value={form.name} onChange={set('name')} />
          <Input label="Join link" id="svc-link" type="url" required value={form.joinLink} onChange={set('joinLink')} placeholder="https://…" />
          <div className="adm-label md:col-span-2">
            <label htmlFor="svc-logo">Logo</label>
            <ImageUploader id="svc-logo" value={form.logo} onChange={(url) => setForm({ ...form, logo: url })} placeholder="Paste a logo link or upload" />
          </div>
          <Input label="Agency ID" id="svc-agency" required value={form.agencyId} onChange={set('agencyId')} />
          <Input label="Coin seller ID" id="svc-seller" required value={form.coinSellerId} onChange={set('coinSellerId')} />
          <div className="flex flex-wrap gap-2 md:col-span-2">
            <Button type="submit">{editing ? 'Save changes' : 'Add app'}</Button>
            {editing && <Button variant="outline" onClick={() => { setEditing(null); setForm(blank); }}>Cancel</Button>}
          </div>
        </form>
      </Panel>

      <Panel title={`All apps (${items.length})`}>
        {loading ? <EmptyRow>Loading…</EmptyRow> : items.length === 0 ? <EmptyRow>No apps yet. Add your first one above.</EmptyRow> : (
          <ul className="divide-y divide-mnline">
            {items.map((s) => (
              <li key={s._id} className="flex flex-wrap items-center gap-3 py-3">
                {s.logo ? <img src={s.logo} alt="" className="h-12 w-12 rounded-xl bg-mnblush object-contain p-1" /> : <span className="grid h-12 w-12 place-items-center rounded-xl bg-mnblush font-black text-mnpink">{s.name?.[0]}</span>}
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-text-primary">{s.name}</div>
                  <div className="truncate text-sm text-text-secondary">Agency ID {s.agencyId} · Seller ID {s.coinSellerId}</div>
                </div>
                <RowButton onClick={() => edit(s)}>Edit</RowButton>
                <RowButton danger onClick={() => remove(s._id, s.name)}>Delete</RowButton>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
};

export default ServicesAdmin;
