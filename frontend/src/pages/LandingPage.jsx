import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  Brain, Shield, Activity, Zap, FileText,
  ArrowRight, CheckCircle, Sparkles, BarChart3, Lock, HeartPulse
} from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
}

function InView({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeUp}
      custom={delay}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const features = [
  {
    icon: Brain,
    title: 'Exact Linear SHAP',
    desc: 'Every risk score ships with closed-form per-patient feature attributions computed directly from calibrated clinical weights.',
    glow: 'from-teal-400 to-cyan-400',
  },
  {
    icon: Activity,
    title: 'Clinical Biomarker Model',
    desc: 'Evaluates 13 validated cardiac indicators—from resting BP and cholesterol to ST-segment slope and fluoroscopy vessels.',
    glow: 'from-cyan-400 to-sky-400',
  },
  {
    icon: FileText,
    title: 'Exportable PDF Dossiers',
    desc: 'Generate clean, printable assessment summaries complete with risk gauges, SHAP bar breakdowns, and tailored next steps.',
    glow: 'from-emerald-400 to-teal-500',
  },
  {
    icon: Sparkles,
    title: 'Multi-Report AI Scan',
    desc: 'Upload lab PDFs or DOCX files to auto-populate vitals, ECG, stress-test, and perfusion biomarkers in seconds.',
    glow: 'from-violet-400 to-cyan-400',
  },
  {
    icon: BarChart3,
    title: 'Longitudinal Tracking',
    desc: 'Monitor how your cardiovascular risk score shifts across checkups inside a persistent personal telemetry timeline.',
    glow: 'from-teal-300 to-emerald-400',
  },
  {
    icon: Lock,
    title: 'Private by Default',
    desc: 'Stateless JWT sessions, hashed credentials, and zero third-party ad tracking. Run assessments even without signing up.',
    glow: 'from-rose-400 to-amber-400',
  },
]

const steps = [
  { n: '01', title: 'Input or Upload Labs', desc: 'Enter 13 clinical biomarkers manually or drop PDF/DOCX lab reports for AI extraction.' },
  { n: '02', title: 'Calibrated Scoring', desc: 'Standardized clinical features flow through the validated logistic model in milliseconds.' },
  { n: '03', title: 'SHAP Attribution', desc: 'See risk-elevating vs. protective drivers ranked by exact contribution magnitude.' },
  { n: '04', title: 'Track & Export', desc: 'Save assessments to your encrypted timeline and export structured clinical PDFs.' },
]

const previewDrivers = [
  { label: 'Thalassemia Scan', val: 0.82, pos: true },
  { label: 'Major Vessels',    val: 0.70, pos: true },
  { label: 'ST Segment Slope', val: 0.62, pos: true },
  { label: 'Max Heart Rate',   val: -0.53, pos: false },
  { label: 'Exercise Angina',  val: -0.35, pos: false },
]

export default function LandingPage() {
  return (
    <div className="overflow-x-hidden bg-[#070B12] text-slate-100">

      {/* ── ASYMMETRIC SPLIT HERO ── */}
      <section className="relative min-h-screen flex items-center hero-mesh pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        {/* Subtle grid + glow */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute -top-32 left-1/4 w-[460px] h-[460px] bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/5 w-[420px] h-[420px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 items-center">

          {/* Left column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-400/25 text-teal-300 text-xs font-mono uppercase tracking-wider mb-7"
            >
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              Explainable Cardiac Intelligence · v2.1
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display font-bold text-white leading-[1.06] tracking-tight mb-6 text-4xl sm:text-5xl lg:text-6xl"
            >
              Predict Cardiac Risk.
              <br />
              <span className="gradient-text">Decode Every Signal.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.16 }}
              className="text-slate-400 leading-relaxed max-w-xl mb-8 text-base sm:text-lg"
            >
              PulseMind combines calibrated cardiovascular modeling with exact Linear SHAP attributions —
              revealing which biomarkers elevate or protect your heart health in clear clinical language.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-col sm:flex-row gap-3.5 mb-10"
            >
              <Link to="/register" className="btn btn-primary btn-lg">
                Launch Free Assessment <ArrowRight size={18} />
              </Link>
              <Link to="/assess" className="btn btn-outline btn-lg">
                <Activity size={18} /> Try Instant Demo
              </Link>
            </motion.div>

            {/* Telemetry stat strip */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}
              className="grid grid-cols-3 gap-4 max-w-lg pt-6 border-t border-white/10"
            >
              {[
                { val: '94.9%', label: 'AUC-ROC Score' },
                { val: '13', label: 'Clinical Signals' },
                { val: 'SHAP', label: 'Exact Attribution' },
              ].map(m => (
                <div key={m.label}>
                  <p className="font-mono font-semibold text-xl sm:text-2xl text-teal-300">{m.val}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{m.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right column: Live HUD Telemetry Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="card p-6 sm:p-7 relative overflow-hidden border-teal-400/20">
              <div className="absolute -top-20 -right-20 w-48 h-48 bg-teal-500/15 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <HeartPulse size={16} className="text-teal-400" />
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-300">PulseMind Telemetry</span>
                </div>
                <span className="badge badge-low">Sample · Low Risk</span>
              </div>

              {/* Animated ECG Wave */}
              <div className="rounded-xl bg-[#070B12]/90 border border-white/5 p-3 mb-5">
                <svg className="w-full h-14" viewBox="0 0 420 60" fill="none">
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2.4, ease: 'easeOut', repeat: Infinity, repeatDelay: 1.5 }}
                    d="M0,34 L65,34 L80,34 L90,12 L100,52 L110,8 L120,50 L132,34 L205,34 L220,34 L230,14 L240,52 L250,8 L260,50 L272,34 L345,34 L360,34 L370,15 L380,48 L392,34 L420,34"
                    stroke="#2dd4bf"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className="flex items-center justify-between mb-5 pb-5 border-b border-white/10">
                <div>
                  <p className="text-xs text-slate-400">Predicted Probability</p>
                  <p className="font-display font-bold text-3xl text-white mt-0.5">24.2%</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">Confidence</p>
                  <p className="font-mono text-sm text-teal-300 mt-1">Cleveland UCI · LR</p>
                </div>
              </div>

              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3">
                Top Attribution Drivers
              </p>
              <div className="space-y-2.5">
                {previewDrivers.map((d) => (
                  <div key={d.label} className="flex items-center gap-3">
                    <span className="text-xs text-slate-300 w-32 truncate">{d.label}</span>
                    <div className="flex-1 h-2 rounded-full bg-slate-800/80 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${d.pos ? 'bg-gradient-to-r from-rose-500 to-rose-400' : 'bg-gradient-to-r from-teal-500 to-emerald-400'}`}
                        style={{ width: `${Math.abs(d.val) * 100}%` }}
                      />
                    </div>
                    <span className={`font-mono text-xs w-12 text-right ${d.pos ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {d.pos ? `+${d.val.toFixed(2)}` : d.val.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── BENTO CAPABILITIES ── */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 section-muted border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <InView className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-teal-500/10 border border-teal-400/20 text-teal-300 text-xs font-mono uppercase tracking-wider mb-3">
                Platform Capabilities
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white">
                Engineered for Clinical Clarity
              </h2>
            </div>
            <p className="text-slate-400 max-w-md text-sm sm:text-base leading-relaxed">
              No opaque scores. PulseMind translates raw cardiovascular biomarkers into transparent visual attribution.
            </p>
          </InView>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <InView key={f.title} delay={i * 0.05}>
                <div className="card card-hover p-6 h-full relative overflow-hidden">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${f.glow} flex items-center justify-center mb-5 shadow-lg shadow-black/30`}>
                    <f.icon size={20} className="text-slate-950 stroke-[2.2]" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mb-2">{f.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </InView>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4-STAGE PIPELINE ── */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 bg-[#070B12] border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <InView className="text-center mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 text-xs font-mono uppercase tracking-wider mb-3">
              Workflow
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-3">
              From Biomarkers to Actionable Insight
            </h2>
            <p className="text-slate-400 max-w-md mx-auto text-sm">
              Complete a full cardiovascular risk assessment with SHAP breakdown in under two minutes.
            </p>
          </InView>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <InView key={s.n} delay={i * 0.07}>
                <div className="card p-6 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-teal-500/15 text-teal-300 border border-teal-400/25">
                      STEP {s.n}
                    </span>
                    <Zap size={15} className="text-slate-600" />
                  </div>
                  <h3 className="font-display font-bold text-base text-white mb-2">{s.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </InView>
            ))}
          </div>
        </div>
      </section>

      {/* ── XAI EXPLAINABILITY PANEL ── */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 section-dark border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <InView>
            <span className="inline-block px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-400/25 text-rose-300 text-xs font-mono uppercase tracking-wider mb-5">
              Zero Black-Box Guesswork
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-6">
              See What Drives Your Score —{' '}
              <span className="gradient-text">Factor by Factor.</span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              Rather than returning an unexplained percentage, PulseMind decomposes every prediction into exact
              risk-elevating and protective clinical forces.
            </p>
            <div className="space-y-3.5">
              {[
                'Patient-specific SHAP attribution instead of population averages',
                'Top clinical factors sorted by real impact magnitude',
                'Protective markers separated cleanly from elevated risks',
                'Computed in real time from trained logistic coefficients',
              ].map(item => (
                <div key={item} className="flex items-start gap-3 text-slate-300 text-sm">
                  <CheckCircle size={16} className="text-teal-400 flex-shrink-0 mt-0.5" />
                  {item}
                </div>
              ))}
            </div>
          </InView>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="card p-6 sm:p-7"
          >
            <div className="flex items-center justify-between mb-5">
              <p className="font-mono text-xs uppercase tracking-wider text-teal-300">Linear SHAP Decomposition</p>
              <Shield size={15} className="text-slate-500" />
            </div>
            {[
              { label: 'Thalassemia Type', val: 0.82, pos: true },
              { label: 'Major Vessels',    val: 0.70, pos: true },
              { label: 'ST Segment Slope', val: 0.62, pos: true },
              { label: 'ST Depression',    val: 0.47, pos: true },
              { label: 'Max Heart Rate',   val: -0.53, pos: false },
              { label: 'Exercise Angina',  val: -0.35, pos: false },
              { label: 'Age',              val: -0.18, pos: false },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: item.pos ? -12 : 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 + 0.15 }}
                className="flex items-center gap-3 mb-3"
              >
                <span className="text-xs text-slate-300 w-32 text-right flex-shrink-0 truncate">{item.label}</span>
                <div className="flex-1 flex items-center bg-slate-900/80 rounded-md p-0.5">
                  {item.pos ? (
                    <div className="h-5 rounded bg-gradient-to-r from-rose-600 to-rose-400 flex items-center pl-2" style={{ width: `${Math.abs(item.val) * 100}%` }}>
                      <span className="text-[10px] text-white font-mono font-semibold">+{item.val.toFixed(2)}</span>
                    </div>
                  ) : (
                    <div className="h-5 rounded bg-gradient-to-l from-emerald-500 to-teal-400 flex items-center pr-2 ml-auto" style={{ width: `${Math.abs(item.val) * 100}%` }}>
                      <span className="text-[10px] text-slate-950 font-mono font-semibold ml-auto">{item.val.toFixed(2)}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
            <div className="mt-5 pt-4 border-t border-white/10 flex justify-center gap-6 text-xs text-slate-400">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-rose-500 inline-block" /> Elevates Risk</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-teal-400 inline-block" /> Protective</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-4 sm:px-6 bg-[#070B12] border-t border-white/[0.06]">
        <InView className="max-w-4xl mx-auto">
          <div className="card p-10 sm:p-14 text-center relative overflow-hidden border-teal-400/25">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(20,184,166,0.16)_0%,transparent_65%)] pointer-events-none" />
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-teal-500/25 relative z-10">
              <HeartPulse size={28} className="text-slate-950" />
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mb-4 text-white relative z-10">
              Ready to Decode Your Cardiac Profile?
            </h2>
            <p className="text-slate-400 leading-relaxed mb-8 max-w-md mx-auto relative z-10">
              Fast, private, and explainable. Run your first assessment or create a free account to track trends.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center relative z-10">
              <Link to="/register" className="btn btn-primary btn-lg w-full sm:w-auto">
                Create Free Account <ArrowRight size={18} />
              </Link>
              <Link to="/assess" className="btn btn-outline btn-lg w-full sm:w-auto">
                Run Instant Assessment
              </Link>
            </div>
          </div>
        </InView>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#05080E] border-t border-white/[0.06] py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center">
              <Activity size={15} className="text-slate-950 stroke-[2.5]" />
            </div>
            <span className="font-display font-bold text-white">PulseMind</span>
          </Link>
          <p className="text-slate-500 text-xs text-center">
            © {new Date().getFullYear()} PulseMind — Explainable Cardiovascular Intelligence
          </p>
          <div className="flex gap-5 text-sm text-slate-400">
            {[['/', 'Overview'], ['/assess', 'Assessment'], ['/login', 'Sign In']].map(([to, label]) => (
              <Link key={to} to={to} className="hover:text-teal-300 transition-colors">{label}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
