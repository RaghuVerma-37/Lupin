/** Join conditional class names. Kept dependency-free on purpose. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}

/** Zero-pad a number for the mono index labels used across the page. */
export function pad(n: number, width = 2): string {
  return String(n).padStart(width, '0')
}
