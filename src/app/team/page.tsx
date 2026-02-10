'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Section, SectionHeader } from '@/components/ui/Section'
import { TEAM_MEMBERS } from '@/lib/constants'
import { viewportConfig, staggerContainer, staggerItem } from '@/lib/animations'

export default function TeamPage() {
  return (
    <>
      {/* Hero - Teal Background */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-fintech-600 via-fintech-500 to-fintech-700">
        <div className="absolute inset-0 grid-bg opacity-10" />
        <div className="section-container relative text-center">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-white/70 font-mono text-sm tracking-widest uppercase mb-4">Leadership</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-bold text-white mb-6">
            Meet the <span className="text-fintech-100">Team</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg text-white/80 max-w-2xl mx-auto">
            Our executive board is a passionate group of students committed to growing the fintech community at UTD.
          </motion.p>
        </div>
      </section>

      {/* Team Grid */}
      <Section>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportConfig} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM_MEMBERS.map((member, i) => (
            <motion.div key={i} variants={staggerItem}
              className="group relative overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:border-fintech-200/[0.04] transition-all duration-500 hover:-translate-y-2"
            >
              {/* Photo placeholder */}
              <div className="relative h-72 bg-gradient-to-br from-surface-700 to-surface-800 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-fintech-500/10 border border-fintech-500/20 flex items-center justify-center">
                    <svg className="w-10 h-10 text-fintech-500/40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-surface-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-slate-800 mb-1">{member.name}</h3>
                <p className="text-fintech-500 text-sm font-mono">{member.role}</p>
              </div>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl border border-fintech-500/0 group-hover:border-fintech-500/20 transition-all duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </Section>
    </>
  )
}
