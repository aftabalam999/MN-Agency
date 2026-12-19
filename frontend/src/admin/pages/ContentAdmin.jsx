import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import api from '../../services/api';
import schema from '../../content/schema';
import defaults from '../../content/defaults';
import { mergeContent } from '../../hooks/useContent';
import { refreshSettings } from '../../hooks/useSettings';
import { Fields, SitePaths } from '../ContentFields';

// Admin → Site content: edit the text, pictures and lists of every page.

const without = (obj, k) => {
  const out = { ...obj };
  delete out[k];
  return out;
};
const groups = [...new Set(schema.map((s) => s.group))];

const ContentAdmin = () => {
  const [params, setParams] = useSearchParams();
  const key = schema.some((s) => s.key === params.get('section')) ? params.get('section') : schema[0].key;
  const section = schema.find((s) => s.key === key);

  const [saved, setSaved] = useState(null);
  const [drafts, setDrafts] = useState({});
  const [pages, setPages] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    // Skip the browser cache so the editor always shows what is really saved.
    api.get('/settings', { params: { t: Date.now() } })
      .then(({ data }) => setSaved(data || {}))
      .catch(() => { toast.error('Could not load the site content'); setSaved({}); });
    api.get('/pages').then(({ data }) => setPages(Array.isArray(data) ? data : [])).catch(() => {});
  }, []);

  const current = useMemo(() => (saved ? mergeContent(defaults[key] || {}, saved[key]) : null), [saved, key]);
  const draft = drafts[key] ?? current;
  const dirtyKeys = Object.keys(drafts).filter((k) => JSON.stringify(drafts[k]) !== JSON.stringify(mergeContent(defaults[k] || {}, saved?.[k])));
  const dirty = dirtyKeys.includes(key);

  useEffect(() => {
    if (!dirtyKeys.length) return undefined;
    const warn = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirtyKeys.length]);

  const save = async () => {
    setSaving(true);
    try {
      await api.post('/settings', { key, value: draft });
      setSaved((s) => ({ ...s, [key]: draft }));
      setDrafts((d) => without(d, key));
      refreshSettings();
      toast.success(`${section.title} saved`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save. Are you still signed in?');
    }
    setSaving(false);
  };

  const discard = () => setDrafts((d) => without(d, key));

  const resetToDefault = () => {
    if (!window.confirm(`Put the original text back for ${section.title}? You still need to press Save.`)) return;
    setDrafts((d) => ({ ...d, [key]: JSON.parse(JSON.stringify(defaults[key])) }));
  };

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[260px_minmax(0,1fr)]">
      <SitePaths extra={pages.map((p) => `/p/${p.slug}`)} />

      <aside className="min-w-0">
        <h1 className="mb-1 text-3xl font-black text-text-primary">Site content</h1>
        <p className="mb-5 text-text-secondary">Pick a part of the website to edit.</p>
        <label htmlFor="section-pick" className="adm-label xl:hidden">
          Section
          <select id="section-pick" value={key} onChange={(e) => setParams({ section: e.target.value })} className="adm-input">
            {schema.map((s) => <option key={s.key} value={s.key}>{s.group}: {s.title}{dirtyKeys.includes(s.key) ? ' (unsaved)' : ''}</option>)}
          </select>
        </label>
        <nav className="hidden gap-5 xl:grid" aria-label="Content sections">
          {groups.map((g) => (
            <div key={g}>
              <div className="mb-1.5 px-3 text-sm font-bold text-text-secondary">{g}</div>
              {schema.filter((s) => s.group === g).map((s) => (
                <button key={s.key} onClick={() => setParams({ section: s.key })}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 text-left font-semibold ${s.key === key ? 'bg-mnblush text-mnpink' : 'text-text-primary hover:bg-white'}`}>
                  {s.title}
                  {dirtyKeys.includes(s.key) && <span className="h-2.5 w-2.5 rounded-full bg-mnorange" title="Unsaved changes" />}
                </button>
              ))}
            </div>
          ))}
        </nav>
      </aside>

      <section className="min-w-0 rounded-3xl bg-white ring-1 ring-mnline">
        <div className="sticky top-16 z-10 flex flex-wrap lg:top-0 items-center justify-between gap-3 rounded-t-3xl border-b border-mnline bg-white/95 p-4 backdrop-blur md:px-6">
          <div className="min-w-0">
            <h2 className="text-xl font-black text-text-primary">{section.title}</h2>
            {dirty ? <p className="text-sm font-semibold text-mnorange">Unsaved changes</p> : <p className="text-sm text-text-secondary">All changes saved</p>}
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={section.path} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center rounded-xl px-4 font-semibold text-text-secondary hover:bg-mnblush">View page</a>
            {dirty && <button onClick={discard} className="min-h-[44px] rounded-xl px-4 font-semibold text-text-secondary hover:bg-mnblush">Undo changes</button>}
            <button onClick={save} disabled={!dirty || saving}
              className="min-h-[44px] rounded-xl bg-gradient-to-r from-mnpink to-mnorange px-6 font-bold text-white disabled:opacity-40">
              {saving ? 'Saving…' : 'Save'}
            </button>
          </div>
        </div>

        <div className="p-4 md:p-6">
          {section.help && <p className="mb-6 rounded-2xl bg-mnblush px-4 py-3 text-text-primary">{section.help}</p>}
          {!draft ? (
            <div className="grid gap-4">{[0, 1, 2, 3].map((i) => <div key={i} className="h-14 animate-pulse rounded-xl bg-mnblush" />)}</div>
          ) : (
            <Fields key={key} fields={section.fields} value={draft} onChange={(v) => setDrafts((d) => ({ ...d, [key]: v }))} idPrefix={key} />
          )}
          <div className="mt-10 border-t border-mnline pt-5">
            <button onClick={resetToDefault} className="min-h-[44px] rounded-xl px-3 text-sm font-semibold text-text-secondary hover:bg-mnblush">
              Put back the original text for this section
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContentAdmin;
