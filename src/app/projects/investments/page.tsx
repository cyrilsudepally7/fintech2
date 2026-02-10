'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'

export default function InvestmentsPage() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-fintech-500 via-fintech-600 to-fintech-700">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl" />
      </div>
      <div className="absolute inset-0 grid-bg opacity-10" />

      <div className="relative text-center px-4 max-w-2xl pt-20">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, type: 'spring' }}>
          <div className="mb-6 flex justify-center" style={{ filter: 'brightness(0) invert(1)' }}>
            <Icon name="trending" size={72} />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.1 }}
          className="inline-block px-4 py-1.5 mb-6 text-xs font-mono tracking-widest uppercase text-white border border-white/30 rounded-full bg-white/10"
        >
          Coming Soon
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-4xl md:text-6xl font-bold text-white mb-6">
          Investment <span className="text-fintech-100">Fund</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-lg text-white/80 mb-10">
          We&apos;re building a student-run investment fund to provide hands-on portfolio management experience. Stay tuned for updates on when applications open.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/projects" variant="secondary" size="lg" className="bg-white/20 border-white/40 text-white hover:bg-white/30">
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
            Back to Projects
          </Button>
          <Button href="/membership" size="lg" className="bg-white text-fintech-600 hover:bg-white/90">Join FinTech UTD</Button>
        </motion.div>
      </div>
    </section>
  )
}
