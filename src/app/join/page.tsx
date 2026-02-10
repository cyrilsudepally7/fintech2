'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { LINKS } from '@/lib/constants'

export default function JoinPage() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-fintech-500 via-fintech-600 to-fintech-700">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl" />
      </div>
      <div className="absolute inset-0 grid-bg opacity-10" />

      <div className="relative text-center px-4 max-w-2xl pt-20">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, type: 'spring' }}>
          <div className="mb-6 flex justify-center [&_svg]:drop-shadow-lg" style={{ filter: 'brightness(0) invert(1)' }}>
            <Icon name="rocket" size={72} />
          </div>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-bold text-white mb-6">
          Join <span className="text-fintech-100">FinTech UTD</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg text-white/80 mb-10">
          Ready to be part of the future of finance? Fill out our application to get started.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href={LINKS.joinForm} external size="lg" className="bg-white text-fintech-600 hover:bg-white/90">
            Open Application
            <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
          </Button>
          <Button href="/membership" variant="secondary" size="lg" className="border-white/30 text-white hover:bg-white/10">Learn More</Button>
        </motion.div>
      </div>
    </section>
  )
}
