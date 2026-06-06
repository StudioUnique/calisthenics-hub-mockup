type BadgeVariant = 'free' | 'signin' | 'success' | 'neutral'

interface BadgeProps {
  variant: BadgeVariant
  children: React.ReactNode
}

const styles: Record<BadgeVariant, string> = {
  free: 'bg-success/15 text-success',
  signin: 'bg-accent/20 text-accent-dark',
  success: 'bg-primary-light text-primary',
  neutral: 'bg-primary-light/50 text-muted',
}

export function Badge({ variant, children }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[variant]}`}>
      {children}
    </span>
  )
}
