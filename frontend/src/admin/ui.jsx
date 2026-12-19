// Small shared pieces for the admin pages.

export const AdminTitle = ({ title, text, children }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
    <div className="min-w-0">
      <h1 className="text-3xl font-black text-text-primary">{title}</h1>
      {text && <p className="mt-1 text-text-secondary">{text}</p>}
    </div>
    {children && <div className="flex flex-wrap gap-2">{children}</div>}
  </div>
);

export const Panel = ({ title, children, className = '' }) => (
  <section className={`rounded-3xl bg-white p-5 ring-1 ring-mnline md:p-6 ${className}`}>
    {title && <h2 className="mb-4 text-xl font-black text-text-primary">{title}</h2>}
    {children}
  </section>
);

export const Input = ({ label, hint, className = '', ...props }) => (
  <label className={`adm-label ${className}`}>
    {label}
    <input className="adm-input" {...props} />
    {hint && <span className="text-sm font-normal text-text-secondary">{hint}</span>}
  </label>
);

export const EmptyRow = ({ children }) => (
  <div className="rounded-2xl border-2 border-dashed border-mnline p-8 text-center text-text-secondary">{children}</div>
);

export const RowButton = ({ children, danger, ...props }) => (
  <button type="button" {...props}
    className={`min-h-[40px] rounded-xl px-3 text-sm font-bold ${danger ? 'text-red-600 hover:bg-red-50' : 'text-mnpink hover:bg-mnblush'}`}>
    {children}
  </button>
);
