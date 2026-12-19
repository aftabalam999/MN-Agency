import { useState } from 'react';
import { toast } from 'react-hot-toast';
import api from '../../services/api';
import Button from '../../components/Button';
import useCollection, { freshStamp } from '../useCollection';
import { refreshSettings } from '../../hooks/useSettings';
import defaults from '../../content/defaults';
import { AdminTitle, Panel, Input, EmptyRow, RowButton } from '../ui';

const blank = { title: '', slug: '', content: '', isVisible: true };
const toSlug = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// Extra pages, shown at /p/<slug>.
const PagesAdmin = () => {
  const { items, loading, save, remove } = useCollection('/pages', 'Page');
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [slugTouched, setSlugTouched] = useState(false);

  const reset = () => { setForm(blank); setEditing(null); setSlugTouched(false); };

  const submit = async (e) => {
    e.preventDefault();
    if (await save(editing, { ...form, slug: toSlug(form.slug) })) reset();
  };

  const edit = (p) => {
    setEditing(p._id);
    setSlugTouched(true);
    setForm({ title: p.title, slug: p.slug, content: p.content, isVisible: p.isVisible !== false });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add a link to this page at the end of the top menu.
  const addToMenu = async (p) => {
    try {
      const { data } = await api.get('/settings', { params: { t: freshStamp() } });
      const nav = { ...defaults.nav, ...(data.nav || {}) };
      const links = Array.isArray(nav.items) ? nav.items : defaults.nav.items;
      const path = `/p/${p.slug}`;
      if (links.some((i) => i.path === path)) { toast('This page is already in the menu'); return; }
      await api.post('/settings', { key: 'nav', value: { ...nav, items: [...links, { label: p.title, path }] } });
      refreshSettings();
      toast.success('Added to the top menu');
    } catch {
      toast.error('Could not update the menu');
    }
  };

  return (
    <div>
      <AdminTitle title="Custom pages" text="Make new pages, such as an event or an offer. Each one gets its own link." />
      <Panel title={editing ? `Edit ${form.title || 'page'}` : 'Make a new page'} className="mb-6">
        <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
          <Input label="Title" id="pg-title" required value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value, slug: slugTouched ? form.slug : toSlug(e.target.value) })} />
          <Input label="Link name" id="pg-slug" required value={form.slug}
            onChange={(e) => { setSlugTouched(true); setForm({ ...form, slug: e.target.value }); }}
            hint={`The page will be at /p/${toSlug(form.slug) || 'link-name'}`} />
          <label className="adm-label md:col-span-2">Content
            <textarea className="adm-input min-h-[260px] font-mono text-sm" required value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder={'<h2>Heading</h2>\n<p>Some text…</p>'} />
            <span className="text-sm font-normal text-text-secondary">You can use HTML, e.g. &lt;h2&gt;, &lt;p&gt;, &lt;ul&gt;&lt;li&gt;, &lt;a href="…"&gt;, &lt;img src="…"&gt;.</span>
          </label>
          <label className="flex min-h-[44px] items-center gap-3 font-semibold text-text-primary md:col-span-2">
            <input type="checkbox" checked={form.isVisible} onChange={(e) => setForm({ ...form, isVisible: e.target.checked })} /> Show on the website
          </label>
          <div className="flex flex-wrap gap-2 md:col-span-2">
            <Button type="submit">{editing ? 'Save changes' : 'Make page'}</Button>
            {editing && <Button variant="outline" onClick={reset}>Cancel</Button>}
          </div>
        </form>
      </Panel>

      <Panel title={`All pages (${items.length})`}>
        {loading ? <EmptyRow>Loading…</EmptyRow> : items.length === 0 ? <EmptyRow>No custom pages yet.</EmptyRow> : (
          <ul className="divide-y divide-mnline">
            {items.map((p) => (
              <li key={p._id} className="flex flex-wrap items-center gap-2 py-3">
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-text-primary">{p.title} {p.isVisible === false && <span className="ml-1 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">Hidden</span>}</div>
                  <div className="text-sm text-text-secondary">/p/{p.slug}</div>
                </div>
                <a href={`/p/${p.slug}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[40px] items-center rounded-xl px-3 text-sm font-bold text-text-primary hover:bg-mnblush">View</a>
                <RowButton onClick={() => addToMenu(p)}>Add to menu</RowButton>
                <RowButton onClick={() => edit(p)}>Edit</RowButton>
                <RowButton danger onClick={() => remove(p._id, p.title)}>Delete</RowButton>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
};

export default PagesAdmin;
