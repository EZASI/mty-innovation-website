'use client'

import { motion } from 'framer-motion'

const partners = [
  { name: 'Microsoft', logo: 'M' },
  { name: 'Google Cloud', logo: 'G' },
  { name: 'AWS', logo: 'A' },
  { name: 'OpenAI', logo: 'O' },
  { name: 'Anthropic', logo: 'A' },
  { name: 'NVIDIA', logo: 'N' },
  { name: 'Databricks', logo: 'D' },
  { name: 'Snowflake', logo: 'S' },
]

export default function PartnerMarquee() {
  return (
    <section className="py-12 bg-black/50 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <p className="text-white/60 text-sm uppercase tracking-wider">
            Trusted by industry leaders
          </p>
        </motion.div>

        <div className="relative overflow-hidden">
          <motion.div
            animate={{ x: [0, -100 * partners.length] }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex space-x-12 whitespace-nowrap"
            onMouseEnter={(e) => {
              e.currentTarget.style.animationPlayState = 'paused'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.animationPlayState = 'running'
            }}
          >
            {[...partners, ...partners].map((partner, index) => (
              <motion.div
                key={`${partner.name}-${index}`}
                whileHover={{ scale: 1.1 }}
                className="flex items-center justify-center min-w-[120px] h-16 bg-white/5 rounded-lg border border-white/10 hover:border-accent-500/50 transition-all duration-300"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-primary-800 to-neon rounded flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-sm">{partner.logo}</span>
                </div>
                <span className="text-white/80 font-medium text-sm">{partner.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
