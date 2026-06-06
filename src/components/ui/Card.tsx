import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  as?: 'div' | 'button'
}

export function Card({ children, className = '', onClick, as = 'div' }: CardProps) {
  const base = `rounded-2xl bg-surface border border-primary-light/60 p-5 ${onClick ? 'cursor-pointer hover:border-primary/40 transition-colors' : ''} ${className}`

  if (as === 'button' || onClick) {
    return (
      <button type="button" className={`${base} w-full text-left`} onClick={onClick}>
        {children}
      </button>
    )
  }

  return <div className={base}>{children}</div>
}
