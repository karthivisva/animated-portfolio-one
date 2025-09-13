import { useState } from 'react';
import { Card } from '../../components/ui/Card';
import Button from '../../components/ui/Button';

export default function DiscountsStub() {
  const [discounts] = useState([]);
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Discounts & Offers</h2>
        <Button disabled variant="outline">Add (coming soon)</Button>
      </div>
      <Card className="p-4 text-sm text-slate-500">No discounts yet. This is a placeholder.</Card>
      {discounts.length === 0 && <div className="text-xs text-slate-500">Connect to /api/admin/discounts later.</div>}
    </div>
  );
}

