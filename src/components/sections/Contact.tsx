import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Clock, Lock, Mail, Send } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { COMPANY, ENGAGEMENT_OPTIONS } from '@/data/site'
import { cn } from '@/lib/utils'

interface FormValues {
  name: string
  email: string
  company: string
  engagement: string
  message: string
}

type FieldErrors = Partial<Record<keyof FormValues, string>>
type Status = 'idle' | 'submitting' | 'success'

const EMPTY_FORM: FormValues = {
  name: '',
  email: '',
  company: '',
  engagement: ENGAGEMENT_OPTIONS[0],
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {}

  if (!values.name.trim()) errors.name = 'Enter your name.'
  if (!values.email.trim()) errors.email = 'Enter your work email.'
  else if (!EMAIL_PATTERN.test(values.email)) errors.email = 'Use a valid email address.'
  if (values.message.trim().length < 10) {
    errors.message = 'Tell us a little more — 10 characters minimum.'
  }

  return errors
}

const FIELD_CLASSES =
  'w-full rounded-md border bg-canvas px-4 text-[0.9375rem] text-ink transition-colors duration-200 ' +
  'placeholder:text-faint hover:border-line-strong focus:border-signal'

interface FieldProps {
  label: string
  htmlFor: string
  error?: string
  errorId: string
  optional?: boolean
  children: ReactNode
}

function Field({ label, htmlFor, error, errorId, optional, children }: FieldProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label
          htmlFor={htmlFor}
          className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted uppercase"
        >
          {label}
        </label>
        {optional ? <span className="text-[0.6875rem] text-faint">Optional</span> : null}
      </div>

      <div className="mt-2.5">{children}</div>

      {error ? (
        <p id={errorId} role="alert" className="mt-2 text-[0.8125rem] text-amber">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function Contact() {
  const formId = useId()
  const [values, setValues] = useState<FormValues>(EMPTY_FORM)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>('idle')

  const fieldId = (name: keyof FormValues) => `${formId}-${name}`
  const errorId = (name: keyof FormValues) => `${formId}-${name}-error`

  const update = (name: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [name]: value }))
    // Clear the error as soon as the person starts fixing it.
    setErrors((current) => (current[name] ? { ...current, [name]: undefined } : current))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setStatus('submitting')

    // TODO: POST `values` to your CRM or inbox endpoint here. The timeout
    // only exists so the pending state is visible without a backend.
    window.setTimeout(() => {
      console.info('[Lupin] contact submission', values)
      setStatus('success')
    }, 900)
  }

  const reset = () => {
    setValues(EMPTY_FORM)
    setErrors({})
    setStatus('idle')
  }

  return (
    <Section id="contact" className="border-t border-line bg-surface/20">
      <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <Eyebrow>Contact</Eyebrow>

          <h2 className="text-headline mt-6 font-medium text-balance text-ink">
            Talk to an expert
          </h2>

          <p className="mt-7 text-base leading-relaxed text-muted sm:text-lg">
            Send us the shape of the problem — model, domain, quality bar. A specialist who has
            worked on something similar will reply.
          </p>

          <ul className="mt-10 space-y-px bg-line">
            {[
              { icon: Mail, label: 'Email', value: COMPANY.email },
              { icon: Clock, label: 'Response time', value: 'Within one business day' },
              { icon: Lock, label: 'Handling', value: 'NDA on request, before any data moves' },
            ].map((row) => (
              <li key={row.label} className="flex items-start gap-4 bg-canvas px-5 py-4">
                <row.icon className="mt-0.5 h-4 w-4 shrink-0 text-signal" strokeWidth={1.6} />
                <span>
                  <span className="block font-mono text-[0.625rem] tracking-[0.16em] text-faint uppercase">
                    {row.label}
                  </span>
                  <span className="mt-1 block text-[0.9375rem] text-ink">{row.value}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative rounded-lg border border-line bg-surface/60 p-7 sm:p-9">
            <AnimatePresence mode="wait" initial={false}>
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="flex min-h-[28rem] flex-col items-start justify-center"
                  aria-live="polite"
                >
                  <CheckCircle2 className="h-8 w-8 text-signal" strokeWidth={1.5} />
                  <h3 className="mt-6 text-2xl font-medium tracking-[-0.02em] text-ink">
                    Message received
                  </h3>
                  <p className="mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-muted">
                    Thanks, {values.name.split(' ')[0] || 'there'}. A specialist will reply to{' '}
                    <span className="text-ink">{values.email}</span> within one business day.
                  </p>
                  <Button variant="secondary" size="md" className="mt-8" onClick={reset}>
                    Send another message
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field
                      label="Name"
                      htmlFor={fieldId('name')}
                      error={errors.name}
                      errorId={errorId('name')}
                    >
                      <input
                        id={fieldId('name')}
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(event) => update('name', event.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? errorId('name') : undefined}
                        placeholder="Ada Lovelace"
                        className={cn(FIELD_CLASSES, 'h-11', errors.name ? 'border-amber' : 'border-line')}
                      />
                    </Field>

                    <Field
                      label="Work email"
                      htmlFor={fieldId('email')}
                      error={errors.email}
                      errorId={errorId('email')}
                    >
                      <input
                        id={fieldId('email')}
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(event) => update('email', event.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? errorId('email') : undefined}
                        placeholder="ada@company.ai"
                        className={cn(FIELD_CLASSES, 'h-11', errors.email ? 'border-amber' : 'border-line')}
                      />
                    </Field>
                  </div>

                  <Field
                    label="Company"
                    htmlFor={fieldId('company')}
                    errorId={errorId('company')}
                    optional
                  >
                    <input
                      id={fieldId('company')}
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={values.company}
                      onChange={(event) => update('company', event.target.value)}
                      placeholder="Company name"
                      className={cn(FIELD_CLASSES, 'h-11 border-line')}
                    />
                  </Field>

                  <fieldset>
                    <legend className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted uppercase">
                      What do you need?
                    </legend>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {ENGAGEMENT_OPTIONS.map((option) => {
                        const selected = values.engagement === option
                        return (
                          <button
                            key={option}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => update('engagement', option)}
                            className={cn(
                              'rounded-md border px-3.5 py-2 text-[0.8125rem] transition-colors duration-200',
                              selected
                                ? 'border-signal/60 bg-signal/10 text-signal'
                                : 'border-line text-muted hover:border-line-strong hover:text-ink',
                            )}
                          >
                            {option}
                          </button>
                        )
                      })}
                    </div>
                  </fieldset>

                  <Field
                    label="Message"
                    htmlFor={fieldId('message')}
                    error={errors.message}
                    errorId={errorId('message')}
                  >
                    <textarea
                      id={fieldId('message')}
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={(event) => update('message', event.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? errorId('message') : undefined}
                      placeholder="What are you building, and where is the quality bar?"
                      className={cn(
                        FIELD_CLASSES,
                        'resize-y py-3 leading-relaxed',
                        errors.message ? 'border-amber' : 'border-line',
                      )}
                    />
                  </Field>

                  <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <Button type="submit" size="lg" disabled={status === 'submitting'}>
                      {status === 'submitting' ? 'Sending…' : 'Send message'}
                      <Send className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                    </Button>
                    <p className="text-[0.8125rem] text-faint">
                      We reply to every message from a real person.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
