import { useEffect, useState } from 'react';
import apiClient from '../../utils/api';
import Button from '../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';

export default function Subscription() {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await apiClient.get('/api/subscriptions/my');
      setSubscription(data);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const update = async (action) => {
    try {
      await apiClient.put('/api/subscriptions', { action });
      await load();
      alert('Updated');
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to update');
    }
  };

  const cancel = async () => {
    try {
      await apiClient.post('/api/subscriptions/cancel');
      await load();
      alert('Cancelled');
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to cancel');
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage Subscription</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="text-sm text-slate-500">Loading...</div>
        ) : error ? (
          <div className="text-sm text-red-600">{error}</div>
        ) : subscription ? (
          <div className="space-y-3 text-sm">
            <div>Plan: <span className="font-medium">{subscription.planName}</span></div>
            <div>Status: {subscription.status}</div>
            <div>Renewal: {subscription.renewalDate}</div>
            <div className="flex gap-2 pt-2">
              <Button onClick={() => update('upgrade')}>Upgrade</Button>
              <Button variant="outline" onClick={() => update('downgrade')}>Downgrade</Button>
              <Button variant="ghost" onClick={cancel}>Cancel</Button>
            </div>
          </div>
        ) : (
          <div className="text-sm text-slate-500">No active subscription</div>
        )}
      </CardContent>
    </Card>
  );
}

