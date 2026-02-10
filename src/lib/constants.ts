export const LINKS = {
  joinForm: 'https://docs.google.com/forms/d/e/1FAIpQLScJXAtaQO5xqnQUDoklZHI0dQENjLvljTdVhVEdWFf_hycRdw/viewform',
  instagram: 'https://www.instagram.com/fintechutd/',
  linkedin: 'https://www.linkedin.com/company/utdfintech/',
  email: 'utdallasfintech@gmail.com',
  projectsApplication: 'https://docs.google.com/forms/d/e/1FAIpQLSfYEKdc56Nn39LY05pUGxFkfB1-1GEcrqjCmhS0vIzhSEtcGw/viewform',
  investmentsApplication: 'https://docs.google.com/forms/d/e/1FAIpQLSeN-gwMh5-eI7AkP0VyH0pkJtDwey1R_QU5mLaMTFxG9kIsdw/viewform',
}

export const NAV_ITEMS = [
  { label: 'About Us', href: '/about' },
  { label: 'Team', href: '/team' },
  { label: 'Membership', href: '/membership' },
  { label: 'Events', href: '/events' },
  {
    label: 'Projects',
    href: '/projects',
    dropdown: [
      { label: 'Projects', href: '/projects' },
      { label: 'Investments (Coming Soon)', href: '/projects/investments' },
    ],
  },
  { label: 'Sponsorships', href: '/sponsorships' },
  { label: 'Competitions', href: '/competitions' },
  { label: 'Contact', href: '/contact' },
]

export const TEAM_MEMBERS = [
  { name: 'Sreekar Jarajapu', role: 'President', image: '/images/team/president.jpg' },
  { name: 'TBA', role: 'Vice President', image: '/images/team/vp.jpg' },
  { name: 'Ben Fairbanks', role: 'Director of Marketing', image: '/images/team/marketing.jpg' },
  { name: 'Aryav', role: 'Director of Projects', image: '/images/team/projects.jpg' },
  { name: 'Anush', role: 'Director of Competitions', image: '/images/team/competitions.jpg' },
  { name: 'Aatish', role: 'Director of Finance', image: '/images/team/finance.jpg' },
  { name: 'Amato Antezana', role: 'Director of Corporate Relations', image: '/images/team/corporate.jpg' },
]

export const SPONSORSHIP_TIERS = [
  {
    name: 'Gold',
    price: '$1,500/sem',
    color: '#FFD700',
    benefits: [
      'Logo on all marketing materials',
      'Featured presentation at events',
      'Access to member resume book',
      'Dedicated social media feature',
      'Priority event sponsorship',
      'Networking session with members',
    ],
  },
  {
    name: 'Silver',
    price: '$1,000/sem',
    color: '#C0C0C0',
    benefits: [
      'Logo on marketing materials',
      'Presentation opportunity',
      'Access to member resume book',
      'Social media mention',
      'Event co-sponsorship',
    ],
  },
  {
    name: 'Bronze',
    price: '$500/sem',
    color: '#CD7F32',
    benefits: [
      'Logo on select materials',
      'Social media mention',
      'Event attendance opportunities',
      'Newsletter feature',
    ],
  },
]
