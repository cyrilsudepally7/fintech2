'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Icon } from '@/components/ui/Icon'
import { LINKS, SPONSORSHIP_TIERS } from '@/lib/constants'
import { viewportConfig } from '@/lib/animations'

const previousSponsors = [
  { name: 'Goldman Sachs', src: '/images/companies/goldmansachs.png' },
  { name: 'Capital One', src: '/images/companies/capitalone.png' },
  { name: 'State Farm', src: '/images/companies/statefarm.png' },
  { name: 'Lennar', src: '/images/companies/lennar.png' },
]

const whyPartner = [
  { icon: 'target', title: 'Talent Pipeline', desc: 'Access a curated pool of ambitious students with hands-on fintech experience ready for internships and full-time roles.' },
  { icon: 'megaphone', title: 'Brand Visibility', desc: 'Get your brand in front of 300+ motivated students across computer science, finance, and business programs.' },
  { icon: 'heart', title: 'Community Impact', desc: 'Support experiential education that prepares students for the rapidly evolving fintech industry.' },
]

export default function SponsorshipsPage() {
  return (
    <>
      {/* Hero - Teal Background */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-fintech-600 via-fintech-500 to-fintech-700">
        <div className="absolute inset-0 grid-bg opacity-10" />
        <div className="section-container relative text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-bold text-white mb-6">
            Partner With <span className="text-fintech-100">FinTech UTD</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
            Join our mission to develop the next generation of fintech leaders. Your partnership makes a direct impact on student success.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Button href={`mailto:${LINKS.email}?subject=Sponsorship%20Inquiry`} external size="lg" className="bg-white text-fintech-600 hover:bg-white/90">
              Get in Touch
              <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Previous Sponsors */}
      <Section className="border-b border-slate-100">
        <SectionHeader eyebrow="Trusted By" title="Previous Corporate Sponsors" description="We're proud to have partnered with industry leaders." />
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportConfig}
          className="flex flex-wrap justify-center items-center gap-12 md:gap-16"
        >
          {previousSponsors.map((sponsor, i) => (
            <motion.div
              key={sponsor.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ delay: i * 0.1 }}
              className="relative h-16 w-48"
            >
              <Image
                src={sponsor.src}
                alt={sponsor.name}
                fill
                className="object-contain"
              />
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Why Sponsor */}
      <Section className="bg-slate-50">
        <SectionHeader eyebrow="Why Partner" title="The Impact of Your Partnership" />
        <div className="grid md:grid-cols-3 gap-8">
          {whyPartner.map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportConfig} transition={{ delay: i * 0.15 }}
              className="p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:border-fintech-200/[0.04] transition-all duration-500"
            >
              <Icon name={item.icon} size={48} className="mb-4" />
              <h3 className="text-xl font-semibold text-slate-800 mb-3">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Sponsorship Tiers */}
      <Section>
        <SectionHeader eyebrow="Sponsorship Tiers" title="Find Your Level" description="Choose the partnership tier that best fits your organization's goals and budget." />
        <div className="grid md:grid-cols-3 gap-8">
          {SPONSORSHIP_TIERS.map((tier, i) => (
            <motion.div key={tier.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportConfig} transition={{ delay: i * 0.15 }}
              className="relative p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:border-fintech-200/[0.04] transition-all duration-500 group overflow-hidden"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: tier.color }} />

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-slate-800 mb-2" style={{ color: tier.color }}>{tier.name}</h3>
                <p className="text-3xl font-bold text-white font-mono">{tier.price}</p>
              </div>

              <ul className="space-y-3">
                {tier.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-slate-500 text-sm">
                    <svg className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: tier.color }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button href={`mailto:${LINKS.email}?subject=${tier.name}%20Sponsorship%20Inquiry`} external variant="secondary" className="w-full">
                  Contact Us
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Demographics */}
      <Section className="bg-slate-50">
        <SectionHeader eyebrow="Our Reach" title="Student Demographics" description="Our members come from diverse academic backgrounds." />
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
