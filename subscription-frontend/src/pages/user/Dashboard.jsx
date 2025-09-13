import { useEffect, useState } from 'react';
import apiClient from '../../utils/api';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';

export default function UserDashboard() {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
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
    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Your Subscription</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-sm text-slate-500">Loading...</div>
          ) : error ? (
            <div className="text-sm text-red-600">{error}</div>
          ) : subscription ? (
            <div className="text-sm">
              <div>Plan: <span className="font-medium">{subscription.planName}</span></div>
              <div>Status: {subscription.status}</div>
              <div>Renews on: {subscription.renewalDate}</div>
            </div>
          ) : (
            <div className="text-sm text-slate-500">No active subscription</div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-slate-500">Personalized recommendations will appear here.</div>
        </CardContent>
      </Card>
    </div>
  );
}

