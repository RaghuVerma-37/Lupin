import type { SVGProps } from 'react'

import { Logo } from '@/components/ui/Logo'
import { COMPANY, FOOTER_COLUMNS } from '@/data/site'

/* Brand glyphs are inlined rather than pulled from an icon set, so the
   footer doesn't depend on a package's brand-icon policy. */

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM2.4 9.75h5.16V21H2.4V9.75Zm7.74 0h4.95v1.54h.07c.69-1.24 2.37-2.05 4.06-2.05 4.34 0 5.14 2.68 5.14 6.17V21h-5.16v-4.98c0-1.19-.02-2.72-1.75-2.72-1.76 0-2.03 1.29-2.03 2.63V21h-5.15V9.75h-.13Z" />
    </svg>
  )
}

function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M17.53 3h3.02l-6.6 7.54L21.75 21h-6.07l-4.76-6.22L5.47 21H2.44l7.06-8.07L2.25 3h6.22l4.3 5.69L17.53 3Zm-1.06 16.17h1.67L7.6 4.74H5.81l10.66 14.43Z" />
    </svg>
  )
}

function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  )
}

const SOCIALS = [
  { label: 'LinkedIn', href: '#', Icon: LinkedInIcon },
  { label: 'X', href: '#', Icon: XIcon },
  { label: 'GitHub', href: '#', Icon: GitHubIcon },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-canvas">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <a href="#top" aria-label="Lupin — home">
              <Logo />
            </a>
            <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed text-muted">
              {COMPANY.tagline}. Expert human intelligence across data operations, evaluation, and
              AI quality assurance.
            </p>

            <ul className="mt-7 flex items-center gap-2">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-muted transition-colors duration-300 hover:border-signal/40 hover:text-signal"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h2 className="font-mono text-[0.625rem] tracking-[0.18em] text-faint uppercase">
                  {column.heading}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[0.9375rem] text-muted transition-colors duration-200 hover:text-ink"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.6875rem] tracking-[0.12em] text-faint uppercase">
            © {year} {COMPANY.name}. All rights reserved.
          </p>
          <ul className="flex items-center gap-6">
            <li>
              <a
                href="#"
                className="text-[0.8125rem] text-muted transition-colors duration-200 hover:text-ink"
              >
                Privacy
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-[0.8125rem] text-muted transition-colors duration-200 hover:text-ink"
              >
                Terms
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
