'use client';

import Button from '@/components/common/Button';
import { formatPrice } from '@/utils/formatPrice';

export default function CartItem({ item, onRemove, onUpdate }) {
  return (
    <div className="flex items-center justify-between rounded-lg border p-4">
      <div>
        <h3 className="font-medium">{item.name}</h3>
        <p className="text-sm text-[var(--color-text-secondary)]">{formatPrice(item.price)}</p>
      </div>
      <div className="flex items-center gap-3">
        <input type="number" min="1" value={item.quantity} onChange={(e) => onUpdate(item.id, Number(e.target.value))} className="w-20" />
        <Button variant="outline" onClick={() => onRemove(item.id)}>Remove</Button>
      </div>
    </div>
  );
}
