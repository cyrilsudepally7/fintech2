'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Icon } from '@/components/ui/Icon'
import { viewportConfig } from '@/lib/animations'

const competitions = [
  { 
    title: 'FinTech Hackathon', 
    desc: '48-hour intensive building sprint where teams create working fintech prototypes addressing real industry challenges. Open to all skill levels with mentorship from industry professionals. Past themes have included financial inclusion, payment innovation, and AI in finance.',
    status: 'Annual',
    stats: [
      { label: 'Participants', value: '100+' },
      { label: 'Teams', value: '20+' },
      { label: 'Prize Pool', value: '$2,000+' },
    ]
  },
]

const upcomingOpportunities = [
  { 
    title: 'External Hackathons', 
    desc: 'We help connect members with external fintech hackathons and competitions hosted by companies and other universities.',
    icon: 'globe'
  },
  { 
    title: 'Workshop Series', 
    desc: 'Skill-building workshops to prepare members for hackathons covering topics like API integration, financial data, and pitching.',
    icon: 'book'
  },
  { 
    title: 'Team Formation', 
    desc: 'Network with other members to form cross-functional teams combining technical, business, and design skills.',
    icon: 'users'
  },
]

export default function CompetitionsPage() {
  return (
    <>
      {/* Hero - Teal Background */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-fintech-600 via-fintech-500 to-fintech-700">
        <div className="absolute inset-0 grid-bg opacity-10" />
        <div className="section-container relative text-center">
          <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring' }} className="inline-block mb-6">
            <div style={{ filter: 'brightness(0) invert(1)' }}>
              <Icon name="trophy" size={72} />
            </div>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-bold text-white mb-6">
            <span className="text-fintech-100">Competitions</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg text-white/80 max-w-2xl mx-auto">
            Put your skills to the test and compete alongside talented peers. Our flagship hackathon brings together builders from across campus.
          </motion.p>
        </div>
      </section>

      {/* Main Competition - Hackathon */}
      <Section>
        <SectionHeader eyebrow="Flagship Event" title="FinTech Hackathon" description="Our signature competition event bringing together the best builders at UTD." />
        
        {competitions.map((comp, i) => (
          <motion.div key={comp.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportConfig}
            className="relative p-8 md:p-12 rounded-3xl bg-white border border-slate-100 shadow-sm overflow-hidden"
          >
            {/* Decorative gradient */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-fintech-gradient" />
            
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 text-xs font-mono text-fintech-500 bg-fintech-500/10 border border-fintech-500/20 rounded-full">{comp.status}</span>
                </div>
                <p className="text-slate-500 leading-relaxed text-lg">{comp.desc}</p>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                {comp.stats.map((stat) => (
                  <div key={stat.label} className="text-center p-4 rounded-xl bg-white/[0.02] border border-slate-100">
                    <div className="text-2xl md:text-3xl font-bold fintech-gradient-text font-mono">{stat.value}</div>
                    <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </Section>

      {/* Getting Involved */}
      <Section className="bg-slate-50">
        <SectionHeader eyebrow="Get Involved" title="Competition Opportunities" description="Ways to participate and prepare for competitions." />
        <div className="grid md:grid-cols-3 gap-8">
          {upcomingOpportunities.map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportConfig} transition={{ delay: i * 0.1 }}
              className="group p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:border-fintech-200/[0.04] transition-all duration-500 hover:-translate-y-1"
            >
              <Icon name={item.icon} size={48} className="mb-4" />
              <h3 className="text-xl font-semibold text-slate-800 mb-3">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="text-center">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportConfig} className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
            Ready to <span className="fintech-gradient-text">Compete</span>?
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportConfig} transition={{ delay: 0.1 }} className="text-slate-500 mb-8 max-w-xl mx-auto">
            Join FinTech UTD to get notified about our next hackathon and other competition opportunities.
          </motion.p>
          <Button href="/membership" size="lg">Become a Member</Button>
        </div>
      </Section>
    </>
  )
}
