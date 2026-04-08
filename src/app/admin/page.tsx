'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        router.push('/admin/dashboard');
      } else {
        setError('Invalid password.');
      }
    } catch {
      setError('Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-[400px] px-6">
        <h1 className="font-serif text-2xl text-on-background mb-12 text-center">
          Administration
        </h1>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label
              htmlFor="password"
              className="block font-sans text-xs uppercase tracking-[0.05em] font-semibold text-secondary mb-3"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full font-serif text-base bg-transparent text-on-background pb-2 focus:outline-none transition-colors duration-300"
              style={{ borderBottom: '1px solid var(--color-outline-variant)' }}
              required
              autoFocus
            />
          </div>

          {error && (
            <p className="font-serif text-sm text-primary">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-primary text-on-primary font-sans text-xs uppercase tracking-[0.05em] font-semibold transition-opacity duration-300 hover:opacity-80 disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Enter'}
          </button>
        </form>
      </div>
    </section>
  );
}
