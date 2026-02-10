'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { Section, SectionHeader } from '@/components/ui/Section'
import { staggerContainer } from '@/lib/animations'

const heroTextVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

const companyLogos = [
  { name: 'AT&T', src: '/images/companies/att.png' },
  { name: 'Capital One', src: '/images/companies/capitalone.png' },
  { name: 'Meta', src: '/images/companies/meta.png' },
  { name: 'Microsoft', src: '/images/companies/microsoft.png' },
  { name: 'Fidelity', src: '/images/companies/fidelity.png' },
  { name: 'IBM', src: '/images/companies/ibm.png' },
  { name: 'LinkedIn', src: '/images/companies/linkedin.png' },
  { name: 'Toyota', src: '/images/companies/toyota.png' },
  { name: 'State Farm', src: '/images/companies/statefarm.png' },
  { name: 'USAA', src: '/images/companies/usaa.png' },
  { name: 'Zscaler', src: '/images/companies/zscaler.png' },
  { name: 'Dallas Mavericks', src: '/images/companies/dallas-mavericks.png' },
  { name: 'Lennar', src: '/images/companies/lennar.png' },
  { name: 'Liberty Insurance', src: '/images/companies/liberty.png' },
  { name: 'RealInsight', src: '/images/companies/realinsight.png' },
  { name: 'Virtu', src: '/images/companies/virtu.png' },
  { name: 'Webull', src: '/images/companies/webull.png' },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-fintech-600 via-fintech-500 to-fintech-700">
        {/* Background patterns */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] bg-cover bg-center opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-fintech-600/50 to-fintech-700" />
        </div>

        {/* Animated grid overlay */}
        <div className="absolute inset-0 grid-bg opacity-10" />

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full"
              style={{ left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
              animate={{ y: [0, -30, 0], opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20"
        >
          <motion.div variants={heroTextVariants} transition={{ duration: 0.8 }} className="mb-4">
            <span className="inline-block px-4 py-1.5 text-xs font-mono tracking-widest uppercase text-white/90 border border-white/30 rounded-full bg-white/10">
              University of Texas at Dallas
            </span>
          </motion.div>

          <motion.h1 variants={heroTextVariants} transition={{ duration: 0.8, delay: 0.1 }} className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[0.95]">
            FinTech<span className="text-fintech-100"> at UTD</span>
          </motion.h1>

          <motion.p variants={heroTextVariants} transition={{ duration: 0.8, delay: 0.2 }} className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
            UT Dallas FinTech is a student-led organization dedicated to helping students gain practical experience at the intersection of finance and technology.
          </motion.p>

          <motion.div variants={heroTextVariants} transition={{ duration: 0.8, delay: 0.3 }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/sponsorships" size="lg" className="bg-white text-fintech-600 hover:bg-white/90">
              Partner With Us
              <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </Button>
            <Button href="/about" variant="secondary" size="lg" className="bg-white text-fintech-600 hover:bg-white/90 border-0">
              Learn More
              <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <motion.div animate={{ height: ['20%', '60%', '20%'] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} className="w-1 bg-white rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Where Our Members Work - Logo Carousel */}
      <Section className="bg-white relative overflow-hidden py-16">
        <SectionHeader eyebrow="Career Success" title="Where Our Members Work" description="Our alumni and members have landed positions at top financial institutions and tech companies." />
        
        {/* Infinite scrolling logo carousel */}
        <div className="relative w-full overflow-hidden">
          {/* Gradient masks */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
          
          {/* Scrolling container */}
          <div className="flex animate-ticker">
            {/* First set of logos */}
            {companyLogos.map((company, i) => (
              <div
                key={`first-${i}`}
                className="flex-shrink-0 mx-8 flex items-center justify-center h-20 w-40"
              >
                <div className="relative h-12 w-full">
                  <Image
                    src={company.src}
                    alt={company.name}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {companyLogos.map((company, i) => (
              <div
                key={`second-${i}`}
                className="flex-shrink-0 mx-8 flex items-center justify-center h-20 w-40"
              >
                <div className="relative h-12 w-full">
                  <Image
                    src={company.src}
                    alt={company.name}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
