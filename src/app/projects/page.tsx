'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Icon } from '@/components/ui/Icon'
import { LINKS } from '@/lib/constants'
import { viewportConfig } from '@/lib/animations'

const projectDefinitions = [
  { 
    title: 'Semester Projects', 
    desc: 'Multi-week collaborative projects where teams of 4-6 members work together to build real fintech solutions. Teams are mentored by industry professionals and present their work at the end-of-semester showcase.',
    icon: 'tools'
  },
  { 
    title: 'Project Showcase', 
    desc: 'A competitive presentation event where project teams demo their work to judges from the fintech industry. Winners receive recognition, prizes, and networking opportunities with sponsors.',
    icon: 'mic'
  },
]

const lastSemesterWinners = [
  { 
    title: '1st Place: FinSight AI', 
    team: 'Team Alpha',
    desc: 'An AI-powered financial news aggregator that uses NLP to analyze market sentiment and provide actionable insights for retail investors.', 
    tags: ['Python', 'NLP', 'React', 'OpenAI'],
    placement: 'medal1'
  },
  { 
    title: '2nd Place: CryptoTrack', 
    team: 'Team Blockchain',
    desc: 'A portfolio tracking dashboard for cryptocurrency investors with real-time price alerts, tax reporting features, and DeFi yield tracking.', 
    tags: ['Web3', 'TypeScript', 'APIs', 'Charts'],
    placement: 'medal2'
  },
  { 
    title: '3rd Place: BudgetBuddy', 
    team: 'Team Finance',
    desc: 'A personal finance app targeting college students with AI-powered spending categorization and savings goal recommendations.', 
    tags: ['React Native', 'ML', 'Plaid API'],
    placement: 'medal3'
  },
]

const lastSemesterCompetitors = [
  { title: 'LoanLogic', team: 'Team Risk', desc: 'Machine learning model for predicting loan default risk using alternative data.' },
  { title: 'PayPeer', team: 'Team Payments', desc: 'P2P payment solution optimized for splitting expenses among friend groups.' },
  { title: 'StockSense', team: 'Team Quant', desc: 'Technical analysis tool with customizable indicators and backtesting.' },
  { title: 'InsureMe', team: 'Team InsurTech', desc: 'Insurance comparison platform with personalized recommendations.' },
]

export default function ProjectsPage() {
  return (
    <>
      {/* Hero - Teal Background */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-fintech-600 via-fintech-500 to-fintech-700">
        <div className="absolute inset-0 grid-bg opacity-10" />
        <div className="section-container relative text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-bold text-white mb-6">
            Our <span className="text-fintech-100">Projects</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
            Hands-on, real-world projects that put your skills to the test. Build something meaningful alongside talented peers.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Button href={LINKS.projectsApplication} external size="lg" className="bg-white text-fintech-600 hover:bg-white/90">
              Apply for Projects
              <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* What Are Projects */}
      <Section className="bg-slate-50">
        <SectionHeader eyebrow="How It Works" title="What Are FinTech Projects?" />
        <div className="grid md:grid-cols-2 gap-8">
          {projectDefinitions.map((item, i) => (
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

      {/* Last Semester Winners */}
      <Section>
        <SectionHeader eyebrow="Fall 2024 Showcase" title="Last Semester's Winners" description="These projects stood out at our end-of-semester showcase." />
        <div className="space-y-8">
          {lastSemesterWinners.map((project, i) => (
            <motion.div key={project.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportConfig} transition={{ delay: i * 0.1 }}
              className="group relative p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:border-fintech-200/[0.04] transition-all duration-500"
            >
              <div className="absolute top-4 right-4"><Icon name={project.placement} size={40} /></div>
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-shrink-0 w-full md:w-48 h-32 rounded-xl bg-gradient-to-br from-fintech-500/10 to-fintech-600/10 border border-fintech-500/10 flex items-center justify-center">
                  <svg className="w-12 h-12 text-fintech-500/30" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-800 mb-1">{project.title}</h3>
                  <p className="text-fintech-500 text-sm font-mono mb-3">{project.team}</p>
                  <p className="text-slate-500 mb-4 leading-relaxed">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 text-xs font-mono text-fintech-500 bg-fintech-500/10 border border-fintech-500/20 rounded-full">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Other Competitors */}
      <Section className="bg-slate-50">
        <SectionHeader eyebrow="Honorable Mentions" title="Other Competing Projects" description="All projects that competed in the Fall 2024 showcase." />
        <div className="grid md:grid-cols-2 gap-6">
          {lastSemesterCompetitors.map((project, i) => (
            <motion.div key={project.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportConfig} transition={{ delay: i * 0.08 }}
              className="p-6 rounded-xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:border-fintech-200/[0.04] transition-all duration-300"
            >
              <h3 className="text-lg font-semibold text-slate-800 mb-1">{project.title}</h3>
              <p className="text-fintech-500 text-xs font-mono mb-2">{project.team}</p>
              <p className="text-slate-500 text-sm leading-relaxed">{project.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="text-center">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportConfig} className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
            Ready to Build Something <span className="fintech-gradient-text">Amazing</span>?
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportConfig} transition={{ delay: 0.1 }} className="text-slate-500 mb-8 max-w-xl mx-auto">
            Applications for the next project cycle are open. Join a team and work on cutting-edge fintech solutions.
          </motion.p>
          <Button href={LINKS.projectsApplication} external size="lg">Apply Now</Button>
        </div>
      </Section>
    </>
  )
}
