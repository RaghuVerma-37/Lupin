import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { useScrolled } from '@/hooks/useScrolled'
import { NAV_LINKS, SECTION_IDS } from '@/data/site'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrolled(12)
  const activeId = useScrollSpy(SECTION_IDS)

  // Close on Escape, and keep the page from scrolling behind the panel.
  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
        scrolled ? 'glass border-b border-line' : 'border-b border-transparent',
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-10"
      >
        <a href="#top" className="shrink-0" aria-label="Lupin — home">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href.replace('#', '')
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={cn(
                    'relative inline-flex h-9 items-center rounded-md px-3.5 text-sm transition-colors duration-200',
                    isActive ? 'text-ink' : 'text-muted hover:text-ink',
                  )}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden
                      className="absolute inset-x-3.5 -bottom-px h-px bg-signal"
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    />
                  ) : null}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          {/* Visibility lives on the wrapper: a `hidden` passed to Button
              would tie with the `inline-flex` in its own base classes. */}
          <span className="hidden sm:block">
            <Button href="#contact" size="sm">
              Talk to an Expert
            </Button>
          </span>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-ink transition-colors hover:border-line-strong lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="glass border-b border-line lg:hidden"
          >
            <ul className="mx-auto flex max-w-7xl flex-col px-6 pt-2 pb-6 sm:px-8">
              {NAV_LINKS.map((link, index) => (
                <li key={link.label} className="border-b border-line/70 last:border-b-0">
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-4 text-lg text-ink"
                  >
                    {link.label}
                    <span className="font-mono text-xs text-faint">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </a>
                </li>
              ))}
              <li className="pt-5 sm:hidden">
                <Button href="#contact" size="md" className="w-full" onClick={() => setMenuOpen(false)}>
                  Talk to an Expert
                </Button>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
