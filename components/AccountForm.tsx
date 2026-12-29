'use client';

import { useState, useId } from 'react';
import { getSession, signIn, signOut } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Loader2, Lock, Mail, User, Eye, EyeOff } from 'lucide-react';
import { Brand } from './Navbar';

type Mode = 'login' | 'register' | 'admin';

const titles = {
  login: ['Welcome back', 'Sign in to your internship support account.'],
  register: ['Create an account', 'Raise queries, track replies and suggest FAQs.'],
  admin: ['Admin sign in', 'For Vicharanashala coordinators.'],
};

function Field({ label, name, type, placeholder, autoComplete }: {
  label: string; name: string; type: string; placeholder: string; autoComplete: string;
}) {
  const [visible, setVisible] = useState(false);
  const id = useId();
  const Icon = type === 'password' ? Lock : type === 'email' ? Mail : User;
  return (
    <div>
      <label htmlFor={id} className="block mb-1.5">{label}</label>
      <div className="relative">
        <Icon size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <input id={id} name={name} type={visible ? 'text' : type} placeholder={placeholder} required
          autoComplete={autoComplete} minLength={autoComplete === 'new-password' ? 6 : undefined}
          className="w-full pl-11 pr-10 py-3 border rounded-xl text-sm focus:ring-2 focus:ring-blue-100 focus:outline-none" />
        {type === 'password' && (
          <button type="button" className="icon-button absolute top-1/2 -translate-y-1/2 right-1"
            aria-label={visible ? 'Hide ' + label : 'Show ' + label} onClick={() => setVisible(!visible)}>
            {visible ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
    </div>
  );
}

export default function AccountForm({ mode, destination }: { mode: Mode; destination?: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const register = mode === 'register';
  const admin = mode === 'admin';
  const query = destination ? '?callbackUrl=' + encodeURIComponent(destination) : '';

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const email = String(fields.get('email')).trim().toLowerCase();
    const password = String(fields.get('password'));
    setError('');
    setBusy(true);
    try {
      if (register) {
        if (fields.get('confirm') !== password) {
          setError('The passwords do not match.');
          return;
        }
        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: String(fields.get('name')).trim(), email, password }),
        });
        if (!response.ok) {
          const data = await response.json();
          setError(response.status === 400 ? data.message : 'We couldn’t create your account. Try again shortly.');
          return;
        }
        router.replace('/login' + query);
        return;
      }

      const result = await signIn('credentials', { email, password, redirect: false });
      if (!result?.ok || result.error) {
        setError(result?.error === 'CredentialsSignin'
          ? 'Check your email and password and try again.'
          : 'Sign-in is temporarily unavailable. Please try again.');
        return;
      }
      const session = await getSession();
      if (!session?.user) {
        setError('We couldn’t start your session. Check that cookies are allowed and try again.');
        return;
      }
      if (admin && session.user.role !== 'admin') {
        await signOut({ redirect: false });
        setError('You need a coordinator account to access this page.');
        return;
      }
      // Start with a fresh router cache after the session cookie changes.
      window.location.replace(destination || (session.user.role === 'admin' ? '/admin/dashboard' : '/dashboard'));
    } catch {
      setError('Unable to connect. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-shell">
      <Brand />
      <div className="glass-card">
        <h1>{titles[mode][0]}</h1>
        <p className="text-center text-sm text-slate-500 mb-7">{titles[mode][1]}</p>
        <form onSubmit={submit} className="space-y-4">
          {register && <Field name="name" label="Full name" type="text" autoComplete="name" placeholder="Your full name" />}
          <Field name="email" label="Email address" type="email" autoComplete="username" placeholder="name@college.edu" />
          <Field name="password" label="Password" type="password" autoComplete={register ? 'new-password' : 'current-password'}
            placeholder={register ? 'At least 6 characters' : 'Enter your password'} />
          {register && <Field name="confirm" label="Confirm password" type="password" autoComplete="new-password" placeholder="Repeat your password" />}
          {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
          <button disabled={busy} className="w-full text-sm py-3.5 mt-2 flex gap-2 items-center justify-center disabled:opacity-70" type="submit">
            {register ? 'Create account' : 'Sign in'}
            {busy ? <Loader2 size={17} className="animate-spin" /> : <ArrowRight size={17} />}
          </button>
        </form>
        <div className="text-center text-sm mt-6 text-slate-500">
          {register || admin ? (
            <>{admin ? 'Looking for the student portal?' : 'Already have an account?'}{' '}
              <Link className="text-blue-700 font-semibold" href={'/login' + (admin ? '' : query)}>Sign in</Link>
            </>
          ) : (
            <>New to Yaksha? <Link className="text-blue-700 font-semibold" href={'/register' + query}>Create an account</Link></>
          )}
        </div>
      </div>
      <div className="flex justify-center text-sm text-slate-600 mt-6 gap-5 font-medium">
        <Link href="/" className="hover:underline">Back to home</Link>
        {!admin && <Link href="/admin/login" className="hover:underline">Admin sign in</Link>}
      </div>
    </main>
  );
}
