'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { HeroCanvas } from './HeroCanvas'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section className="relative isolate overflow-hidden min-h-screen flex items-center">
      {/* Background: simplified gradient; WebGL toned down & gated */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_700px_at_10%_-10%,#6A0DAD22,transparent),radial-gradient(900px_500px_at_90%_10%,#00C2FF22,transparent)]" />
      <div className="absolute inset-0 -z-10 opacity-40">
        <HeroCanvas />
      </div>

      <div className="mx-auto max-w-6xl px-6 py-pageY md:py-pageYmd">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          <motion.h1 variants={itemVariants} className="h1">
            Build systems that compound.
          </motion.h1>
          
          <motion.p variants={itemVariants} className="p-lead mt-6 max-w-2xl mx-auto">
            We design AI products, data infrastructure, and quant strategies that turn complexity into compounding advantage.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap gap-4 justify-center"
          >
            <button className="btn-primary magnet">
              <span>Talk to Us</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="btn-ghost">
              <Play className="w-5 h-5" />
              <span>View Case Studies</span>
            </button>
          </motion.div>

          {/* KPI Band */}
          <motion.div
            variants={itemVariants}
            className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3 max-w-4xl mx-auto"
          >
            {[
              { label: 'Uptime (90d)', value: '99.98%', hint: 'Primary services availability' },
              { label: 'Median Inference', value: '78 ms', hint: 'p50 across prod endpoints' },
              { label: 'Deploy → Prod', value: '< 30 min', hint: 'Governed rollout with guardrails' },
            ].map((kpi, index) => (
              <motion.div 
                key={kpi.label} 
                className="card p-6 group hover:shadow-glow transition-all duration-300"
                whileHover={{ scale: 1.02, y: -2 }}
              >
                <div className="text-3xl md:text-4xl font-semibold tabular-nums text-text-high font-display">
                  {kpi.value}
                </div>
                <div className="mt-1 text-sm text-text-med">{kpi.label}</div>
                <div className="mt-2 text-xs text-text-low flex items-center gap-1">
                  <div className="w-2 h-2 bg-brand-accent rounded-full opacity-60"></div>
                  <span>{kpi.hint}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
