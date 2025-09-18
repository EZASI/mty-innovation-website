'use client'

import { motion } from 'framer-motion'
import { Brain, Database, TrendingUp, Zap, ArrowRight } from 'lucide-react'

const valueProps = [
  {
    icon: Brain,
    title: 'Production-grade AI',
    proof: 'Model changes to prod in <30 min with guardrails',
  },
  {
    icon: Database,
    title: 'Data that decides',
    proof: 'Lineage & observability baked into pipelines',
  },
  {
    icon: TrendingUp,
    title: 'Risk & return',
    proof: 'Delta-neutral frameworks with live controls',
  },
  {
    icon: Zap,
    title: 'Ship faster',
    proof: 'Repeatable playbooks; weeks, not quarters',
  },
]

export default function ValueProps() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section className="py-24 bg-surface-base">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="h2 mb-4">Systems that compound</h2>
          <p className="p-lead max-w-2xl mx-auto">
            We don't just build technology—we architect advantage. Our integrated approach turns complexity into your competitive edge.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {valueProps.map((prop, index) => (
            <motion.article 
              key={prop.title} 
              variants={itemVariants}
              className="card p-6 hover:shadow-glow transition-all duration-300 group"
              whileHover={{ scale: 1.02, y: -4 }}
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-gradient-to-br from-brand-start to-brand-end rounded-xl2 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <prop.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-text-high font-display mb-3">
                {prop.title}
              </h3>
              
              <p className="text-sm text-text-med leading-relaxed">
                {prop.proof}
              </p>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <button className="btn-primary magnet">
            <span>Explore Our Solutions</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
