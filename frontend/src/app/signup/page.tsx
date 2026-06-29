"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useStore } from '../../store/useStore';
import { api } from '../../services/api';
import { Mail, Lock, UserPlus, Shield } from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();
  const { login } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'USER' | 'ADMIN'>('USER');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.signup({ email, password, role });
      login(res.token, res.user);
      router.push('/');
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please check requirements.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[80vh] flex items-center justify-center px-4 py-16 bg-background text-foreground">
      
      <div className="absolute top-1/2 left-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,_rgba(255,79,94,0.08),_transparent_60%)] blur-3xl" />

      <div className="w-full max-w-md bg-card border border-border rounded-3xl p-8 shadow-lg space-y-6">
        
        <div className="text-center space-y-2">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white font-extrabold text-lg shadow-sm">
            G1
          </span>
          <h2 className="text-2xl font-extrabold tracking-tight">Create your account</h2>
          <p className="text-sm text-muted-foreground">Start tracking the AI economy today.</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl p-3.5 text-xs font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-muted-foreground uppercase">Email Address</label>
            <div className="relative flex items-center bg-background border border-border rounded-xl focus-within:ring-1 focus-within:ring-primary focus-within:border-primary">
              <Mail className="ml-3.5 h-4 w-4 text-muted-foreground" />
              <input
                type="email"
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-0 py-3 pl-3 pr-4 text-sm focus:outline-none text-foreground"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-muted-foreground uppercase">Password</label>
            <div className="relative flex items-center bg-background border border-border rounded-xl focus-within:ring-1 focus-within:ring-primary focus-within:border-primary">
              <Lock className="ml-3.5 h-4 w-4 text-muted-foreground" />
              <input
                type="password"
                placeholder="Minimum 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-0 py-3 pl-3 pr-4 text-sm focus:outline-none text-foreground"
                required
              />
            </div>
          </div>

          {/* Account Role Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-muted-foreground uppercase">Account Type</label>
            <div className="grid grid-cols-2 gap-2 bg-muted p-1 rounded-xl text-xs font-semibold">
              <button
                type="button"
                onClick={() => setRole('USER')}
                className={`py-2 rounded-lg transition-all ${
                  role === 'USER' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
                }`}
              >
                Standard User
              </button>
              <button
                type="button"
                onClick={() => setRole('ADMIN')}
                className={`py-2 rounded-lg transition-all ${
                  role === 'ADMIN' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
                }`}
              >
                Administrator
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center rounded-xl bg-primary py-3 text-sm font-bold text-white shadow-sm hover:bg-primary/95 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none mt-2"
          >
            {loading ? 'Creating Account...' : 'Get Started'}
          </button>

        </form>

        <p className="text-center text-xs text-muted-foreground">
          Already have an account?{' '}
          <Link href="/login" className="font-bold text-primary hover:underline">
            Sign In
          </Link>
        </p>

      </div>
    </div>
  );
}
