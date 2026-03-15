'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import { orderService } from '@/services/orderService';


export default function CancelOrderPage() {
  const [message, setMessage] = useState('');
  const token = useSearchParams().get('token');
  const cancel = () => {
    const result = orderService.cancelOrder(token);
    setMessage(result.message || 'Order cancelled successfully.');
  };
  return (
    <Container>
      <h1 className="mb-4 text-2xl font-semibold">Cancel Order</h1>
      <p className="mb-4 text-sm">Token: {token || 'N/A'}</p>
      <Button onClick={cancel} disabled={!token}>Cancel order</Button>
      {message ? <p className="mt-3 text-sm">{message}</p> : null}
    </Container>
  );
}
