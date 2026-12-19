import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { interviewApi } from '../../api/interview.js'
import Button from '../ui/Button.jsx'
import Badge from '../ui/Badge.jsx'
import Loader from '../ui/Loader.jsx'
import toast from 'react-hot-toast'

export default function MLMetricsModal({ isOpen, onClose }) {
  const [metrics, setMetrics] = useState(null)
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('metrics') // 'metrics' | 'confusion' | 'formula'

  useEffect(() => {
    if (isOpen && !metrics) {
      loadMetrics()
    }
  }, [isOpen])

  const loadMetrics = async () => {
    setLoading(true)
    try {
      const { data } = await interviewApi.getMlMetrics()
      setMetrics(data)
    } catch (err) {
      // Honest offline fallback — do not fabricate metrics
      setMetrics(null)
      toast.error('Unable to load live ML metrics from server')
    } finally {
      setLoading(false)
    }
  }

  const copyDefenseScript = () => {
    const acc = metrics?.classification?.accuracy != null
      ? `${(metrics.classification.accuracy * 100).toFixed(1)}%`
      : 'N/A'
    const mae = metrics?.regression?.mae != null ? metrics.regression.mae.toFixed(2) : 'N/A'
    const rho = metrics?.regression?.spearman_rank_correlation != null
      ? metrics.regression.spearman_rank_correlation.toFixed(2)
      : 'N/A'
    const strategy = metrics?.evaluation_strategy || 'GroupShuffleSplit'
    const script = `Reviewer Defense:
Our evaluation engine combines a local Scikit-Learn pipeline (TF-IDF + Ridge Regression + Logistic Classifier) with Gemini 2.5 Flash.
Evaluated with ${strategy}: Accuracy ${acc}, MAE ${mae}, Spearman ρ = ${rho}.`
    navigator.clipboard.writeText(script)
    toast.success('Defense talking points copied to clipboard!')
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="glass-card bg-[#0F172A] border border-blue-500/30 max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 space-y-6 shadow-2xl relative"
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b border-white/10 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">🧠</span>
                <h2 className="text-xl font-bold text-white">ML Model Transparency & Explainability</h2>
                <Badge variant="blue">
                  {metrics?.regression?.spearman_rank_correlation != null
                    ? `ρ = ${metrics.regression.spearman_rank_correlation.toFixed(2)}`
                    : metrics?.classification?.accuracy != null
                      ? `${(metrics.classification.accuracy * 100).toFixed(1)}% Accuracy`
                      : 'Live Metrics'}
                </Badge>
              </div>
              <p className="text-slate-400 text-xs md:text-sm">
                Custom Scikit-Learn Pipeline · TF-IDF + Ridge Regressor + Multi-Class Logistic Classifier
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white text-2xl font-bold p-1 rounded-lg transition"
            >
              ×
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-2 border-b border-white/5 pb-2">
            <button
              onClick={() => setActiveTab('metrics')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'metrics'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/5 text-slate-400 hover:text-white'
              }`}
            >
              Performance Metrics
            </button>
            <button
              onClick={() => setActiveTab('confusion')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'confusion'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/5 text-slate-400 hover:text-white'
              }`}
            >
              Confusion Matrix (4 Tiers)
            </button>
            <button
              onClick={() => setActiveTab('formula')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'formula'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/5 text-slate-400 hover:text-white'
              }`}
            >
              Hybrid Math & Architecture
            </button>
          </div>

          {loading ? (
            <div className="py-12 flex justify-center">
              <Loader size="lg" text="Loading ML telemetry..." />
            </div>
          ) : metrics ? (
            <div className="space-y-6">
              {activeTab === 'metrics' && (
                <>
                  {/* Primary 4 Metric Badges */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                      <p className="text-emerald-400 text-2xl font-bold font-mono">
                        {metrics.classification?.accuracy != null
                          ? `${(metrics.classification.accuracy * 100).toFixed(1)}%`
                          : 'N/A'}
                      </p>
                      <p className="text-slate-400 text-xs uppercase tracking-wider mt-1">Classification Accuracy</p>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                      <p className="text-blue-400 text-2xl font-bold font-mono">
                        {metrics.classification?.f1_macro != null
                          ? `${(metrics.classification.f1_macro * 100).toFixed(1)}%`
                          : 'N/A'}
                      </p>
                      <p className="text-slate-400 text-xs uppercase tracking-wider mt-1">Macro F1-Score</p>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                      <p className="text-cyan-400 text-2xl font-bold font-mono">
                        {metrics.regression?.mae != null ? metrics.regression.mae.toFixed(3) : 'N/A'}
                      </p>
                      <p className="text-slate-400 text-xs uppercase tracking-wider mt-1">Mean Abs. Error (MAE)</p>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                      <p className="text-purple-400 text-2xl font-bold font-mono">
                        {metrics.regression?.spearman_rank_correlation != null
                          ? metrics.regression.spearman_rank_correlation.toFixed(3)
                          : metrics.regression?.r2_score != null
                            ? metrics.regression.r2_score.toFixed(3)
                            : 'N/A'}
                      </p>
                      <p className="text-slate-400 text-xs uppercase tracking-wider mt-1">
                        {metrics.regression?.spearman_rank_correlation != null ? 'Spearman Rank (ρ)' : 'R² Variance Fit'}
                      </p>
                    </div>
                  </div>

                  {/* Dataset summary */}
                  <div className="bg-white/5 rounded-xl p-4 space-y-2 border border-white/5 text-xs text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Evaluation Strategy:</span>
                      <span className="font-semibold text-white">{metrics.evaluation_strategy || 'GroupShuffleSplit'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Total Curated Dataset Samples:</span>
                      <span className="font-semibold text-white">{metrics.total_samples ?? 'N/A'} labeled Q&A responses</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Train / Test Split:</span>
                      <span className="font-semibold text-white">
                        {metrics.train_samples ?? '—'} Train / {metrics.test_samples ?? '—'} Test
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">R² Variance Fit:</span>
                      <span className="font-semibold text-white">
                        {metrics.regression?.r2_score != null ? metrics.regression.r2_score.toFixed(3) : 'N/A'}
                      </span>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'confusion' && (() => {
                const classLabels = (metrics.classification?.classes || ['weak', 'average', 'good', 'excellent'])
                  .map(c => c.charAt(0).toUpperCase() + c.slice(1))
                const matrix = metrics.classification?.confusion_matrix || []
                const totalTest = matrix.flat().reduce((sum, v) => sum + v, 0)
                const totalCorrect = matrix.reduce((sum, row, idx) => sum + (row[idx] || 0), 0)
                const pctCorrect = totalTest > 0 ? ((totalCorrect / totalTest) * 100).toFixed(1) : '0.0'

                return (
                  <div className="space-y-4">
                    <p className="text-xs text-slate-400">
                      Test set confusion matrix on {totalTest || metrics.test_samples || 0} unseen candidate answers across {classLabels.length} graded tiers:
                    </p>

                    {matrix.length > 0 ? (
                      <>
                        <div className="overflow-x-auto">
                          <table className="w-full text-xs text-center border-collapse">
                            <thead>
                              <tr>
                                <th className="p-2 text-left text-slate-400">Actual \ Predicted</th>
                                {classLabels.map((lbl) => (
                                  <th key={lbl} className="p-2 text-slate-200 font-semibold">{lbl}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {matrix.map((row, rIdx) => (
                                <tr key={rIdx} className="border-t border-white/10">
                                  <td className="p-2 text-left font-medium text-slate-300">{classLabels[rIdx]}</td>
                                  {row.map((val, cIdx) => {
                                    const isDiagonal = rIdx === cIdx
                                    return (
                                      <td
                                        key={cIdx}
                                        className={`p-3 font-mono font-bold ${
                                          isDiagonal
                                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                            : val > 0
                                            ? 'bg-amber-500/10 text-amber-300'
                                            : 'text-slate-600'
                                        }`}
                                      >
                                        {val}
                                      </td>
                                    )
                                  })}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        <p className="text-[11px] text-slate-400 italic">
                          *Diagonal cells indicate correct classifications. Out of {totalTest} test items, {totalCorrect} were correctly classified ({pctCorrect}% accuracy).
                        </p>
                      </>
                    ) : (
                      <p className="text-xs text-slate-400 italic">No confusion matrix data available.</p>
                    )}
                  </div>
                )
              })()}

              {activeTab === 'formula' && (
                <div className="space-y-4 text-xs text-slate-300 leading-relaxed">
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5 space-y-2">
                    <p className="font-semibold text-white text-sm">📐 Hybrid Scoring Blending Function:</p>
                    <p className="font-mono text-cyan-300 bg-black/40 p-2 rounded">
                      FinalScore = (0.60 × ML_Score) + (0.40 × LLM_Qualitative_Score)
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-slate-400">
                      <li><strong className="text-white">ML_Score:</strong> Deterministic continuous score computed via TF-IDF dot product with Ridge regression weights.</li>
                      <li><strong className="text-white">LLM_Score:</strong> Context-aware feedback and semantic coherence evaluated via Gemini 2.5 Flash.</li>
                    </ul>
                  </div>

                  <div className="bg-white/5 p-4 rounded-xl border border-white/5 space-y-2">
                    <p className="font-semibold text-white text-sm">⚡ Why Scikit-Learn Local Inference vs Pure LLM?</p>
                    <p className="text-slate-400">
                      Pure LLMs are non-deterministic and can produce different numerical grades for identical answers.
                      Our Scikit-Learn model runs directly inside Node.js in <strong>&lt; 5 milliseconds</strong> with zero latency, zero API costs, and 100% reproducible scoring.
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : null}

          {/* Footer Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t border-white/10">
            <Button variant="ghost" size="sm" onClick={copyDefenseScript}>
              📋 Copy Reviewer Defense Script
            </Button>
            <Button size="sm" onClick={onClose}>
              Done
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
