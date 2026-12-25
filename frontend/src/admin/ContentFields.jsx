import { useState } from 'react';
import ImageUploader from '../components/ImageUploader';

// Renders the editor fields described in content/schema.js.

const emptyItem = (fields) =>
  Object.fromEntries(fields.filter((f) => f.name).map((f) => [f.name, f.type === 'toggle' ? false : f.type === 'list' ? [] : '']));

let uid = 0;
const nextId = (prefix) => `${prefix}-${++uid}`;

const Hint = ({ children }) => (children ? <span className="text-sm font-normal text-text-secondary">{children}</span> : null);

const Field = ({ field, value, onChange, idPrefix }) => {
  const [id] = useState(() => nextId(`${idPrefix}-${field.name}`));

  switch (field.type) {
    case 'heading':
      return <h3 className="mt-4 border-t-2 border-mnline pt-6 text-lg font-black text-text-primary first:mt-0 first:border-0 first:pt-0">{field.label}</h3>;

    case 'toggle':
      return (
        <label htmlFor={id} className="flex min-h-[44px] cursor-pointer items-center gap-3 font-semibold text-text-primary">
          <input id={id} type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
          {field.label}
        </label>
      );

    case 'textarea':
      return (
        <label htmlFor={id} className="adm-label">
          {field.label}
          <textarea id={id} rows={field.rows || 3} value={value ?? ''} onChange={(e) => onChange(e.target.value)} className="adm-input" />
          <Hint>{field.hint}</Hint>
        </label>
      );

    case 'image':
      return (
        <div className="adm-label">
          <label htmlFor={id}>{field.label}</label>
          <div className="flex items-center gap-3">
            {value ? <img src={value} alt="" className="h-12 w-12 flex-none rounded-xl object-cover ring-1 ring-mnline" /> : null}
            <ImageUploader id={id} value={value ?? ''} onChange={onChange} required={false} placeholder="Paste an image link or upload" />
            {value ? <button type="button" onClick={() => onChange('')} className="min-h-[44px] flex-none rounded-xl px-3 text-sm font-semibold text-red-600 hover:bg-red-50">Remove</button> : null}
          </div>
          <Hint>{field.hint}</Hint>
        </div>
      );

    case 'link':
      return (
        <label htmlFor={id} className="adm-label">
          {field.label}
          <input id={id} value={value ?? ''} onChange={(e) => onChange(e.target.value)} placeholder="/about or https://…" className="adm-input" list="mn-site-paths" />
          <Hint>{field.hint || 'A page on this site (e.g. /contact) or a full web address.'}</Hint>
        </label>
      );

    case 'group':
      return <Fields fields={field.fields} value={value || {}} onChange={onChange} idPrefix={id} />;

    case 'list':
      return <ListField field={field} value={Array.isArray(value) ? value : []} onChange={onChange} idPrefix={id} />;

    default:
      return (
        <label htmlFor={id} className="adm-label">
          {field.label}
          <input id={id} value={value ?? ''} onChange={(e) => onChange(e.target.value)} className="adm-input" />
          <Hint>{field.hint}</Hint>
        </label>
      );
  }
};

export const Fields = ({ fields, value, onChange, idPrefix = 'f' }) => (
  <div className="grid grid-cols-1 gap-5">
    {fields.map((f, i) => (
      <Field
        key={f.name || `h${i}`}
        field={f}
        idPrefix={idPrefix}
        value={f.name ? value?.[f.name] : undefined}
        onChange={(v) => onChange({ ...value, [f.name]: v })}
      />
    ))}
  </div>
);

const iconBtn = 'flex-none grid h-10 w-10 place-items-center rounded-xl text-text-secondary hover:bg-white hover:text-text-primary disabled:opacity-30';

const ListField = ({ field, value, onChange, idPrefix }) => {
  const [open, setOpen] = useState(null);
  const update = (i, item) => onChange(value.map((v, j) => (j === i ? item : v)));
  const move = (i, d) => {
    const next = [...value];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
    setOpen(open === i ? i + d : open);
  };
  const remove = (i) => {
    if (!window.confirm('Remove this item?')) return;
    onChange(value.filter((_, j) => j !== i));
    setOpen(null);
  };
  const add = () => {
    onChange([...value, emptyItem(field.fields)]);
    setOpen(value.length);
  };

  return (
    <div className="grid grid-cols-1 gap-2.5">
      <div className="text-sm font-semibold text-text-primary">{field.label}</div>
      <Hint>{field.hint}</Hint>
      {value.map((item, i) => {
        const title = item?.[field.itemLabel] || `Item ${i + 1}`;
        const isOpen = open === i;
        return (
          <div key={i} className="rounded-2xl bg-mnlav/50 ring-1 ring-mnline">
            <div className="flex items-center gap-1 p-1.5">
              <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}
                className="flex min-h-[44px] min-w-0 flex-1 items-center gap-2 rounded-xl px-3 text-left font-semibold text-text-primary hover:bg-white">
                <span className={`text-mnviolet transition ${isOpen ? 'rotate-90' : ''}`}>▸</span>
                <span className="truncate">{title}</span>
              </button>
              <button type="button" className={iconBtn} onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${title} up`}>↑</button>
              <button type="button" className={iconBtn} onClick={() => move(i, 1)} disabled={i === value.length - 1} aria-label={`Move ${title} down`}>↓</button>
              <button type="button" className={`${iconBtn} hover:!text-red-600`} onClick={() => remove(i)} aria-label={`Remove ${title}`}>✕</button>
            </div>
            {isOpen && (
              <div className="border-t border-mnline bg-white p-4">
                <Fields fields={field.fields} value={item || {}} onChange={(v) => update(i, v)} idPrefix={`${idPrefix}-${i}`} />
              </div>
            )}
          </div>
        );
      })}
      <button type="button" onClick={add}
        className="min-h-[44px] rounded-2xl border-2 border-dashed border-mnline font-semibold text-mnviolet hover:border-mnviolet">
        + Add {field.label.toLowerCase().replace(/s$/, '')}
      </button>
    </div>
  );
};

// Paths the link fields suggest while typing.
export const SitePaths = () => (
  <datalist id="mn-site-paths">
    {['/#home', '/#agency', '/apps', '/apps/tikko', '/blog', '/#live', '/#about', '/#contact', '/terms-conditions', '/privacy-policy', '/child-safety-policy'].map((p) => (
      <option key={p} value={p} />
    ))}
  </datalist>
);
