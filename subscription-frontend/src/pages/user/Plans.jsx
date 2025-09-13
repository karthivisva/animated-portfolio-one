import { useEffect, useState } from 'react';
import apiClient from '../../utils/api';
import Button from '../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';

export default function Plans() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPlans = async () => {
      setLoading(true);
      try {
        const { data } = await apiClient.get('/api/plans');
        setPlans(data || []);
      } catch (err) {
        setError(err?.response?.data?.message || 'Failed to load plans');
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  const subscribe = async (planId) => {
    try {
      await apiClient.post('/api/subscriptions', { planId });
      alert('Subscribed successfully');
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to subscribe');
    }
  };

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {loading && <div className="text-sm text-slate-500">Loading...</div>}
      {error && <div className="text-sm text-red-600">{error}</div>}
      {!loading && !error && plans.map((plan) => (
        <Card key={plan.id}>
          <CardHeader>
            <CardTitle>{plan.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-2 text-2xl font-semibold">${plan.price}/mo</div>
            <div className="mb-4 text-sm text-slate-600">{plan.description}</div>
            <Button onClick={() => subscribe(plan.id)}>Choose Plan</Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

