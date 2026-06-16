'use client'

import { useActionState } from 'react'
import { login } from './actions'
import { Loader2, Lock, Mail } from 'lucide-react'
import GlassCard from '@/components/public/GlassCard'

const initialState = { error: '' }

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(login, initialState)

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-black">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-600/20 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-cyan-600/20 rounded-full blur-[100px] -z-10"></div>
      
      <GlassCard className="w-full max-w-md p-8 sm:p-10" hoverEffect={false}>
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Admin Access</h1>
          <p className="text-white/50 text-sm">Sign in to manage your portfolio</p>
        </div>

        <form action={formAction} className="space-y-6">
          <div className="space-y-2 relative">
            <label htmlFor="email" className="text-xs font-medium text-white/70 ml-1 uppercase tracking-wider">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
              <input
                type="email"
                id="email"
                name="email"
                required
                autoComplete="email"
                disabled={isPending}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 transition-all"
                placeholder="admin@example.com"
              />
            </div>
          </div>

          <div className="space-y-2 relative">
            <label htmlFor="password" className="text-xs font-medium text-white/70 ml-1 uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
              <input
                type="password"
                id="password"
                name="password"
                required
                autoComplete="current-password"
                disabled={isPending}
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div aria-live="polite">
            {state?.error && (
              <p className="text-red-400 text-sm text-center bg-red-400/10 py-2 rounded-lg border border-red-400/20">
                {state.error}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full btn-primary flex items-center justify-center py-3.5 rounded-xl group relative overflow-hidden"
          >
            {isPending ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <span className="relative z-10 font-semibold tracking-wide">Sign In</span>
            )}
          </button>
        </form>
      </GlassCard>
    </div>
  )
}
