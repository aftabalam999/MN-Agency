import { useState } from 'react';
import Button from '../../components/Button';
import useCollection from '../useCollection';
import { AdminTitle, Panel, Input, EmptyRow, RowButton } from '../ui';

const blankPlan = { coins: '', price: '' };
const blank = { appName: '', plans: [{ ...blankPlan }] };

// Each app has its own list of coin plans.
const RechargeAdmin = () => {
  const { items, loading, save, remove } = useCollection('/recharge-plans', 'Recharge app');
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);

  const setPlan = (i, k, v) => setForm({ ...form, plans: form.plans.map((p, j) => (j === i ? { ...p, [k]: v } : p)) });

  const submit = async (e) => {
    e.preventDefault();
    const plans = form.plans
      .filter((p) => p.coins !== '' && p.price !== '')
      .map((p) => ({ coins: Number(p.coins), price: Number(p.price) }));
    if (await save(editing, { appName: form.appName, plans })) { setForm(blank); setEditing(null); }
  };

  const edit = (a) => {
    setEditing(a._id);
    setForm({ appName: a.appName, plans: a.plans?.length ? a.plans.map((p) => ({ coins: p.coins, price: p.price })) : [{ ...blankPlan }] });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <AdminTitle title="Recharge plans" text="Coin plans shown on the Recharge page. Visitors order them on WhatsApp." />
      <Panel title={editing ? `Edit ${form.appName || 'app'}` : 'Add an app with its plans'} className="mb-6">
        <form onSubmit={submit} className="grid gap-4">
          <Input label="App name" id="rc-app" required value={form.appName} onChange={(e) => setForm({ ...form, appName: e.target.value })} />
          <div className="grid gap-2">
            <div className="text-sm font-semibold text-text-primary">Plans</div>
            {form.plans.map((p, i) => (
              <div key={i} className="flex flex-wrap items-end gap-3 rounded-2xl bg-mnblush/50 p-3">
                <Input label="Coins" id={`rc-coins-${i}`} type="number" min="1" required value={p.coins} onChange={(e) => setPlan(i, 'coins', e.target.value)} className="min-w-[120px] flex-1" />
                <Input label="Price" id={`rc-price-${i}`} type="number" min="0" step="0.01" required value={p.price} onChange={(e) => setPlan(i, 'price', e.target.value)} className="min-w-[120px] flex-1" />
                <RowButton danger disabled={form.plans.length === 1} onClick={() => setForm({ ...form, plans: form.plans.filter((_, j) => j !== i) })}>Remove</RowButton>
              </div>
            ))}
            <button type="button" onClick={() => setForm({ ...form, plans: [...form.plans, { ...blankPlan }] })}
              className="min-h-[44px] rounded-2xl border-2 border-dashed border-mnline font-semibold text-mnpink hover:border-mnpink">
              + Add plan
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="submit">{editing ? 'Save changes' : 'Add app'}</Button>
            {editing && <Button variant="outline" onClick={() => { setEditing(null); setForm(blank); }}>Cancel</Button>}
          </div>
        </form>
      </Panel>

      <Panel title={`All apps (${items.length})`}>
        {loading ? <EmptyRow>Loading…</EmptyRow> : items.length === 0 ? <EmptyRow>No recharge plans yet.</EmptyRow> : (
          <ul className="divide-y divide-mnline">
            {items.map((a) => (
              <li key={a._id} className="flex flex-wrap items-center gap-3 py-3">
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-text-primary">{a.appName}</div>
                  <div className="text-sm text-text-secondary">
                    {(a.plans || []).map((p) => `${Number(p.coins).toLocaleString()} coins for ${p.price}`).join(' · ') || 'No plans'}
                  </div>
                </div>
                <RowButton onClick={() => edit(a)}>Edit</RowButton>
                <RowButton danger onClick={() => remove(a._id, a.appName)}>Delete</RowButton>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
};

export default RechargeAdmin;
