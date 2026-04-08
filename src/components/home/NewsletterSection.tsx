'use client';

import { useState, FormEvent } from 'react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setStatus('success');
        setMessage('Thank you for subscribing.');
        setEmail('');
      } else {
        const data = await res.json();
        setStatus('error');
        setMessage(data.error || 'Something went wrong.');
      }
    } catch {
      setStatus('error');
      setMessage('Something went wrong.');
    }
  }

  return (
    <section className="py-20">
      <div className="mx-auto max-w-[800px] px-6">
        <div className="bg-surface-container-low px-8 py-16 sm:px-16 sm:py-20 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl text-on-background mb-4">
            Correspondence
          </h2>
          <p className="font-serif text-base italic text-primary mb-10 max-w-md mx-auto">
            Occasional reflections on craft and curation, delivered directly to your inbox.
          </p>

          {status === 'success' ? (
            <p className="font-serif text-base text-on-background">{message}</p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-4 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                required
                className="w-full font-serif text-base bg-transparent text-on-background placeholder:text-secondary/60 pb-2 focus:outline-none transition-colors duration-300"
                style={{ borderBottom: '1px solid var(--color-outline-variant)' }}
                aria-label="Email address"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full sm:w-auto px-8 py-3 bg-primary text-on-primary font-sans text-xs uppercase tracking-[0.05em] font-semibold transition-opacity duration-300 hover:opacity-80 disabled:opacity-50"
              >
                {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          )}

          {status === 'error' && (
            <p className="font-serif text-sm text-primary mt-4">{message}</p>
          )}
        </div>
      </div>
    </section>
  );
}
