'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Sparkles, Download, Copy, CheckCircle, FileText, XCircle } from 'lucide-react'
import Link from 'next/link'
import axios from 'axios'
import FileUpload from '../components/FileUpload'

interface KeywordItem {
  keyword: string
  found: boolean
  where: string
  suggestion_if_missing: string
}

interface MissingOrUnderstatedSkill {
  skill: string
  status: 'missing' | 'understated'
  recommendation: string
}

interface ATSAnalysisData {
  overall_match_summary: string[]
  scores: {
    keyword_match_score: number
    format_structure_score: number
    experience_relevance_score: number
    skills_match_score: number
    total_score: number
    ats_verdict: string
  }
  top_priority_fixes: string[]
  keywords_analysis: {
    critical_keywords: string[]
    items: KeywordItem[]
  }
  format_analysis: {
    format_structure_score: number
    strengths: string[]
    issues: string[]
    actionable_fixes: string[]
  }
  experience_analysis: {
    experience_relevance_score: number
    strong_alignment: string[]
    weak_or_missing: string[]
    improved_bullets: string[]
  }
  skills_analysis: {
    skills_match_score: number
    matched_skills: string[]
    missing_or_understated_skills: MissingOrUnderstatedSkill[]
    placement_recommendations: string[]
  }
}

interface AnalysisResult {
  analysis: string
  jsonData: ATSAnalysisData
}

export default function JDSync() {
  const [jobDescription, setJobDescription] = useState('')
  const [resume, setResume] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [copied, setCopied] = useState(false)
  const [uploadedJDFile, setUploadedJDFile] = useState('')
  const [uploadedResumeFile, setUploadedResumeFile] = useState('')

  const safeArray = <T,>(value: T[] | undefined | null): T[] => (Array.isArray(value) ? value : [])

  const analysisData = result?.jsonData

  const scoreData = analysisData?.scores || {
    keyword_match_score: 0,
    format_structure_score: 0,
    experience_relevance_score: 0,
    skills_match_score: 0,
    total_score: 0,
    ats_verdict: 'Moderate'
  }

  const handleAnalyze = async () => {
    if (!jobDescription.trim() || !resume.trim()) {
      alert('Please fill in both Job Description and Resume')
      return
    }

    setLoading(true)
    try {
      const response = await axios.post(
        `${process.env.BACKEND_URL || 'http://localhost:4000'}/api/analyze`,
        {
          jobDescription,
          resume
        }
      )
      setResult(response.data)
    } catch (error) {
      console.error('Error analyzing:', error)
      alert('Failed to analyze. Please make sure the backend is running and you have set up your OpenAI API key.')
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result.analysis)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const downloadAnalysis = () => {
    if (result) {
      const blob = new Blob([result.analysis], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'ats-analysis.txt'
      a.click()
      URL.revokeObjectURL(url)
    }
  }

  const getScoreColor = (score: number, max: number) => {
    const percentage = (score / max) * 100
    if (percentage >= 80) return '#C1FFC1'
    if (percentage >= 60) return '#FFFACD'
    return '#FFB6C1'
  }

  const getVerdictColor = (verdict: string) => {
    if (verdict === 'Strong') return '#C1FFC1'
    if (verdict === 'Moderate') return '#FFFACD'
    return '#FFB6C1'
  }

  return (
    <div className="min-h-screen px-4 py-8 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <motion.div
          className="absolute top-20 right-10 w-64 h-64 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #FFB6C1 0%, transparent 70%)' }}
          animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-96 h-96 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #D4C5F9 0%, transparent 70%)' }}
          animate={{ y: [0, -40, 0], x: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <Link href="/">
            <button className="neomorph-button px-6 py-3 text-white rounded-lg inline-flex items-center gap-2 mb-6">
              <ArrowLeft size={20} /> Back to Home
            </button>
          </Link>
          <h1 className="text-5xl md:text-7xl font-black brutalist-text mb-4" style={{ color: '#1a1a2e' }}>
            JD<span style={{ color: '#7B68EE' }}>SYNC</span>
          </h1>
          <p className="text-xl font-semibold" style={{ color: '#1a1a2e' }}>
            Optimize your resume for ATS systems with AI-powered insights
          </p>
        </motion.div>

        {!result ? (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8"
          >
            {/* Job Description Input */}
            <div className="neomorph-card p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <FileText size={28} style={{ color: '#7B68EE' }} />
                <h2 className="text-2xl font-black brutalist-text" style={{ color: '#1a1a2e' }}>
                  JOB DESCRIPTION
                </h2>
              </div>
              
              {/* File Upload */}
              <FileUpload
                label="Job Description"
                onTextExtracted={(text, filename) => {
                  setJobDescription(text)
                  setUploadedJDFile(filename)
                }}
              />

              {/* Or Text Input */}
              <div className="mt-4">
                <p className="text-center font-bold mb-2" style={{ color: '#1a1a2e' }}>
                  OR
                </p>
                <textarea
                  value={jobDescription}
                  onChange={(e) => {
                    setJobDescription(e.target.value)
                    setUploadedJDFile('')
                  }}
                  placeholder="Paste the job description text here..."
                  className="neomorph-input w-full h-64 p-4 rounded-xl text-lg font-semibold resize-none"
                  style={{ color: '#1a1a2e' }}
                />
              </div>
            </div>

            {/* Resume Input */}
            <div className="neomorph-card p-6 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <FileText size={28} style={{ color: '#7B68EE' }} />
                <h2 className="text-2xl font-black brutalist-text" style={{ color: '#1a1a2e' }}>
                  YOUR RESUME
                </h2>
              </div>
              
              {/* File Upload */}
              <FileUpload
                label="Resume"
                onTextExtracted={(text, filename) => {
                  setResume(text)
                  setUploadedResumeFile(filename)
                }}
              />

              {/* Or Text Input */}
              <div className="mt-4">
                <p className="text-center font-bold mb-2" style={{ color: '#1a1a2e' }}>
                  OR
                </p>
                <textarea
                  value={resume}
                  onChange={(e) => {
                    setResume(e.target.value)
                    setUploadedResumeFile('')
                  }}
                  placeholder="Paste your resume text here..."
                  className="neomorph-input w-full h-64 p-4 rounded-xl text-lg font-semibold resize-none"
                  style={{ color: '#1a1a2e' }}
                />
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="space-y-6"
          >
            {/* Score Dashboard */}
            <div className="neomorph-card p-8 rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-black brutalist-text" style={{ color: '#1a1a2e' }}>
                  ATS ANALYSIS RESULTS
                </h2>
                <div className="flex gap-3">
                  <button
                    onClick={copyToClipboard}
                    className="neomorph-button px-4 py-2 text-white rounded-lg inline-flex items-center gap-2"
                  >
                    {copied ? <CheckCircle size={20} /> : <Copy size={20} />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                  <button
                    onClick={downloadAnalysis}
                    className="neomorph-button px-4 py-2 text-white rounded-lg inline-flex items-center gap-2"
                  >
                    <Download size={20} /> Download
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
                {[
                  { label: 'Keywords', score: scoreData.keyword_match_score, max: 25 },
                  { label: 'Format', score: scoreData.format_structure_score, max: 25 },
                  { label: 'Experience', score: scoreData.experience_relevance_score, max: 25 },
                  { label: 'Skills', score: scoreData.skills_match_score, max: 25 },
                  { label: 'Total', score: scoreData.total_score, max: 100 }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="neomorph-card p-4 rounded-xl text-center"
                    style={{ backgroundColor: getScoreColor(item.score, item.max) }}
                  >
                    <p className="text-sm font-black brutalist-text mb-1" style={{ color: '#1a1a2e' }}>
                      {item.label}
                    </p>
                    <p className="text-3xl font-black" style={{ color: '#1a1a2e' }}>
                      {item.score}
                      <span className="text-xl">/{item.max}</span>
                    </p>
                  </motion.div>
                ))}
              </div>

              <div
                className="neomorph-card p-6 rounded-xl text-center mb-6"
                style={{ backgroundColor: getVerdictColor(scoreData.ats_verdict) }}
              >
                <p className="text-sm font-black brutalist-text mb-2" style={{ color: '#1a1a2e' }}>
                  ATS VERDICT
                </p>
                <p className="text-4xl font-black brutalist-text" style={{ color: '#1a1a2e' }}>
                  {scoreData.ats_verdict.toUpperCase()}
                </p>
              </div>

            {/* Overall Match Summary */}
            <div className="neomorph-card p-6 rounded-xl">
              <h3 className="text-2xl font-black brutalist-text mb-4" style={{ color: '#1a1a2e' }}>
                🔍 Overall Match Summary
              </h3>
              {safeArray(analysisData?.overall_match_summary).length > 0 ? (
                <ul className="space-y-3">
                  {safeArray(analysisData?.overall_match_summary).map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-lg font-semibold" style={{ color: '#1a1a2e' }}>
                      <span className="font-black">{index + 1}.</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-base font-semibold" style={{ color: '#1a1a2e' }}>
                  No summary provided.
                </p>
              )}
            </div>

            {/* Top Priority Fixes */}
              <div className="neomorph-card p-6 rounded-xl">
                <h3 className="text-2xl font-black brutalist-text mb-4" style={{ color: '#1a1a2e' }}>
                  🎯 Top Priority Fixes
                </h3>
              {safeArray(analysisData?.top_priority_fixes).length > 0 ? (
                <ul className="space-y-3">
                  {safeArray(analysisData?.top_priority_fixes).map((fix, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-lg font-semibold"
                      style={{ color: '#1a1a2e' }}
                    >
                      <span className="font-black">{index + 1}.</span>
                      <span>{fix}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-base font-semibold" style={{ color: '#1a1a2e' }}>
                  No fixes suggested.
                </p>
              )}
              </div>
            </div>

            {/* Keywords Analysis */}
            <div className="neomorph-card p-6 rounded-2xl space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <h3 className="text-2xl font-black brutalist-text" style={{ color: '#1a1a2e' }}>
                  🔑 Keywords Analysis
                </h3>
                <div className="flex flex-wrap gap-2">
                  {safeArray(analysisData?.keywords_analysis?.critical_keywords).length > 0 ? (
                    safeArray(analysisData?.keywords_analysis?.critical_keywords).map((keyword) => (
                      <span
                        key={keyword}
                        className="px-3 py-1 rounded-full text-sm font-semibold"
                        style={{ backgroundColor: '#E6E0FF', color: '#1a1a2e' }}
                      >
                        {keyword}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm font-semibold" style={{ color: '#1a1a2e' }}>
                      No critical keywords identified.
                    </span>
                  )}
                </div>
              </div>

              <div className="overflow-x-auto">
                {safeArray(analysisData?.keywords_analysis?.items).length > 0 ? (
                  <table className="w-full text-sm md:text-base">
                    <thead>
                      <tr className="border-b-2 border-gray-300">
                        <th className="px-4 py-3 text-left font-black brutalist-text" style={{ color: '#7B68EE' }}>Keyword</th>
                        <th className="px-4 py-3 text-left font-black brutalist-text" style={{ color: '#7B68EE' }}>Found</th>
                        <th className="px-4 py-3 text-left font-black brutalist-text" style={{ color: '#7B68EE' }}>Where</th>
                        <th className="px-4 py-3 text-left font-black brutalist-text" style={{ color: '#7B68EE' }}>Suggestion</th>
                      </tr>
                    </thead>
                    <tbody>
                      {safeArray(analysisData?.keywords_analysis?.items).map((item, index) => (
                        <tr key={index} className="border-b border-gray-200 hover:bg-white/30 transition-colors">
                          <td className="px-4 py-3 font-semibold" style={{ color: '#1a1a2e' }}>{item.keyword}</td>
                          <td className="px-4 py-3 font-semibold">
                            {item.found ? (
                              <span className="inline-flex items-center gap-1 text-green-700 font-bold">
                                <CheckCircle size={18} /> Yes
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-rose-600 font-bold">
                                <XCircle size={18} /> No
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3" style={{ color: '#1a1a2e' }}>{item.where || '—'}</td>
                          <td className="px-4 py-3" style={{ color: '#1a1a2e' }}>{item.suggestion_if_missing || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="text-base font-semibold" style={{ color: '#1a1a2e' }}>
                    No keyword coverage details provided.
                  </p>
                )}
              </div>
            </div>

            {/* Format Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="neomorph-card p-6 rounded-2xl space-y-4">
                <h3 className="text-2xl font-black brutalist-text" style={{ color: '#1a1a2e' }}>
                  🧩 Format Strengths
                </h3>
                {safeArray(analysisData?.format_analysis?.strengths).length > 0 ? (
                  <ul className="space-y-2">
                    {safeArray(analysisData?.format_analysis?.strengths).map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="font-black" style={{ color: '#7B68EE' }}>✔</span>
                        <span className="font-semibold" style={{ color: '#1a1a2e' }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-base font-semibold" style={{ color: '#1a1a2e' }}>
                    No strengths identified.
                  </p>
                )}
              </div>
              <div className="neomorph-card p-6 rounded-2xl space-y-4">
                <h3 className="text-2xl font-black brutalist-text" style={{ color: '#1a1a2e' }}>
                  ⚠️ Format Issues
                </h3>
                {safeArray(analysisData?.format_analysis?.issues).length > 0 ? (
                  <ul className="space-y-2">
                    {safeArray(analysisData?.format_analysis?.issues).map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="font-black" style={{ color: '#FF6961' }}>!</span>
                        <span className="font-semibold" style={{ color: '#1a1a2e' }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-base font-semibold" style={{ color: '#1a1a2e' }}>
                    No issues flagged.
                  </p>
                )}
                <div>
                  <h4 className="text-xl font-black brutalist-text mb-2" style={{ color: '#7B68EE' }}>
                    Actionable Fixes
                  </h4>
                  {safeArray(analysisData?.format_analysis?.actionable_fixes).length > 0 ? (
                    <ul className="space-y-2">
                      {safeArray(analysisData?.format_analysis?.actionable_fixes).map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="font-black" style={{ color: '#7B68EE' }}>{index + 1}.</span>
                          <span className="font-semibold" style={{ color: '#1a1a2e' }}>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-base font-semibold" style={{ color: '#1a1a2e' }}>
                      No fixes provided.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Experience Analysis */}
            <div className="neomorph-card p-6 rounded-2xl space-y-6">
              <h3 className="text-2xl font-black brutalist-text" style={{ color: '#1a1a2e' }}>
                💼 Experience Analysis
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-xl font-black brutalist-text mb-3" style={{ color: '#7B68EE' }}>
                    Strong Alignment
                  </h4>
                  {safeArray(analysisData?.experience_analysis?.strong_alignment).length > 0 ? (
                    <ul className="space-y-2">
                      {safeArray(analysisData?.experience_analysis?.strong_alignment).map((item, index) => (
                        <li key={index} className="text-base font-semibold" style={{ color: '#1a1a2e' }}>
                          • {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-base font-semibold" style={{ color: '#1a1a2e' }}>
                      No aligned experience noted.
                    </p>
                  )}
                </div>
                <div>
                  <h4 className="text-xl font-black brutalist-text mb-3" style={{ color: '#7B68EE' }}>
                    Weak or Missing
                  </h4>
                  {safeArray(analysisData?.experience_analysis?.weak_or_missing).length > 0 ? (
                    <ul className="space-y-2">
                      {safeArray(analysisData?.experience_analysis?.weak_or_missing).map((item, index) => (
                        <li key={index} className="text-base font-semibold" style={{ color: '#1a1a2e' }}>
                          • {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-base font-semibold" style={{ color: '#1a1a2e' }}>
                      No gaps identified.
                    </p>
                  )}
                </div>
                <div>
                  <h4 className="text-xl font-black brutalist-text mb-3" style={{ color: '#7B68EE' }}>
                    Improved Bullets
                  </h4>
                  {safeArray(analysisData?.experience_analysis?.improved_bullets).length > 0 ? (
                    <ul className="space-y-2">
                      {safeArray(analysisData?.experience_analysis?.improved_bullets).map((item, index) => (
                        <li key={index} className="text-base font-semibold" style={{ color: '#1a1a2e' }}>
                          • {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-base font-semibold" style={{ color: '#1a1a2e' }}>
                      No suggested bullet rewrites.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Skills Analysis */}
            <div className="neomorph-card p-6 rounded-2xl space-y-6">
              <h3 className="text-2xl font-black brutalist-text" style={{ color: '#1a1a2e' }}>
                🛠️ Skills Analysis
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xl font-black brutalist-text mb-3" style={{ color: '#7B68EE' }}>
                    Matched Skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {safeArray(analysisData?.skills_analysis?.matched_skills).length > 0 ? (
                      safeArray(analysisData?.skills_analysis?.matched_skills).map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-full text-sm font-semibold"
                          style={{ backgroundColor: '#C1FFC1', color: '#1a1a2e' }}
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm font-semibold" style={{ color: '#1a1a2e' }}>
                        No matched skills identified.
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-black brutalist-text mb-3" style={{ color: '#7B68EE' }}>
                    Placement Recommendations
                  </h4>
                  {safeArray(analysisData?.skills_analysis?.placement_recommendations).length > 0 ? (
                    <ul className="space-y-2">
                      {safeArray(analysisData?.skills_analysis?.placement_recommendations).map((item, index) => (
                        <li key={index} className="text-base font-semibold" style={{ color: '#1a1a2e' }}>
                          • {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-base font-semibold" style={{ color: '#1a1a2e' }}>
                      No placement guidance provided.
                    </p>
                  )}
                </div>
              </div>

            <div>
                <h4 className="text-xl font-black brutalist-text mb-3" style={{ color: '#7B68EE' }}>
                  Missing or Understated Skills
                </h4>
                <div className="overflow-x-auto">
                  {safeArray(analysisData?.skills_analysis?.missing_or_understated_skills).length > 0 ? (
                    <table className="w-full text-sm md:text-base">
                      <thead>
                        <tr className="border-b-2 border-gray-300">
                          <th className="px-4 py-3 text-left font-black brutalist-text" style={{ color: '#7B68EE' }}>Skill</th>
                          <th className="px-4 py-3 text-left font-black brutalist-text" style={{ color: '#7B68EE' }}>Status</th>
                          <th className="px-4 py-3 text-left font-black brutalist-text" style={{ color: '#7B68EE' }}>Recommendation</th>
                        </tr>
                      </thead>
                      <tbody>
                        {safeArray(analysisData?.skills_analysis?.missing_or_understated_skills).map((item, index) => (
                          <tr key={index} className="border-b border-gray-200 hover:bg-white/30 transition-colors">
                            <td className="px-4 py-3 font-semibold" style={{ color: '#1a1a2e' }}>{item.skill}</td>
                            <td className="px-4 py-3 font-semibold" style={{ color: item.status === 'missing' ? '#c74444' : '#ff8c00' }}>
                              {item.status.toUpperCase()}
                            </td>
                            <td className="px-4 py-3" style={{ color: '#1a1a2e' }}>{item.recommendation}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <p className="text-base font-semibold" style={{ color: '#1a1a2e' }}>
                      No missing skills flagged.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Raw JSON */}
            <div className="neomorph-card p-6 rounded-2xl">
              <h3 className="text-2xl font-black brutalist-text mb-4" style={{ color: '#1a1a2e' }}>
                🧾 Raw JSON Output
              </h3>
              <pre className="overflow-x-auto text-sm md:text-base font-mono p-4 rounded-xl" style={{ backgroundColor: 'rgba(0,0,0,0.05)', color: '#1a1a2e' }}>
                {result.analysis}
              </pre>
            </div>

            {/* Analyze Again Button */}
            <div className="text-center">
              <button
                onClick={() => {
                  setResult(null)
                  setJobDescription('')
                  setResume('')
                  setUploadedJDFile('')
                  setUploadedResumeFile('')
                }}
                className="neomorph-button px-12 py-4 text-xl text-white rounded-xl inline-flex items-center gap-3"
              >
                <Sparkles size={24} /> Analyze Another
              </button>
            </div>
          </motion.div>
        )}

        {!result && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="neomorph-button px-16 py-6 text-2xl text-white rounded-xl inline-flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles size={28} />
                  </motion.div>
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles size={28} /> Analyze Now
                </>
              )}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}

