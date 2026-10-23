import { cn } from '../lib/utils'

const variants = {
  primary: 'bg-fg text-bg hover:bg-fg/88',
  secondary: 'border border-line bg-surface/70 text-fg hover:bg-surface',
}

export default function Button({ href, variant = 'primary', className, children, ...props }) {
  const classes = cn(
    'inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium tracking-tight transition-colors disabled:cursor-not-allowed disabled:opacity-60',
    variants[variant],
    className,
  )

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
