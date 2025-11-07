'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Upload, Sparkles, Download, Copy, CheckCircle, FileText } from 'lucide-react'
import Link from 'next/link'
import axios from 'axios'
import FileUpload from '../components/FileUpload'
import AnalysisRenderer from '../components/AnalysisRenderer'

interface AnalysisResult {
  analysis: string
  jsonData: {
    keyword_match_score: number
    format_structure_score: number
    experience_relevance_score: number
    skills_match_score: number
    total_score: number
    ats_verdict: string
    top_fixes: string[]
  }
}

export default function JDSync() {
  const [jobDescription, setJobDescription] = useState('')
  const [resume, setResume] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [copied, setCopied] = useState(false)
  const [uploadedJDFile, setUploadedJDFile] = useState('')
  const [uploadedResumeFile, setUploadedResumeFile] = useState('')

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
                  { label: 'Keywords', score: result.jsonData.keyword_match_score, max: 25 },
                  { label: 'Format', score: result.jsonData.format_structure_score, max: 25 },
                  { label: 'Experience', score: result.jsonData.experience_relevance_score, max: 25 },
                  { label: 'Skills', score: result.jsonData.skills_match_score, max: 25 },
                  { label: 'Total', score: result.jsonData.total_score, max: 100 }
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
                style={{ backgroundColor: getVerdictColor(result.jsonData.ats_verdict) }}
              >
                <p className="text-sm font-black brutalist-text mb-2" style={{ color: '#1a1a2e' }}>
                  ATS VERDICT
                </p>
                <p className="text-4xl font-black brutalist-text" style={{ color: '#1a1a2e' }}>
                  {result.jsonData.ats_verdict.toUpperCase()}
                </p>
              </div>

              {/* Top Fixes */}
              <div className="neomorph-card p-6 rounded-xl">
                <h3 className="text-2xl font-black brutalist-text mb-4" style={{ color: '#1a1a2e' }}>
                  🎯 TOP PRIORITY FIXES
                </h3>
                <ul className="space-y-3">
                  {result.jsonData.top_fixes.map((fix, index) => (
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
              </div>
            </div>

            {/* Detailed Analysis */}
            <div>
              <h2 className="text-3xl md:text-4xl font-black brutalist-text mb-6 text-center" style={{ color: '#1a1a2e' }}>
                📊 DETAILED ANALYSIS
              </h2>
              <AnalysisRenderer analysis={result.analysis} />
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

