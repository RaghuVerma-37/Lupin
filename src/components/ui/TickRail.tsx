import { cn } from '@/lib/utils'

/**
 * The measurement ruler used to separate bands of the page. Purely
 * decorative, so it is hidden from assistive tech.
 */
export function TickRail({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'tick-rail h-2 w-full opacity-50',
        // Fade the ticks out toward both edges so the rail reads as a
        // measured span rather than a border.
        'mask-[linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]',
        className,
      )}
    />
  )
}
