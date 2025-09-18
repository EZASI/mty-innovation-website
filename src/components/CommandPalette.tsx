'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ArrowRight } from 'lucide-react'

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
}

const searchItems = [
  { title: 'Solutions', description: 'AI solutions for finance, hospitality, and enterprise', href: '#solutions' },
  { title: 'Products', description: 'FifthKeys, Lumi, and Quant Suite', href: '#products' },
  { title: 'Ventures', description: 'Our venture studio and portfolio', href: '#ventures' },
  { title: 'Research', description: 'Latest insights and publications', href: '#research' },
  { title: 'Investors', description: 'Information for investors and partners', href: '#investors' },
  { title: 'Careers', description: 'Join our team', href: '#careers' },
  { title: 'About', description: 'Learn about MTY Innovation', href: '#about' },
  { title: 'Contact', description: 'Get in touch with us', href: '#contact' },
  { title: 'FifthKeys', description: 'Hotel AI and upselling platform', href: '#fifthkeys' },
  { title: 'Lumi', description: 'AI-powered travel companion', href: '#lumi' },
  { title: 'Quant Suite', description: 'Financial modeling and risk tools', href: '#quant' },
]

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [filteredItems, setFilteredItems] = useState(searchItems)

  useEffect(() => {
    if (query.trim() === '') {
      setFilteredItems(searchItems)
    } else {
      const filtered = searchItems.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      )
      setFilteredItems(filtered)
    }
  }, [query])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-start justify-center pt-20"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-2xl mx-4 bg-gray-900/95 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Search Input */}
          <div className="flex items-center px-6 py-4 border-b border-white/10">
            <Search className="w-5 h-5 text-white/60 mr-3" />
            <input
              type="text"
              placeholder="Search pages, products, and more..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-white placeholder-white/60 outline-none text-lg"
              autoFocus
            />
            <div className="text-xs text-white/40 bg-white/10 px-2 py-1 rounded">
              ESC
            </div>
          </div>

          {/* Results */}
          <div className="max-h-96 overflow-y-auto">
            {filteredItems.length > 0 ? (
              <div className="p-2">
                {filteredItems.map((item, index) => (
                  <motion.a
                    key={item.title}
                    href={item.href}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="group flex items-center justify-between p-4 rounded-lg hover:bg-white/10 transition-colors duration-200 cursor-pointer"
                    onClick={onClose}
                  >
                    <div>
                      <div className="text-white font-medium group-hover:text-accent-400 transition-colors">
                        {item.title}
                      </div>
                      <div className="text-white/60 text-sm mt-1">
                        {item.description}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-accent-400 group-hover:translate-x-1 transition-all duration-200" />
                  </motion.a>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center">
                <div className="text-white/60">No results found for "{query}"</div>
                <div className="text-white/40 text-sm mt-2">
                  Try searching for solutions, products, or pages
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-3 border-t border-white/10 bg-black/20">
            <div className="flex items-center justify-between text-xs text-white/40">
              <div>Press ↑↓ to navigate</div>
              <div>Press ↵ to select</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
