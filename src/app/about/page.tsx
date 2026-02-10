'use client'

import { motion } from 'framer-motion'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Icon } from '@/components/ui/Icon'
import { viewportConfig } from '@/lib/animations'

const pillars = [
  { icon: 'graduation', title: 'Education', desc: 'Workshops, seminars, and hands-on learning opportunities that bridge the gap between classroom theory and real-world fintech applications.' },
  { icon: 'rocket', title: 'Innovation', desc: 'Fostering a culture of creative problem-solving where students develop cutting-edge solutions to financial technology challenges.' },
  { icon: 'globe', title: 'Community', desc: 'Building a diverse network of students, alumni, and industry professionals passionate about the future of finance and technology.' },
  { icon: 'briefcase', title: 'Professional Growth', desc: 'Career development through resume workshops, mock interviews, networking events, and direct connections with industry recruiters.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero - Teal Background */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-fintech-600 via-fintech-500 to-fintech-700">
        <div className="absolute inset-0 grid-bg opacity-10" />
        <div className="section-container relative text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-bold text-white mb-6">
            About Us
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-white/80 max-w-2xl mx-auto">
            Building the next generation of financial technology leaders at UT Dallas.
          </motion.p>
        </div>
      </section>

      {/* Mission Statement */}
      <Section className="relative bg-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-fintech-100/50 rounded-full blur-3xl -translate-y-1/2" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportConfig} className="text-fintech-500 font-mono text-sm tracking-widest uppercase mb-6">Our Mission</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportConfig} transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-slate-800 mb-8 leading-tight"
          >
            Empowering the Next Generation of <span className="fintech-gradient-text">Financial Innovators</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportConfig} transition={{ delay: 0.2 }}
            className="text-lg text-slate-500 leading-relaxed"
          >
            At FinTech UTD, we believe that the future of finance lies at the intersection of technology and innovation. Our mission is to equip students with the knowledge, skills, and connections they need to thrive in the rapidly evolving fintech landscape. Through hands-on projects, industry partnerships, and a collaborative community, we transform curious minds into capable leaders ready to reshape the financial world.
          </motion.p>
        </div>
      </Section>

      {/* Pillars */}
      <Section className="bg-slate-50">
        <SectionHeader eyebrow="Our Foundation" title="The Pillars of FinTech UTD" description="Everything we do is built on four core principles that guide our mission and shape our community." />
        <div className="grid md:grid-cols-2 gap-8">
          {pillars.map((pillar, i) => (
            <motion.div key={pillar.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportConfig} transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:border-fintech-200 transition-all duration-500"
            >
              <Icon name={pillar.icon} size={48} className="mb-4" />
              <h3 className="text-2xl font-semibold text-slate-800 mb-3">{pillar.title}</h3>
              <p className="text-slate-500 leading-relaxed">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Demographics */}
      <Section className="bg-white">
        <SectionHeader eyebrow="Our Community" title="Who We Are" description="Our diverse membership spans multiple disciplines, creating a rich learning environment." />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: 'Computer Science', value: '43.2%' },
            { label: 'Finance', value: '27.8%' },
            { label: 'Business', value: '15.6%' },
            { label: 'Other Majors', value: '13.4%' },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={viewportConfig} transition={{ delay: i * 0.1 }}
              className="text-center p-6 rounded-xl bg-white border border-slate-100 shadow-sm"
            >
              <div className="text-3xl font-bold fintech-gradient-text font-mono mb-2">{stat.value}</div>
              <div className="text-sm text-slate-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </Section>
    </>
  )
}
