'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Icon } from '@/components/ui/Icon'
import { LINKS } from '@/lib/constants'
import { viewportConfig } from '@/lib/animations'

const benefits = [
  { icon: 'tools', title: 'Hands-On Projects', desc: 'Work on real fintech projects involving algorithmic trading, blockchain, and data analytics.' },
  { icon: 'trending', title: 'Skill Development', desc: 'Access to workshops on Python, financial modeling, machine learning, and more.' },
  { icon: 'network', title: 'Networking', desc: 'Connect with industry professionals, alumni, and fellow students passionate about fintech.' },
  { icon: 'trophy', title: 'Competitions', desc: 'Compete in national and international fintech and case competitions.' },
  { icon: 'document', title: 'Resume Building', desc: 'Add meaningful projects and leadership experience to stand out to employers.' },
  { icon: 'target', title: 'Career Opportunities', desc: 'Gain access to internship and job opportunities through our industry partnerships.' },
]

const steps = [
  { step: '01', title: 'Apply Online', desc: 'Fill out our membership application form to express your interest.' },
  { step: '02', title: 'Attend Event', desc: 'Come to one of our events to learn about our mission and meet the team.' },
  { step: '03', title: 'Get Involved', desc: 'Join a project team, attend workshops, and start building your fintech career.' },
]

export default function MembershipPage() {
  return (
    <>
      {/* Hero - Teal Background */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-fintech-600 via-fintech-500 to-fintech-700">
        <div className="absolute inset-0 grid-bg opacity-10" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl" />
        </div>

        <div className="section-container relative text-center">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="inline-block mb-6">
            <div className="[&_svg]:drop-shadow-lg" style={{ filter: 'brightness(0) invert(1)' }}>
              <Icon name="rocket" size={64} />
            </div>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-bold text-white mb-6">
            Join <span className="text-fintech-100">FinTech UTD</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
            Become part of the fastest-growing fintech community at UT Dallas. No experience required — just curiosity and drive.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Button href="/join" size="lg" className="bg-white text-fintech-600 hover:bg-white/90">
              Apply Now
              <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <Section className="bg-slate-50">
        <SectionHeader eyebrow="Why Join" title="What You'll Get" description="Membership unlocks access to everything FinTech UTD has to offer." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <motion.div key={b.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportConfig} transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:border-fintech-200/[0.04] transition-all duration-500 hover:-translate-y-1"
            >
              <Icon name={b.icon} size={40} className="mb-4" />
              <h3 className="text-lg font-semibold text-slate-800 mb-2">{b.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* How to Join Steps */}
      <Section>
        <SectionHeader eyebrow="Getting Started" title="How to Join" />
        <div className="max-w-3xl mx-auto">
          {steps.map((s, i) => (
            <motion.div key={s.step} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={viewportConfig} transition={{ delay: i * 0.15 }}
              className="flex gap-6 mb-8 last:mb-0"
            >
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-fintech-gradient flex items-center justify-center text-white font-bold text-xl font-mono">{s.step}</div>
              <div className="pt-2">
                <h3 className="text-xl font-semibold text-slate-800 mb-2">{s.title}</h3>
                <p className="text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
              {i < steps.length - 1 && <div className="absolute left-8 mt-16 w-px h-8 bg-gradient-to-b from-fintech-500/30 to-transparent" />}
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportConfig} className="text-center mt-12">
          <Button href="/join" size="lg">Start Your Application</Button>
        </motion.div>
      </Section>
    </>
  )
}
