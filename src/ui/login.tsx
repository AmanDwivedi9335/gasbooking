'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Boxes, Sun, LockKeyhole, PackageCheck, Truck } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { api } from './api';
import { Brand } from './brand';

const schema = z.object({ identifier: z.string().trim().toLowerCase().pipe(z.email('Enter your email address.')),
  password: z.string().min(1, 'Enter your password.') });

export function Login({ mode = 'app' }: { mode?: 'app' | 'portal' | 'delivery' }) {
  const [error, setError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema), defaultValues: { identifier: '', password: '' },
  });
  return <main className="login-shell">
    <aside className="login-aside">
      <div className="brand"><Brand/></div>
      <div className="login-intro">
        <div className="login-emblem"><Sun size={40} strokeWidth={1.5}/></div>
        <span className="login-eyebrow">A brighter way to work</span>
        <h1>Every delivery.<br/><span>A brighter day.</span></h1>
        <p>Manage cylinder bookings, inventory, deliveries and collections across your agency.</p>
        <div className="login-features"><span><PackageCheck size={17}/> Bookings</span><span><Boxes size={17}/> Inventory</span><span><Truck size={17}/> Deliveries</span></div>
      </div>
      <div className="login-foot"><LockKeyhole size={15}/> Secure agency workspace</div>
    </aside>
    <section className="login-main">
      <div className="login-card">
        <div className="login-icon"><LockKeyhole size={23}/></div>
        <h2>{mode === 'portal' ? 'Customer sign in' : mode === 'delivery' ? 'Delivery agent sign in' : 'Sign in to your workspace'}</h2>
        <p>Enter your account details to continue.</p>
        <form onSubmit={handleSubmit(async values => {
          setError('');
          try {
            const { role } = await api<{ role: string }>('auth/login', { identifier: values.identifier, workspace: mode, password: values.password });
            window.location.assign(role === 'CUSTOMER' ? '/portal/dashboard' : role === 'DRIVER' ? '/delivery/dashboard' : '/app/dashboard');
          } catch (failure) { setError((failure as Error).message); }
        })}>
          <label>Email address<input type="email" autoComplete="username" autoCapitalize="none" spellCheck={false} placeholder="Enter your email address" {...register('identifier')}/><small className="field-error">{errors.identifier?.message}</small></label>
          <label>Password<input type="password" autoComplete="current-password" placeholder="Enter your password" {...register('password')}/><small className="field-error">{errors.password?.message}</small></label>
          {error && <div role="alert" className="error">{error}</div>}
          <button type="submit" className="button primary login-submit" disabled={isSubmitting}>{isSubmitting ? 'Signing in…' : 'Sign in'} <ArrowRight size={17}/></button>
        </form>
        <nav className="login-links">{mode !== 'app' && <Link href="/login">Staff workspace</Link>}{mode !== 'portal' && <Link href="/portal/login">Customer portal</Link>}{mode !== 'delivery' && <Link href="/delivery/login">Delivery portal</Link>}</nav>
      </div>
    </section>
  </main>;
}
