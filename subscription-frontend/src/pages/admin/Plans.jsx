import { useEffect, useState } from 'react';
import apiClient from '../../utils/api';
import Button from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import Modal from '../../components/ui/Modal';

export default function ManagePlans() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', price: '', description: '' });

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await apiClient.get('/api/plans');
      setPlans(data || []);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm({ name: '', price: '', description: '' }); setIsOpen(true); };
  const openEdit = (plan) => { setEditing(plan); setForm({ name: plan.name, price: plan.price, description: plan.description }); setIsOpen(true); };

  const save = async () => {
    try {
      if (editing) await apiClient.put(`/api/plans/${editing.id}`, form);
      else await apiClient.post('/api/plans', form);
      setIsOpen(false);
      await load();
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to save');
    }
  };

  const remove = async (plan) => {
    if (!confirm('Delete this plan?')) return;
    try {
      await apiClient.delete(`/api/plans/${plan.id}`);
      await load();
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to delete');
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Plans</h2>
        <Button onClick={openCreate}>New Plan</Button>
      </div>
      {loading && <div className="text-sm text-slate-500">Loading...</div>}
      {error && <div className="text-sm text-red-600">{error}</div>}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((p) => (
          <Card key={p.id} className="p-4">
            <div className="mb-1 text-lg font-semibold">{p.name}</div>
            <div className="mb-2 text-slate-600">${p.price}/mo</div>
            <div className="mb-3 text-sm text-slate-500">{p.description}</div>
            <div className="flex gap-2">
              <Button size="sm" onClick={() => openEdit(p)}>Edit</Button>
              <Button size="sm" variant="outline" onClick={() => remove(p)}>Delete</Button>
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title={editing ? 'Edit Plan' : 'New Plan'}
        footer={
          <>
            <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button onClick={save}>Save</Button>
          </>
        }
      >
        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-sm">Name</label>
            <input className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-950"
              value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-sm">Price</label>
            <input type="number" className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-950"
              value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-sm">Description</label>
            <textarea className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-950"
              value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
        </div>
      </Modal>
    </div>
  );
}

