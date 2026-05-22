'use client';

import React, { useState, useTransition } from 'react';
import Link from 'next/link';
import { registerAction } from '@/app/actions/auth';

export default function RegisterPage() {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      try {
        const result = await registerAction(formData);
        if (result && result.error) {
          setError(result.error);
        }
      } catch (err: any) {
        setError(err.message || 'Clearance generation error.');
      }
    });
  };

  return (
    <div className="bg-presidential-900 text-slate-200 min-h-screen flex items-center justify-center font-sans antialiased px-4">
      <div className="max-w-md w-full border border-slate-800 bg-presidential-800 p-8 shadow-2xl relative">
        {/* Decorative Gold Banner */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gold-500"></div>

        <div className="text-center mb-8">
          <span className="text-3xl font-serif font-bold tracking-tight text-white block mb-2">
            king<span className="text-gold-400 font-normal">news</span>
          </span>
          <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-gold-400 uppercase">
            ★ REQUEST NEW SYSTEM CLEARANCE ★
          </span>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-950/40 border border-red-900 text-red-400 font-mono text-xs">
            ⚠️ ERROR: {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1">
            <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
              Full Name / Identity
            </label>
            <input
              type="text"
              name="name"
              required
              disabled={isPending}
              placeholder="Agent Sterling"
              className="w-full bg-presidential-950 border border-slate-700/60 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-gold-500 rounded-sm disabled:opacity-50"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
              Secure Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              disabled={isPending}
              placeholder="operator@kingnews.com"
              className="w-full bg-presidential-950 border border-slate-700/60 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-gold-500 rounded-sm disabled:opacity-50"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
              Generate Access Password
            </label>
            <input
              type="password"
              name="password"
              required
              disabled={isPending}
              placeholder="••••••••••••"
              className="w-full bg-presidential-950 border border-slate-700/60 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-gold-500 rounded-sm disabled:opacity-50"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-gold-500 hover:bg-gold-400 disabled:bg-gold-600 text-presidential-950 py-3 text-xs font-mono font-bold uppercase tracking-wider transition-colors rounded-sm shadow-md"
          >
            {isPending ? 'Requesting Clearance...' : 'Generate Node Access'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-800 text-center text-xs font-mono text-slate-400">
          <span>Already cleared? </span>
          <Link href="/login" className="text-gold-400 hover:underline">
            Access Terminal
          </Link>
        </div>
      </div>
    </div>
  );
}
