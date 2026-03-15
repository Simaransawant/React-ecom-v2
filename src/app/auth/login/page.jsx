'use client';

import { useState } from 'react';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import { useAuth } from '@/hooks/useAuth';


export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  return (
    <Container className="max-w-md">
      <h1 className="mb-4 text-2xl font-semibold">Login</h1>
      <input className="mb-3 w-full" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <Button onClick={() => login({ email })}>Login</Button>
    </Container>
  );
}
