import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const BASE =
  'group/btn relative inline-flex select-none items-center justify-center gap-2 overflow-hidden ' +
  'rounded-md font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] ' +
  'duration-300 ease-[var(--ease-out-expo)] active:translate-y-px ' +
  'disabled:pointer-events-none disabled:opacity-50'

const VARIANTS: Record<Variant, string> = {
  // The only fully-saturated surface on the page — earns its emphasis.
  primary:
    'bg-signal text-canvas hover:shadow-[0_10px_36px_-10px_var(--color-signal)] hover:brightness-108',
  secondary:
    'border border-line-strong text-ink hover:border-signal/60 hover:bg-signal/[0.06] ' +
    'hover:shadow-[0_10px_36px_-16px_var(--color-signal)]',
  ghost: 'text-muted hover:text-ink hover:bg-ink/5',
}

const SIZES: Record<Size, string> = {
  sm: 'h-9 px-4 text-[0.8125rem]',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-[0.9375rem]',
}

interface BaseProps {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
}

type ButtonProps = BaseProps &
  (
    | ({ href: string } & Omit<ComponentPropsWithoutRef<'a'>, 'className' | 'children'>)
    | ({ href?: undefined } & Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'children'>)
  )

/**
 * Single call site for every action on the page. Renders an anchor when
 * `href` is present, a native button otherwise.
 */
export function Button({ variant = 'primary', size = 'md', className, children, ...rest }: ButtonProps) {
  const classes = cn(BASE, VARIANTS[variant], SIZES[size], className)

  // A light sweep crossing the face on hover — the "signal" reading of a press.
  const sheen = (
    <span
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 -translate-x-full skew-x-12 transition-transform duration-700',
        'ease-[var(--ease-out-expo)] group-hover/btn:translate-x-full',
        variant === 'primary'
          ? 'bg-linear-to-r from-transparent via-white/25 to-transparent'
          : 'bg-linear-to-r from-transparent via-signal/10 to-transparent',
      )}
    />
  )

  if (typeof rest.href === 'string') {
    return (
      <a className={classes} {...(rest as ComponentPropsWithoutRef<'a'>)}>
        {sheen}
        <span className="relative inline-flex items-center gap-2">{children}</span>
      </a>
    )
  }

  return (
    <button className={classes} {...(rest as ComponentPropsWithoutRef<'button'>)}>
      {sheen}
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </button>
  )
}
