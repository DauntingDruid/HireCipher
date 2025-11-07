'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Sparkles, FileText, Target, Zap, Lock, ChevronRight } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -300])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -450])

  const features = [
    {
      icon: <FileText size={48} />,
      title: 'JDSync',
      description: 'Sync your resume with job descriptions. Get AI-powered insights and optimization tips.',
      available: true,
      link: '/jdsync'
    },
    {
      icon: <Target size={48} />,
      title: 'SkillMatch Pro',
      description: 'Advanced skill matching algorithm that identifies perfect job opportunities.',
      available: false
    },
    {
      icon: <Zap size={48} />,
      title: 'InterviewPrep AI',
      description: 'AI-powered interview preparation tailored to your target companies.',
      available: false
    },
    {
      icon: <Sparkles size={48} />,
      title: 'CareerPath Navigator',
      description: 'Get personalized career path recommendations based on your profile.',
      available: false
    }
  ]

  return (
    <div ref={containerRef} className="min-h-screen relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, #FFB6C1 0%, transparent 70%)',
          x: mousePosition.x,
          y: mousePosition.y
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, #D4C5F9 0%, transparent 70%)',
          x: -mousePosition.x,
          y: -mousePosition.y
        }}
      />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 relative">
        <motion.div
          style={{ y: y1 }}
          className="parallax-layer max-w-6xl mx-auto text-center"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <h1 className="text-7xl md:text-9xl font-black mb-6 brutalist-text">
              <span className="inline-block" style={{ color: '#1a1a2e' }}>
                HIRE
              </span>
              <span className="inline-block ml-4" style={{ color: '#7B68EE' }}>
                CIPHER
              </span>
            </h1>
            <div className="relative inline-block">
              <div className="neomorph-card px-8 py-4 inline-block">
                <p className="text-2xl md:text-3xl font-bold" style={{ color: '#1a1a2e' }}>
                  "We decode how hiring systems think."
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="max-w-2xl mx-auto mb-12"
          >
            <p className="text-xl md:text-2xl font-semibold mb-8" style={{ color: '#1a1a2e' }}>
              Beat the bots. Reach the humans. Land the job.
            </p>
            <Link href="/jdsync">
              <button className="neomorph-button px-12 py-4 text-xl text-white rounded-xl inline-flex items-center gap-3">
                Get Started <ChevronRight size={24} />
              </button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex justify-center gap-6 flex-wrap"
          >
            <div className="neomorph-card px-6 py-3 rounded-lg">
              <p className="font-bold text-lg" style={{ color: '#1a1a2e' }}>
                🎯 ATS Optimized
              </p>
            </div>
            <div className="neomorph-card px-6 py-3 rounded-lg">
              <p className="font-bold text-lg" style={{ color: '#1a1a2e' }}>
                🚀 AI Powered
              </p>
            </div>
            <div className="neomorph-card px-6 py-3 rounded-lg">
              <p className="font-bold text-lg" style={{ color: '#1a1a2e' }}>
                💼 Career Focused
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="min-h-screen py-20 px-4 relative">
        <motion.div style={{ y: y2 }} className="parallax-layer max-w-7xl mx-auto">
          <motion.h2
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-center mb-16 brutalist-text"
            style={{ color: '#1a1a2e' }}
          >
            POWERFUL FEATURES
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div
                  className={`neomorph-card p-8 rounded-2xl h-full ${
                    !feature.available ? 'blur-coming-soon' : ''
                  }`}
                >
                  <div className="mb-4" style={{ color: '#7B68EE' }}>
                    {feature.icon}
                  </div>
                  <h3 className="text-3xl font-black mb-4 brutalist-text" style={{ color: '#1a1a2e' }}>
                    {feature.title}
                  </h3>
                  <p className="text-lg font-semibold mb-6" style={{ color: '#1a1a2e' }}>
                    {feature.description}
                  </p>
                  {feature.available ? (
                    <Link href={feature.link || '#'}>
                      <button className="neomorph-button px-6 py-3 text-white rounded-lg inline-flex items-center gap-2">
                        Try Now <ChevronRight size={20} />
                      </button>
                    </Link>
                  ) : null}
                </div>
                {!feature.available && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="neomorph-card px-8 py-4 rounded-xl">
                      <div className="flex items-center gap-3">
                        <Lock size={24} style={{ color: '#1a1a2e' }} />
                        <span className="text-2xl font-black brutalist-text" style={{ color: '#1a1a2e' }}>
                          COMING SOON
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section className="min-h-screen py-20 px-4 relative">
        <motion.div style={{ y: y3 }} className="parallax-layer max-w-6xl mx-auto">
          <motion.h2
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-center mb-16 brutalist-text"
            style={{ color: '#1a1a2e' }}
          >
            HOW IT WORKS
          </motion.h2>

          <div className="space-y-8">
            {[
              { step: '01', title: 'Upload Your Resume', desc: 'Paste your resume text or upload a document' },
              { step: '02', title: 'Add Job Description', desc: 'Copy the job description from any job posting' },
              { step: '03', title: 'Get AI Analysis', desc: 'Our AI analyzes ATS compatibility and keyword matching' },
              { step: '04', title: 'Optimize & Apply', desc: 'Implement suggestions and apply with confidence' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ x: index % 2 === 0 ? -100 : 100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="neomorph-card p-8 rounded-2xl"
              >
                <div className="flex items-center gap-6">
                  <div className="text-6xl font-black brutalist-text" style={{ color: '#7B68EE' }}>
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-3xl font-black mb-2 brutalist-text" style={{ color: '#1a1a2e' }}>
                      {item.title}
                    </h3>
                    <p className="text-xl font-semibold" style={{ color: '#1a1a2e' }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <Link href="/jdsync">
              <button className="neomorph-button px-16 py-6 text-2xl text-white rounded-xl inline-flex items-center gap-3 pulse-glow">
                START NOW <ChevronRight size={28} />
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 relative">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xl font-bold mb-4" style={{ color: '#1a1a2e' }}>
            © 2025 HireCipher. Decode your career.
          </p>
          <p className="text-lg font-semibold" style={{ color: '#1a1a2e' }}>
            Built with 💜 for job seekers everywhere
          </p>
        </div>
      </footer>
    </div>
  )
}

