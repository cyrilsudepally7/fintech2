'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  external?: boolean
  className?: string
  onClick?: () => void
}

export function Button({ children, href, variant = 'primary', size = 'md', external, className = '', onClick }: ButtonProps) {
  const variants = {
    primary: 'text-white bg-fintech-gradient hover:shadow-glow hover:scale-[1.02] active:scale-[0.98]',
    secondary: 'text-slate-700 bg-white border border-slate-200 hover:border-fintech-300 hover:text-fintech-600 active:scale-[0.98]',
    ghost: 'text-slate-600 hover:text-fintech-600 hover:bg-fintech-50',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const baseStyles = `relative inline-flex items-center justify-center font-medium rounded-full overflow-hidden transition-all duration-300 ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    if (external) {
      return (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseStyles}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {children}
        </motion.a>
      )
    }
    return (
      <Link href={href} className={baseStyles}>
        {children}
      </Link>
    )
  }

  return (
    <motion.button onClick={onClick} className={baseStyles} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      {children}
    </motion.button>
  )
}
