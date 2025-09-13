import { useEffect, useState } from 'react';
import apiClient from '../../utils/api';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';

export default function AdminOverview() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const { data } = await apiClient.get('/api/admin/analytics');
        setStats(data);
      } catch (err) {
        setError(err?.response?.data?.message || 'Failed to load');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <Card>
        <CardHeader><CardTitle>Users</CardTitle></CardHeader>
        <CardContent>{loading ? '...' : error ? '—' : stats?.usersCount}</CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Active Subs</CardTitle></CardHeader>
        <CardContent>{loading ? '...' : error ? '—' : stats?.activeSubscriptions}</CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>MRR</CardTitle></CardHeader>
        <CardContent>{loading ? '...' : error ? '—' : `$${stats?.mrr}`}</CardContent>
      </Card>
    </div>
  );
}

