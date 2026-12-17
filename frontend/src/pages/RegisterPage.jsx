import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Activity, Eye, EyeOff, ArrowRight, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const STEPS = ['Account', 'Personal', 'Medical']

const slideVariants = {
  enter: d => ({ x: d > 0 ? 28 : -28, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit:  d => ({ x: d > 0 ? -28 : 28, opacity: 0 }),
}

export default function RegisterPage() {
  const [step,    setStep]    = useState(0)
  const [dir,     setDir]     = useState(1)
  const [showPw,  setShowPw]  = useState(false)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const [form,    setForm]    = useState({
    firstName: '', lastName: '', email: '', password: '',
    dateOfBirth: '', gender: '', phone: '', bloodGroup: '', medicalHistory: ''
  })
  const { register } = useAuth()
  const navigate     = useNavigate()

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const next   = () => { setDir(1); setStep(s => s + 1) }
  const back   = () => { setDir(-1); setStep(s => s - 1) }

  const submit = async e => {
    e.preventDefault()
    if (step < 2) { next(); return }
    setLoading(true); setError('')
    try { await register(form); navigate('/dashboard') }
    catch (err) { setError(err.response?.data?.error || 'Registration failed. Please try again.'); setLoading(false) }
  }

  const field = (name, label, type = 'text', placeholder = '', props = {}) => (
    <div>
      <label className="block text-xs font-semibold text-slate-300 mb-1.5">{label}</label>
      <input name={name} type={type} value={form[name]} onChange={handle}
        placeholder={placeholder} className="field" {...props} />
    </div>
  )

  const select = (name, label, options) => (
    <div>
      <label className="block text-xs font-semibold text-slate-300 mb-1.5">{label}</label>
      <select name={name} value={form[name]} onChange={handle} className="field">
        <option value="">Not specified</option>
        {options.map(o => <option key={o.v ?? o} value={o.v ?? o}>{o.l ?? o}</option>)}
      </select>
    </div>
  )

  return (
    <div className="min-h-screen hero-mesh flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <Link to="/" className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-teal-500/25">
            <Activity size={20} className="text-slate-950 stroke-[2.5]" />
          </div>
          <span className="font-display font-bold text-xl text-white tracking-tight">PulseMind</span>
        </Link>

        <div className="card p-7 sm:p-9 border-white/10">
          {/* Step indicators */}
          <div className="flex items-center gap-2 mb-7">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all ${
                  i < step
                    ? 'bg-emerald-500 text-slate-950'
                    : i === step
                      ? 'bg-teal-400 text-slate-950 shadow-md shadow-teal-500/30'
                      : 'bg-slate-800 text-slate-500'
                }`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className={`text-xs font-medium hidden sm:block ${i === step ? 'text-teal-300' : 'text-slate-500'}`}>{s}</span>
                {i < STEPS.length - 1 && <div className={`flex-1 h-px ${i < step ? 'bg-emerald-500/40' : 'bg-white/10'}`} />}
              </div>
            ))}
          </div>

          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white mb-1">
            {step === 0 ? 'Create your account' : step === 1 ? 'Personal details' : 'Medical profile'}
          </h1>
          <p className="text-slate-400 text-sm mb-7">
            {step === 0 ? 'Set up your PulseMind login credentials' : step === 1 ? 'Personalize your clinical dashboard' : 'Optional baseline details for better context'}
          </p>

          <form onSubmit={submit}>
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={step}
                custom={dir}
                variants={slideVariants}
                initial="enter" animate="center" exit="exit"
                transition={{ duration: 0.22, ease: 'easeInOut' }}
                className="space-y-4"
              >
                {step === 0 && (
                  <>
                    <div className="grid grid-cols-2 gap-3.5">
                      {field('firstName', 'First Name', 'text', 'Jane', { required: true })}
                      {field('lastName',  'Last Name',  'text', 'Doe',  { required: true })}
                    </div>
                    {field('email', 'Email', 'email', 'you@example.com', { required: true, autoComplete: 'email' })}
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password</label>
                      <div className="relative">
                        <input name="password" type={showPw ? 'text' : 'password'} required autoComplete="new-password"
                          value={form.password} onChange={handle} placeholder="Min. 8 characters" className="field pr-10" />
                        <button type="button" onClick={() => setShowPw(v => !v)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-teal-300 transition-colors">
                          {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {step === 1 && (
                  <>
                    {field('phone', 'Phone Number', 'tel', '+1 (555) 000-0000')}
                    {field('dateOfBirth', 'Date of Birth', 'date')}
                    {select('gender', 'Gender', [{ v: 'male', l: 'Male' }, { v: 'female', l: 'Female' }, { v: 'other', l: 'Other / Prefer not to say' }])}
                  </>
                )}

                {step === 2 && (
                  <>
                    {select('bloodGroup', 'Blood Group', ['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(g => ({ v: g, l: g })))}
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Medical History <span className="text-slate-500 font-normal">(optional)</span>
                      </label>
                      <textarea name="medicalHistory" value={form.medicalHistory} onChange={handle}
                        placeholder="Any relevant conditions, medications, or family history…"
                        rows={4} className="field resize-none" />
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>

            {error && (
              <div className="flex items-start gap-2.5 p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-300 text-sm mt-5">
                <AlertCircle size={15} className="flex-shrink-0 mt-0.5" /> {error}
              </div>
            )}

            <div className="flex gap-3 mt-6">
              {step > 0 && (
                <button type="button" onClick={back} className="btn btn-outline">
                  <ChevronLeft size={16} /> Back
                </button>
              )}
              <button type="submit" disabled={loading} className="btn btn-primary flex-1 btn-lg">
                {loading
                  ? <span className="w-4 h-4 border-2 border-slate-900/30 border-t-slate-950 rounded-full animate-spin" />
                  : step < 2
                    ? <>Continue <ChevronRight size={16} /></>
                    : <>Create Account <ArrowRight size={16} /></>
                }
              </button>
            </div>
          </form>

          <p className="text-center text-sm text-slate-400 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-teal-300 font-semibold hover:text-teal-200 transition-colors">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
