'use client'

interface IconProps {
  name: string
  className?: string
  size?: number
}

const icons: Record<string, (size: number) => JSX.Element> = {
  // Projects & Work
  chart: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="28" width="8" height="16" rx="2" fill="url(#grad)" />
      <rect x="16" y="20" width="8" height="24" rx="2" fill="url(#grad)" />
      <rect x="28" y="12" width="8" height="32" rx="2" fill="url(#grad)" />
      <rect x="40" y="4" width="4" height="40" rx="2" fill="url(#grad)" opacity="0.5" />
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  handshake: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 20L16 12L24 16L32 12L40 20" stroke="url(#grad1)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 28L24 24L32 28" stroke="url(#grad1)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 20V32L16 40L24 36L32 40L40 32V20" stroke="url(#grad1)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="24" r="4" fill="url(#grad1)" />
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  trophy: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 8H32V24C32 28.4183 28.4183 32 24 32C19.5817 32 16 28.4183 16 24V8Z" fill="url(#grad2)" />
      <path d="M16 12H8C8 16.4183 11.5817 20 16 20V12Z" fill="url(#grad2)" opacity="0.6" />
      <path d="M32 12H40C40 16.4183 36.4183 20 32 20V12Z" fill="url(#grad2)" opacity="0.6" />
      <rect x="20" y="32" width="8" height="8" fill="url(#grad2)" />
      <rect x="14" y="40" width="20" height="4" rx="2" fill="url(#grad2)" />
      <defs>
        <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  // Education & Learning
  graduation: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 8L4 18L24 28L44 18L24 8Z" fill="url(#grad3)" />
      <path d="M12 22V34L24 40L36 34V22" stroke="url(#grad3)" strokeWidth="3" strokeLinejoin="round" fill="none" />
      <path d="M44 18V32" stroke="url(#grad3)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="44" cy="34" r="2" fill="url(#grad3)" />
      <defs>
        <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  rocket: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 4C24 4 32 12 32 24C32 36 24 44 24 44C24 44 16 36 16 24C16 12 24 4 24 4Z" fill="url(#grad4)" />
      <circle cx="24" cy="20" r="4" fill="white" />
      <path d="M16 28L8 32L12 24" fill="url(#grad4)" opacity="0.6" />
      <path d="M32 28L40 32L36 24" fill="url(#grad4)" opacity="0.6" />
      <path d="M20 40L24 44L28 40L24 36L20 40Z" fill="url(#grad4)" opacity="0.8" />
      <defs>
        <linearGradient id="grad4" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  globe: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="18" stroke="url(#grad5)" strokeWidth="3" fill="none" />
      <ellipse cx="24" cy="24" rx="8" ry="18" stroke="url(#grad5)" strokeWidth="2" fill="none" />
      <path d="M6 24H42" stroke="url(#grad5)" strokeWidth="2" />
      <path d="M10 14H38" stroke="url(#grad5)" strokeWidth="2" opacity="0.6" />
      <path d="M10 34H38" stroke="url(#grad5)" strokeWidth="2" opacity="0.6" />
      <defs>
        <linearGradient id="grad5" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  briefcase: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="16" width="36" height="26" rx="4" fill="url(#grad6)" />
      <path d="M16 16V12C16 9.79086 17.7909 8 20 8H28C30.2091 8 32 9.79086 32 12V16" stroke="url(#grad6)" strokeWidth="3" />
      <path d="M6 26H42" stroke="white" strokeWidth="2" opacity="0.3" />
      <circle cx="24" cy="26" r="3" fill="white" />
      <defs>
        <linearGradient id="grad6" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  // Tools & Building
  tools: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 8L8 12L20 24L24 20L12 8Z" fill="url(#grad7)" />
      <path d="M36 8L40 12L28 24L24 20L36 8Z" fill="url(#grad7)" opacity="0.7" />
      <rect x="20" y="24" width="8" height="20" rx="2" fill="url(#grad7)" />
      <path d="M8 36L12 40L20 32L16 28L8 36Z" fill="url(#grad7)" opacity="0.5" />
      <path d="M40 36L36 40L28 32L32 28L40 36Z" fill="url(#grad7)" opacity="0.5" />
      <defs>
        <linearGradient id="grad7" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  mic: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="6" width="16" height="24" rx="8" fill="url(#grad8)" />
      <path d="M10 22C10 29.732 16.268 36 24 36C31.732 36 38 29.732 38 22" stroke="url(#grad8)" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 36V44" stroke="url(#grad8)" strokeWidth="3" strokeLinecap="round" />
      <path d="M16 44H32" stroke="url(#grad8)" strokeWidth="3" strokeLinecap="round" />
      <rect x="20" y="12" width="8" height="2" fill="white" opacity="0.4" rx="1" />
      <rect x="20" y="18" width="8" height="2" fill="white" opacity="0.4" rx="1" />
      <defs>
        <linearGradient id="grad8" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  // Medals
  medal1: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 4L14 20H24L20 4H18Z" fill="#FFD700" />
      <path d="M30 4L34 20H24L28 4H30Z" fill="#FFC107" />
      <circle cx="24" cy="32" r="12" fill="url(#gold)" />
      <circle cx="24" cy="32" r="8" stroke="#FFF8E1" strokeWidth="2" />
      <text x="24" y="36" textAnchor="middle" fill="#FFF8E1" fontSize="10" fontWeight="bold">1</text>
      <defs>
        <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD700" />
          <stop offset="100%" stopColor="#FFA000" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  medal2: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 4L14 20H24L20 4H18Z" fill="#90A4AE" />
      <path d="M30 4L34 20H24L28 4H30Z" fill="#78909C" />
      <circle cx="24" cy="32" r="12" fill="url(#silver)" />
      <circle cx="24" cy="32" r="8" stroke="#ECEFF1" strokeWidth="2" />
      <text x="24" y="36" textAnchor="middle" fill="#ECEFF1" fontSize="10" fontWeight="bold">2</text>
      <defs>
        <linearGradient id="silver" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B0BEC5" />
          <stop offset="100%" stopColor="#78909C" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  medal3: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 4L14 20H24L20 4H18Z" fill="#A1887F" />
      <path d="M30 4L34 20H24L28 4H30Z" fill="#8D6E63" />
      <circle cx="24" cy="32" r="12" fill="url(#bronze)" />
      <circle cx="24" cy="32" r="8" stroke="#EFEBE9" strokeWidth="2" />
      <text x="24" y="36" textAnchor="middle" fill="#EFEBE9" fontSize="10" fontWeight="bold">3</text>
      <defs>
        <linearGradient id="bronze" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#CD7F32" />
          <stop offset="100%" stopColor="#8D6E63" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  // Business & Marketing
  target: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="18" stroke="url(#grad9)" strokeWidth="3" fill="none" />
      <circle cx="24" cy="24" r="12" stroke="url(#grad9)" strokeWidth="3" fill="none" opacity="0.7" />
      <circle cx="24" cy="24" r="6" fill="url(#grad9)" />
      <path d="M24 6V12" stroke="url(#grad9)" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 36V42" stroke="url(#grad9)" strokeWidth="2" strokeLinecap="round" />
      <path d="M6 24H12" stroke="url(#grad9)" strokeWidth="2" strokeLinecap="round" />
      <path d="M36 24H42" stroke="url(#grad9)" strokeWidth="2" strokeLinecap="round" />
      <defs>
        <linearGradient id="grad9" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  megaphone: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 20V28C8 30.2091 9.79086 32 12 32H16L8 20Z" fill="url(#grad10)" />
      <path d="M16 16V32L36 40V8L16 16Z" fill="url(#grad10)" />
      <path d="M36 16H40C42.2091 16 44 17.7909 44 20V28C44 30.2091 42.2091 32 40 32H36" fill="url(#grad10)" opacity="0.6" />
      <rect x="12" y="32" width="6" height="8" rx="1" fill="url(#grad10)" opacity="0.8" />
      <defs>
        <linearGradient id="grad10" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  // More icons
  users: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="14" r="8" fill="url(#grad11)" />
      <path d="M8 42C8 33.1634 15.1634 26 24 26C32.8366 26 40 33.1634 40 42" stroke="url(#grad11)" strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cx="38" cy="16" r="5" fill="url(#grad11)" opacity="0.5" />
      <circle cx="10" cy="16" r="5" fill="url(#grad11)" opacity="0.5" />
      <defs>
        <linearGradient id="grad11" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  book: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 8H24V40H12C9.79086 40 8 38.2091 8 36V8Z" fill="url(#grad12)" />
      <path d="M24 8H40V36C40 38.2091 38.2091 40 36 40H24V8Z" fill="url(#grad12)" opacity="0.7" />
      <path d="M24 8V40" stroke="white" strokeWidth="2" opacity="0.3" />
      <rect x="12" y="14" width="8" height="2" rx="1" fill="white" opacity="0.4" />
      <rect x="12" y="20" width="8" height="2" rx="1" fill="white" opacity="0.4" />
      <rect x="28" y="14" width="8" height="2" rx="1" fill="white" opacity="0.4" />
      <rect x="28" y="20" width="8" height="2" rx="1" fill="white" opacity="0.4" />
      <defs>
        <linearGradient id="grad12" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  lightbulb: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 4C16.268 4 10 10.268 10 18C10 23.5 13 28 18 30V36H30V30C35 28 38 23.5 38 18C38 10.268 31.732 4 24 4Z" fill="url(#grad13)" />
      <rect x="18" y="36" width="12" height="4" fill="url(#grad13)" opacity="0.8" />
      <rect x="20" y="40" width="8" height="4" rx="2" fill="url(#grad13)" opacity="0.6" />
      <path d="M24 12V20" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <path d="M20 16L24 20L28 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
      <defs>
        <linearGradient id="grad13" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  network: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="6" fill="url(#grad14)" />
      <circle cx="10" cy="12" r="4" fill="url(#grad14)" opacity="0.7" />
      <circle cx="38" cy="12" r="4" fill="url(#grad14)" opacity="0.7" />
      <circle cx="10" cy="36" r="4" fill="url(#grad14)" opacity="0.7" />
      <circle cx="38" cy="36" r="4" fill="url(#grad14)" opacity="0.7" />
      <path d="M20 20L14 14" stroke="url(#grad14)" strokeWidth="2" />
      <path d="M28 20L34 14" stroke="url(#grad14)" strokeWidth="2" />
      <path d="M20 28L14 34" stroke="url(#grad14)" strokeWidth="2" />
      <path d="M28 28L34 34" stroke="url(#grad14)" strokeWidth="2" />
      <defs>
        <linearGradient id="grad14" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  calendar: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="10" width="36" height="32" rx="4" fill="url(#grad15)" />
      <rect x="6" y="10" width="36" height="10" fill="url(#grad15)" />
      <path d="M14 6V14" stroke="url(#grad15)" strokeWidth="3" strokeLinecap="round" />
      <path d="M34 6V14" stroke="url(#grad15)" strokeWidth="3" strokeLinecap="round" />
      <rect x="12" y="26" width="6" height="6" rx="1" fill="white" opacity="0.4" />
      <rect x="21" y="26" width="6" height="6" rx="1" fill="white" opacity="0.4" />
      <rect x="30" y="26" width="6" height="6" rx="1" fill="white" opacity="0.4" />
      <rect x="12" y="34" width="6" height="4" rx="1" fill="white" opacity="0.3" />
      <rect x="21" y="34" width="6" height="4" rx="1" fill="white" opacity="0.3" />
      <defs>
        <linearGradient id="grad15" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  star: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 4L29.5 17.5H44L32 27L37 42L24 33L11 42L16 27L4 17.5H18.5L24 4Z" fill="url(#grad16)" />
      <defs>
        <linearGradient id="grad16" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  code: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 16L6 24L14 32" stroke="url(#grad17)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M34 16L42 24L34 32" stroke="url(#grad17)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M28 8L20 40" stroke="url(#grad17)" strokeWidth="3" strokeLinecap="round" />
      <defs>
        <linearGradient id="grad17" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  document: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 6H30L38 14V42H12C9.79086 42 8 40.2091 8 38V10C8 7.79086 9.79086 6 12 6Z" fill="url(#grad18)" />
      <path d="M30 6V14H38" fill="url(#grad18)" opacity="0.5" />
      <rect x="14" y="20" width="16" height="2" rx="1" fill="white" opacity="0.4" />
      <rect x="14" y="26" width="20" height="2" rx="1" fill="white" opacity="0.4" />
      <rect x="14" y="32" width="12" height="2" rx="1" fill="white" opacity="0.4" />
      <defs>
        <linearGradient id="grad18" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  trending: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 36L16 24L24 32L44 12" stroke="url(#grad19)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 12H44V24" stroke="url(#grad19)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="grad19" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  heart: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 42L21.1 39.3C11.4 30.5 5 24.7 5 17.5C5 11.7 9.7 7 15.5 7C18.8 7 21.9 8.6 24 11C26.1 8.6 29.2 7 32.5 7C38.3 7 43 11.7 43 17.5C43 24.7 36.6 30.5 26.9 39.3L24 42Z" fill="url(#grad20)" />
      <defs>
        <linearGradient id="grad20" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
  
  shield: (size) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 4L8 10V22C8 33.05 14.4 43.22 24 46C33.6 43.22 40 33.05 40 22V10L24 4Z" fill="url(#grad21)" />
      <path d="M20 24L24 28L32 20" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="grad21" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F8F8B" />
          <stop offset="100%" stopColor="#1F6F73" />
        </linearGradient>
      </defs>
    </svg>
  ),
}

export function Icon({ name, className = '', size = 48 }: IconProps) {
  const iconRenderer = icons[name]
  
  if (!iconRenderer) {
    return null
  }
  
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      {iconRenderer(size)}
    </div>
  )
}

export default Icon
