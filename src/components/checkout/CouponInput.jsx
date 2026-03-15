'use client';

import { useState } from 'react';
import Button from '@/components/common/Button';

export default function CouponInput({ onApply, message }) {
  const [code, setCode] = useState('');
  return (
    <div className="space-y-3">
      <div className="flex gap-2"><input placeholder="Enter coupon code" value={code} onChange={(e) => setCode(e.target.value)} /><Button onClick={() => onApply(code)}>Apply</Button></div>
      {message ? <p className="text-sm text-[var(--color-text-secondary)]">{message}</p> : null}
    </div>
  );
}
