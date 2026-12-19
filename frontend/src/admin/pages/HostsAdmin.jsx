import { useState } from 'react';
import ImageUploader from '../../components/ImageUploader';
import Button from '../../components/Button';
import useCollection from '../useCollection';
import { AdminTitle, Panel, Input, EmptyRow, RowButton } from '../ui';

const blank = { name: '', image: '', category: '', price: 0, status: 'available', isActive: true };

const HostsAdmin = () => {
  const { items, loading, save, remove } = useCollection('/hosts', 'Host');
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (await save(editing, { ...form, price: Number(form.price) || 0 })) { setForm(blank); setEditing(null); }
  };

  const edit = (h) => {
    setEditing(h._id);
    setForm({ ...blank, ...h });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <AdminTitle title="Hosts" text="Hosts shown on the Hosts page." />
      <Panel title={editing ? `Edit ${form.name || 'host'}` : 'Add a host'} className="mb-6">
        <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
          <Input label="Name" id="host-name" required value={form.name} onChange={set('name')} />
          <Input label="Category" id="host-category" required value={form.category} onChange={set('category')} hint="e.g. Singer, Gamer, Chat" />
          <div className="adm-label md:col-span-2">
            <label htmlFor="host-image">Photo</label>
            <ImageUploader id="host-image" value={form.image} onChange={(url) => setForm({ ...form, image: url })} placeholder="Paste a photo link or upload" />
          </div>
          <Input label="Price (optional)" id="host-price" type="number" min="0" value={form.price} onChange={set('price')} hint="Leave 0 to hide the price" />
          <label className="adm-label">Status
            <select id="host-status" className="adm-input" value={form.status} onChange={set('status')}>
              <option value="available">Available</option>
              <option value="live">Live</option>
              <option value="busy">Busy</option>
            </select>
          </label>
          <label className="flex min-h-[44px] items-center gap-3 font-semibold text-text-primary md:col-span-2">
            <input id="host-active" type="checkbox" checked={form.isActive !== false} onChange={set('isActive')} /> Show on the website
          </label>
          <div className="flex flex-wrap gap-2 md:col-span-2">
            <Button type="submit">{editing ? 'Save changes' : 'Add host'}</Button>
            {editing && <Button variant="outline" onClick={() => { setEditing(null); setForm(blank); }}>Cancel</Button>}
          </div>
        </form>
      </Panel>

      <Panel title={`All hosts (${items.length})`}>
        {loading ? <EmptyRow>Loading…</EmptyRow> : items.length === 0 ? <EmptyRow>No hosts yet. Add your first one above.</EmptyRow> : (
          <ul className="divide-y divide-mnline">
            {items.map((h) => (
              <li key={h._id} className="flex flex-wrap items-center gap-3 py-3">
                {h.image ? <img src={h.image} alt="" className="h-12 w-12 rounded-xl object-cover" /> : <span className="grid h-12 w-12 place-items-center rounded-xl bg-mnblush font-black text-mnpink">{h.name?.[0]}</span>}
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-text-primary">{h.name} {h.isActive === false && <span className="ml-1 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">Hidden</span>}</div>
                  <div className="text-sm capitalize text-text-secondary">{h.category} · {h.status}{Number(h.price) > 0 ? ` · $${h.price}` : ''}</div>
                </div>
                <RowButton onClick={() => edit(h)}>Edit</RowButton>
                <RowButton danger onClick={() => remove(h._id, h.name)}>Delete</RowButton>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
};

export default HostsAdmin;
