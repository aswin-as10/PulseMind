import { useEffect, useState, useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import {
  Download, ArrowLeft, AlertTriangle, CheckCircle,
  Brain, TrendingUp, Loader, LayoutDashboard,
  Stethoscope, Apple, Dumbbell, Pill, Moon, ClipboardList, ShieldCheck
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell
} from 'recharts'
import { useAuth } from '../context/AuthContext'

function RiskGauge({ probability }) {
  const pct = Math.round(probability * 100)
  const color = probability > 0.7 ? '#f43f5e' : probability > 0.4 ? '#f59e0b' : '#2dd4bf'
  const label = probability > 0.7 ? 'HIGH RISK' : probability > 0.4 ? 'MODERATE RISK' : 'LOW RISK'
  const r = 48
  const circ = 2 * Math.PI * r

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-36 h-36">
        <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
          <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(148,163,184,0.16)" strokeWidth="9" />
          <motion.circle
            cx="60" cy="60" r={r}
            fill="none" stroke={color} strokeWidth="9" strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={{ strokeDashoffset: circ * (1 - probability) }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="font-display font-bold text-3xl leading-none" style={{ color }}
          >
            {pct}%
          </motion.span>
          <span className="text-[10px] font-mono font-bold text-slate-400 mt-1.5 tracking-wider">{label}</span>
        </div>
      </div>
    </div>
  )
}

export default function ResultsPage() {
  const [result, setResult] = useState(null)
  const [pdfLoading, setPdfLoading] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()
  const reportRef = useRef(null)

  useEffect(() => {
    const raw = sessionStorage.getItem('xai_result')
    if (!raw) { navigate('/assess'); return }
    try { setResult(JSON.parse(raw)) } catch { navigate('/assess') }
  }, [])

  const downloadPdf = async () => {
    if (!reportRef.current || pdfLoading) return
    setPdfLoading(true)
    try {
      const hiddenEls = reportRef.current.querySelectorAll('.no-print')
      hiddenEls.forEach(el => { el.dataset.prevDisplay = el.style.display; el.style.display = 'none' })

      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
      const pageW = pdf.internal.pageSize.getWidth()
      const pageH = pdf.internal.pageSize.getHeight()
      const opts = { scale: 2, useCORS: true, logging: false, backgroundColor: '#070b12' }
      let currentY = 0
      let isFirstSection = true

      const sections = reportRef.current.querySelectorAll('[data-pdf-section]')
      for (const el of sections) {
        const forceBreak = el.dataset.pdfBreak === 'true'
        const canvas = await html2canvas(el, opts)
        const imgData = canvas.toDataURL('image/png')
        const sectionH = (canvas.height * pageW) / canvas.width

        if (forceBreak || (!isFirstSection && currentY > 0 && currentY + sectionH > pageH)) {
          pdf.addPage()
          currentY = 0
        }
        isFirstSection = false
        pdf.addImage(imgData, 'PNG', 0, currentY, pageW, sectionH)
        currentY += sectionH
      }

      hiddenEls.forEach(el => { el.style.display = el.dataset.prevDisplay || ''; delete el.dataset.prevDisplay })
      pdf.save(`pulsemind-report-${Date.now()}.pdf`)
    } catch (e) {
      alert('PDF generation failed. Please try again.')
      console.error(e)
    } finally {
      setPdfLoading(false)
    }
  }

  if (!result) return (
    <div className="min-h-screen bg-[#070B12] flex items-center justify-center">
      <div className="spinner" />
    </div>
  )

  const { probability, shap_values, explanation, shap_chart } = result
  const prob = probability ?? 0
  const riskLevel = prob > 0.7 ? 'high' : prob > 0.4 ? 'moderate' : 'low'

  const shapArr = Array.isArray(shap_values)
    ? shap_values
    : shap_values
      ? Object.entries(shap_values).map(([label, impact]) => ({ label, impact: Number(impact) }))
      : []

  const shapChartData = [...shapArr]
    .sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact))
    .slice(0, 10)
    .map(s => ({
      name: s.label,
      impact: parseFloat(Number(s.impact).toFixed(3)),
      isPositive: s.impact > 0,
    }))

  const riskCardStyle = riskLevel === 'high'
    ? 'border-rose-500/35 bg-gradient-to-br from-rose-500/15 via-[#0E1525] to-[#0B111E]'
    : riskLevel === 'moderate'
      ? 'border-amber-500/35 bg-gradient-to-br from-amber-500/15 via-[#0E1525] to-[#0B111E]'
      : 'border-teal-400/35 bg-gradient-to-br from-teal-500/15 via-[#0E1525] to-[#0B111E]'

  return (
    <div className="min-h-screen hero-mesh pt-20 pb-14 px-4">
      <div className="max-w-5xl mx-auto" ref={reportRef}>

        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 my-4 no-print">
          <Link to="/assess" className="flex items-center gap-2 text-teal-300 hover:text-teal-200 text-sm font-semibold transition-colors">
            <ArrowLeft size={16} /> New Assessment
          </Link>
          <div className="flex items-center gap-2 flex-wrap">
            {user && (
              <Link to="/dashboard" className="btn btn-outline btn-sm">
                <LayoutDashboard size={14} /> Dashboard
              </Link>
            )}
            <button onClick={downloadPdf} disabled={pdfLoading} className="btn btn-primary btn-sm">
              {pdfLoading ? <><Loader size={14} className="animate-spin" /> Generating…</> : <><Download size={14} /> Download PDF</>}
            </button>
          </div>
        </div>

        {/* Title */}
        <div data-pdf-section className="text-center mb-6 pt-2">
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">Your Assessment Results</h1>
          <p className="text-slate-400 text-sm mt-1">PulseMind cardiovascular risk analysis with Linear SHAP explainability</p>
        </div>

        {/* Risk summary card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
          data-pdf-section
          className={`card ${riskCardStyle} p-6 sm:p-8 mb-6`}
        >
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
            <RiskGauge probability={prob} />
            <div className="flex-1 text-center sm:text-left">
              <span className={`badge mb-3 badge-${riskLevel}`}>
                {riskLevel === 'high' ? '⚠ ' : riskLevel === 'moderate' ? '● ' : '✓ '}
                {riskLevel} risk
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mb-3">
                {Math.round(prob * 100)}% Cardiovascular Risk
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                {explanation?.overall_assessment || 'Analysis complete. Review the factor breakdown below for full clinical insights.'}
              </p>
            </div>
          </div>
        </motion.div>

        {/* SHAP charts grid */}
        <div data-pdf-section className={`grid gap-5 mb-6 ${shap_chart && shapChartData.length > 0 ? 'md:grid-cols-2' : ''}`}>

          {shap_chart && (
            <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
              className="card p-5">
              <div className="flex items-center gap-2 mb-1">
                <Brain size={15} className="text-teal-400" />
                <h3 className="font-display font-bold text-sm text-white">SHAP Feature Analysis</h3>
              </div>
              <p className="text-xs text-slate-400 mb-3">Linear SHAP attribution from calibrated model weights</p>
              <img src={`data:image/png;base64,${shap_chart}`} alt="SHAP Feature Impact" className="w-full rounded-xl border border-white/10 object-contain" />
            </motion.div>
          )}

          {shapChartData.length > 0 && (
            <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }}
              className="card p-5">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp size={15} className="text-cyan-400" />
                <h3 className="font-display font-bold text-sm text-white">Impact Breakdown</h3>
              </div>
              <p className="text-xs text-slate-400 mb-3">Top 10 features ranked by contribution magnitude</p>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={shapChartData} layout="vertical" margin={{ left: 0, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8', fontFamily: 'IBM Plex Mono' }} tickFormatter={v => v.toFixed(2)} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: '#cbd5e1', fontFamily: 'Plus Jakarta Sans' }} width={114} />
                  <Tooltip
                    formatter={v => [v.toFixed(4), 'SHAP value']}
                    contentStyle={{
                      backgroundColor: '#0D1422',
                      borderRadius: 10,
                      border: '1px solid rgba(45,212,191,0.3)',
                      color: '#f8fafc',
                      fontSize: 11,
                      fontFamily: 'IBM Plex Mono',
                    }}
                  />
                  <Bar dataKey="impact" radius={[0, 4, 4, 0]}>
                    {shapChartData.map((e, i) => <Cell key={i} fill={e.isPositive ? '#f43f5e' : '#14b8a6'} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-5 mt-2 text-xs text-slate-400">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-rose-500 inline-block" /> Increases Risk</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-teal-500 inline-block" /> Decreases Risk</span>
              </div>
            </motion.div>
          )}

          {!shap_chart && shapChartData.length === 0 && (
            <div className="card p-8 text-center col-span-full">
              <Brain size={32} className="text-teal-400/50 mx-auto mb-3" />
              <p className="font-semibold text-white text-sm">XAI Analysis Unavailable</p>
              <p className="text-slate-400 text-xs mt-1">Connect to the backend to receive real SHAP explainability data.</p>
            </div>
          )}
        </div>

        {/* Risk & Protective factor cards */}
        <div data-pdf-section className="grid sm:grid-cols-2 gap-5 mb-6">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="card p-5 border-rose-500/20">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle size={15} className="text-rose-400 flex-shrink-0" />
              <h3 className="font-display font-bold text-sm text-rose-300">Risk-Elevating Factors</h3>
            </div>
            {explanation?.risk_factors?.length > 0 ? (
              <div className="space-y-3">
                {explanation.risk_factors.map((f, i) => (
                  <motion.div key={f.feature || i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.05 }}
                    className="p-3.5 bg-rose-500/[0.07] rounded-xl border border-rose-500/20">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-xs text-rose-200">▲ {f.label}</span>
                      <span className="font-mono text-xs text-rose-400 font-bold">+{Math.abs(f.impact * 100).toFixed(1)}%</span>
                    </div>
                    <p className="text-xs text-slate-300">Value: <strong className="text-white">{f.value}</strong></p>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{f.explanation}</p>
                  </motion.div>
                ))}
              </div>
            ) : <p className="text-sm text-slate-500">No significant risk-elevating factors identified.</p>}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="card p-5 border-emerald-500/20">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle size={15} className="text-emerald-400 flex-shrink-0" />
              <h3 className="font-display font-bold text-sm text-emerald-300">Protective Factors</h3>
            </div>
            {explanation?.protective_factors?.length > 0 ? (
              <div className="space-y-3">
                {explanation.protective_factors.map((f, i) => (
                  <motion.div key={f.feature || i} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.05 }}
                    className="p-3.5 bg-emerald-500/[0.07] rounded-xl border border-emerald-500/20">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-xs text-emerald-200">▼ {f.label}</span>
                      <span className="font-mono text-xs text-emerald-400 font-bold">-{Math.abs(f.impact * 100).toFixed(1)}%</span>
                    </div>
                    <p className="text-xs text-slate-300">Value: <strong className="text-white">{f.value}</strong></p>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{f.explanation}</p>
                  </motion.div>
                ))}
              </div>
            ) : <p className="text-sm text-slate-500">No significant protective factors identified.</p>}
          </motion.div>
        </div>

        {/* Healthcare Suggestions */}
        <motion.div data-pdf-section data-pdf-break="true" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} className="mb-6">
          <div className="card overflow-hidden">
            <div className="px-6 py-4 bg-gradient-to-r from-teal-500/20 via-cyan-500/10 to-transparent border-b border-white/10">
              <div className="flex items-center gap-2">
                <Stethoscope size={18} className="text-teal-300" />
                <h3 className="font-display font-bold text-white">Clinical Recommendations</h3>
              </div>
              <p className="text-slate-400 text-xs mt-1">Personalized guidance tailored to your cardiovascular risk profile</p>
            </div>
            <div className="p-5 grid sm:grid-cols-2 gap-4">
              {(riskLevel === 'high' ? [
                { icon: Stethoscope, title: 'Urgent Medical Follow-up', color: 'text-rose-300', bg: 'bg-rose-500/[0.07]', border: 'border-rose-500/20', text: 'Schedule an appointment with a cardiologist within 1–2 weeks. Request a comprehensive cardiac evaluation including coronary angiography, echocardiogram, and stress testing. Discuss referral for a coronary CT angiography (CCTA) to assess arterial blockages.' },
                { icon: Apple, title: 'Heart-Healthy Diet', color: 'text-amber-300', bg: 'bg-amber-500/[0.07]', border: 'border-amber-500/20', text: 'Follow a strict DASH or Mediterranean diet. Limit sodium to under 1,500 mg/day. Eliminate trans fats and reduce saturated fats to less than 6% of daily calories. Increase omega-3 intake through fatty fish (salmon, mackerel) 2–3 times per week. Add fiber-rich foods like oats, legumes, and vegetables.' },
                { icon: Dumbbell, title: 'Supervised Physical Activity', color: 'text-cyan-300', bg: 'bg-cyan-500/[0.07]', border: 'border-cyan-500/20', text: 'Enroll in a supervised cardiac rehabilitation program. Begin with 10–15 minutes of light walking daily, gradually progressing to 150 minutes/week of moderate aerobic activity. Avoid high-intensity or strenuous exercise until cleared by your cardiologist. Monitor heart rate during all physical activity.' },
                { icon: Pill, title: 'Medication Review', color: 'text-violet-300', bg: 'bg-violet-500/[0.07]', border: 'border-violet-500/20', text: 'Discuss with your physician about antiplatelet therapy (aspirin), high-intensity statin therapy to target LDL below 70 mg/dL, ACE inhibitors or ARBs for blood pressure control (target < 130/80 mmHg), and beta-blockers if indicated. Never self-medicate — all prescriptions must be supervised by your doctor.' },
                { icon: Moon, title: 'Lifestyle & Stress Management', color: 'text-sky-300', bg: 'bg-sky-500/[0.07]', border: 'border-sky-500/20', text: 'Quit smoking immediately — seek nicotine replacement therapy or counseling if needed. Limit alcohol to 1 drink/day (women) or 2 drinks/day (men). Prioritize 7–9 hours of quality sleep nightly. Practice daily stress reduction techniques such as deep breathing, meditation, or yoga.' },
                { icon: ClipboardList, title: 'Monitoring & Tracking', color: 'text-teal-300', bg: 'bg-teal-500/[0.07]', border: 'border-teal-500/20', text: 'Monitor blood pressure at home twice daily (morning and evening) with a validated digital monitor. Track fasting blood glucose weekly if diabetic or pre-diabetic. Schedule lipid panel testing every 3 months. Maintain a symptom diary noting any chest pain, shortness of breath, or dizziness.' },
              ] : riskLevel === 'moderate' ? [
                { icon: Stethoscope, title: 'Medical Follow-up', color: 'text-amber-300', bg: 'bg-amber-500/[0.07]', border: 'border-amber-500/20', text: 'Schedule an outpatient cardiology consultation within 4–6 weeks for risk stratification. Request a stress ECG or echocardiogram to evaluate cardiac function. Discuss your complete cardiovascular risk profile with your primary care physician.' },
                { icon: Apple, title: 'Dietary Improvements', color: 'text-orange-300', bg: 'bg-orange-500/[0.07]', border: 'border-orange-500/20', text: 'Adopt a Mediterranean-style diet rich in fruits, vegetables, whole grains, nuts, and olive oil. Reduce sodium intake to under 2,300 mg/day. Limit processed foods, sugary beverages, and red meat. Increase fiber intake to 25–30 g/day.' },
                { icon: Dumbbell, title: 'Regular Exercise', color: 'text-cyan-300', bg: 'bg-cyan-500/[0.07]', border: 'border-cyan-500/20', text: 'Aim for at least 150 minutes per week of moderate-intensity aerobic exercise such as brisk walking, cycling, or swimming. Include 2 sessions of resistance training per week and build up gradually.' },
                { icon: Pill, title: 'Medication Awareness', color: 'text-violet-300', bg: 'bg-violet-500/[0.07]', border: 'border-violet-500/20', text: 'Discuss with your physician whether statin therapy is appropriate for your lipid levels. If blood pressure is consistently above 130/80 mmHg, medication may be warranted. Do not start or stop any medications without medical supervision.' },
                { icon: Moon, title: 'Lifestyle Modifications', color: 'text-sky-300', bg: 'bg-sky-500/[0.07]', border: 'border-sky-500/20', text: 'If you smoke, commit to a cessation plan. Manage stress through regular relaxation practices like mindfulness meditation or deep breathing. Ensure consistent sleep of 7–8 hours per night and maintain a healthy body weight.' },
                { icon: ClipboardList, title: 'Health Monitoring', color: 'text-teal-300', bg: 'bg-teal-500/[0.07]', border: 'border-teal-500/20', text: 'Check blood pressure at home at least twice per week and log readings. Schedule a fasting lipid panel and glucose test every 6 months. Repeat cardiovascular risk assessment in 3–6 months to track progress.' },
              ] : [
                { icon: Stethoscope, title: 'Routine Health Checkups', color: 'text-emerald-300', bg: 'bg-emerald-500/[0.07]', border: 'border-emerald-500/20', text: 'Maintain annual cardiovascular health checkups with your primary care physician. A routine lipid panel and fasting blood glucose test once a year is sufficient. Focus on prevention and maintaining your healthy baseline.' },
                { icon: Apple, title: 'Maintain Heart-Healthy Diet', color: 'text-amber-300', bg: 'bg-amber-500/[0.07]', border: 'border-amber-500/20', text: 'Continue eating a balanced diet rich in fruits, vegetables, whole grains, lean proteins, and healthy fats. Limit processed foods, excess sugar, and sodium, and stay well-hydrated.' },
                { icon: Dumbbell, title: 'Stay Physically Active', color: 'text-cyan-300', bg: 'bg-cyan-500/[0.07]', border: 'border-cyan-500/20', text: 'Continue or begin a regular exercise routine — 150 minutes of moderate activity or 75 minutes of vigorous activity per week, paired with strength training 2–3 sessions weekly.' },
                { icon: Pill, title: 'Preventive Awareness', color: 'text-violet-300', bg: 'bg-violet-500/[0.07]', border: 'border-violet-500/20', text: 'No specific cardiovascular medications are typically needed at low risk. Continue taking any prescribed medications as directed and share any family history of heart disease with your physician.' },
                { icon: Moon, title: 'Healthy Lifestyle Habits', color: 'text-sky-300', bg: 'bg-sky-500/[0.07]', border: 'border-sky-500/20', text: 'Avoid smoking and second-hand smoke exposure. Prioritize 7–9 hours of quality sleep nightly and manage daily stress through hobbies, social connection, and relaxation.' },
                { icon: ClipboardList, title: 'Long-term Wellness', color: 'text-teal-300', bg: 'bg-teal-500/[0.07]', border: 'border-teal-500/20', text: 'Track blood pressure, cholesterol, and glucose annually to identify gradual changes early and protect your low-risk baseline over time.' },
              ]).map((item, i) => (
                <div key={i} className={`p-4 ${item.bg} rounded-xl border ${item.border}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <item.icon size={16} className={item.color} />
                    <h4 className={`font-display font-bold text-sm ${item.color}`}>{item.title}</h4>
                  </div>
                  <p className="text-xs text-slate-300/90 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* AI Disclaimer */}
        <div data-pdf-section className="p-4 card border-white/10 mb-5">
          <div className="flex items-start gap-3">
            <ShieldCheck size={18} className="text-teal-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-xs text-slate-200 mb-1">AI-Generated Report — Medical Disclaimer</p>
              <p className="text-xs text-slate-400 leading-relaxed">
                This cardiovascular risk assessment report has been generated by PulseMind using a logistic regression model trained
                on the Cleveland Heart Disease dataset (UCI). The predictions, SHAP-based explanations, and healthcare recommendations
                are for <strong className="text-slate-200">informational and educational purposes only</strong> and do{' '}
                <strong className="text-slate-200">not</strong> constitute a medical diagnosis or clinical advice. Always consult a
                qualified healthcare professional before making medical decisions.
              </p>
            </div>
          </div>
        </div>

        {/* Save CTA */}
        {!user && (
          <div className="no-print p-5 card border-teal-400/25 bg-gradient-to-r from-teal-500/15 to-cyan-500/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="font-display font-bold text-white">Save this report to your PulseMind account</p>
              <p className="text-slate-300 text-sm mt-0.5">Track longitudinal trends, compare history, and download anytime</p>
            </div>
            <Link to="/register" className="btn btn-primary flex-shrink-0">
              Create Free Account
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
