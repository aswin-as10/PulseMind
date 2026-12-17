import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Activity, Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle, ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const [form,    setForm]    = useState({ email: '', password: '' })
  const [showPw,  setShowPw]  = useState(false)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const { login }             = useAuth()
  const navigate              = useNavigate()

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async e => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      await login(form.email, form.password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid email or password.')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen hero-mesh flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Brand */}
        <Link to="/" className="flex items-center justify-center gap-2.5 mb-8 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-teal-500/25">
            <Activity size={20} className="text-slate-950 stroke-[2.5]" />
          </div>
          <span className="font-display font-bold text-xl text-white tracking-tight">PulseMind</span>
        </Link>

        {/* Glass card */}
        <div className="card p-7 sm:p-9 border-white/10">
          <div className="mb-7">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-teal-300 mb-2">
              <ShieldCheck size={13} /> Clinical Portal
            </span>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">Welcome back</h1>
            <p className="text-slate-400 text-sm mt-1">Sign in to view your cardiac risk history and reports.</p>
          </div>

          <form onSubmit={submit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email address</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                <input
                  name="email" type="email" required autoComplete="email"
                  value={form.email} onChange={handle}
                  placeholder="you@example.com"
                  className="field pl-10"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                <input
                  name="password" type={showPw ? 'text' : 'password'} required autoComplete="current-password"
                  value={form.password} onChange={handle}
                  placeholder="••••••••"
                  className="field pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-teal-300 transition-colors"
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2.5 p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-300 text-sm">
                <AlertCircle size={15} className="flex-shrink-0" /> {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn btn-primary w-full btn-lg">
              {loading
                ? <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-slate-900/30 border-t-slate-950 rounded-full animate-spin" /> Signing in…</span>
                : <>Sign In <ArrowRight size={17} /></>
              }
            </button>
          </form>

          <p className="text-center text-sm text-slate-400 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-teal-300 font-semibold hover:text-teal-200 transition-colors">
              Create one free
            </Link>
          </p>

          <div className="mt-6 pt-5 border-t border-white/10 text-center">
            <Link to="/assess" className="text-xs font-medium text-slate-400 hover:text-teal-300 transition-colors">
              Prefer a quick check? Run assessment without an account →
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
