'use client'

import { motion } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { LINKS } from '@/lib/constants'
import { viewportConfig } from '@/lib/animations'

const contactMethods = [
  {
    title: 'Email',
    value: LINKS.email,
    href: `mailto:${LINKS.email}`,
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    ),
    iconBg: 'bg-fintech-100',
    iconColor: 'text-fintech-600',
    valueColor: 'text-fintech-600',
  },
  {
    title: 'Instagram',
    value: '@fintechutd',
    href: LINKS.instagram,
    icon: (
      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    ),
    iconBg: 'bg-pink-100',
    iconColor: 'text-pink-500',
    valueColor: 'text-pink-500',
  },
  {
    title: 'LinkedIn',
    value: 'UTD FinTech',
    href: LINKS.linkedin,
    icon: (
      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    valueColor: 'text-blue-600',
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero - Teal Background */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-fintech-600 via-fintech-500 to-fintech-700">
        <div className="absolute inset-0 grid-bg opacity-10" />
        <div className="section-container relative text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-bold text-white mb-6">
            Get in <span className="text-fintech-100">Touch</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-white/80 max-w-2xl mx-auto">
            Have a question, partnership inquiry, or just want to say hello? We&apos;d love to hear from you.
          </motion.p>
        </div>
      </section>

      {/* Contact Cards */}
      <Section className="bg-white">
        <div className="max-w-xl mx-auto space-y-4">
          {contactMethods.map((method, i) => (
            <motion.a
              key={method.title}
              href={method.href}
              target={method.href.startsWith('mailto') ? undefined : '_blank'}
              rel={method.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-5 p-6 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-2xl ${method.iconBg} ${method.iconColor} flex items-center justify-center flex-shrink-0`}>
                {method.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-800">{method.title}</h3>
                <p className={`${method.valueColor} font-medium`}>{method.value}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </Section>
    </>
  )
}
