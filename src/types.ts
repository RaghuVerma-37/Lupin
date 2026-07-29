import type { LucideIcon } from 'lucide-react'

export interface NavLink {
  label: string
  href: string
}

export interface Service {
  /** Mono channel label, e.g. "CH.01" — part of the instrument motif. */
  channel: string
  icon: LucideIcon
  title: string
  description: string
}

export interface Feature {
  icon: LucideIcon
  title: string
  description: string
}

export interface LifecycleStage {
  label: string
  /** What Lupin contributes at this stage. */
  note: string
}

export interface Industry {
  icon: LucideIcon
  name: string
}

export interface Resource {
  icon: LucideIcon
  title: string
  description: string
  meta: string
}

export interface Metric {
  /** Count-up target. Omit when the readout is non-numeric (e.g. "24/7"). */
  value?: number
  decimals?: number
  suffix?: string
  /** Static text rendered instead of a counter. */
  display?: string
  label: string
}

export interface CareerTrack {
  icon: LucideIcon
  name: string
  detail: string
}
