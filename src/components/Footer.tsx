'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-surface-base">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-brand-start to-brand-end rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="text-xl font-bold text-text-high font-display">MTY Innovation</span>
            </div>
            <p className="text-text-med leading-relaxed">
              We design AI products, data infrastructure, and quant strategies that turn complexity into compounding advantage.
            </p>
            <div className="text-sm text-text-low">
              <a href="/status" className="text-brand-accent hover:underline transition-colors">
                All systems operational
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-text-high font-display">Stay Updated</h3>
            <p className="text-text-med text-sm">
              Get insights on AI, data infrastructure, and quantitative strategies.
            </p>
            <form className="flex gap-2">
              <input 
                className="flex-1 rounded-xl2 bg-white/5 px-4 py-3 text-text-high placeholder:text-text-low border border-white/10 focus:border-brand-accent focus:outline-none transition-colors"
                placeholder="Your email" 
                aria-label="Email"
                type="email"
              />
              <button className="btn-primary">
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-text-high font-display">Company</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {[
                { name: 'About', href: '/about' },
                { name: 'Careers', href: '/careers' },
                { name: 'Research', href: '/research' },
                { name: 'Contact', href: '/contact' },
                { name: 'Privacy', href: '/privacy' },
                { name: 'Terms', href: '/terms' },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-text-med hover:text-text-high transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-text-low">
            © 2024 MTY Innovation. All rights reserved.
          </div>
          <div className="text-sm text-text-low">
            Dubai, UAE • New York, USA
          </div>
        </div>
      </div>
    </footer>
  )
}
