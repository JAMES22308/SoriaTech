import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, m } from 'motion/react'
import { AlertCircle, CheckCircle2, Info, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { submitEnquiry, type SubmitResult } from '@/lib/contact'
import {
  budgetOptions,
  emptyEnquiry,
  isSpam,
  LIMITS,
  serviceOptions,
  validateEnquiry,
  type Enquiry,
  type EnquiryErrors,
} from '@/lib/validation'
import { Field, inputClass } from './Field'

type Status = 'idle' | 'submitting' | SubmitResult['status']

interface ContactFormProps {
  /** Injected in tests; defaults to the real submitter. */
  submit?: (enquiry: Enquiry) => Promise<SubmitResult>
}

export function ContactForm({ submit = submitEnquiry }: ContactFormProps) {
  const [values, setValues] = useState<Enquiry>(emptyEnquiry)
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverMessage, setServerMessage] = useState('')
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)

  function update(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value, type } = e.target
    const next = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    setValues((v) => ({ ...v, [name]: next }))
    // Clear a field's error as soon as the visitor fixes it.
    if (errors[name as keyof Enquiry]) setErrors((err) => ({ ...err, [name]: undefined }))
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const found = validateEnquiry(values)
    setErrors(found)
    const firstInvalid = Object.keys(found).find((k) => found[k as keyof Enquiry])
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    // Bots fill the hidden field: quietly drop the submission.
    if (isSpam(values)) {
      setStatus('idle')
      return
    }

    setStatus('submitting')
    const result = await submit(values)
    setStatus(result.status)
    setServerMessage(result.status === 'error' ? result.message : '')
    if (result.status === 'sent') setValues(emptyEnquiry)
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  if (status === 'sent') {
    return (
      <m.div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg border border-accent/40 bg-accent-soft p-8"
      >
        <CheckCircle2 aria-hidden="true" className="size-7 text-accent" />
        <h2 className="mt-4 text-2xl font-semibold">Thank you, your enquiry has been sent.</h2>
        <p className="mt-2 text-fg-2">
          We will reply to you by email, usually within two business days.
        </p>
        <Button variant="secondary" className="mt-6" onClick={() => setStatus('idle')}>
          Send another enquiry
        </Button>
      </m.div>
    )
  }

  const submitting = status === 'submitting'

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-describedby="form-note"
      className="space-y-6"
    >
      <p id="form-note" className="text-sm text-fg-3">
        All fields are required unless marked optional.
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name}>
          {(aria) => (
            <input
              id="name"
              name="name"
              autoComplete="name"
              maxLength={LIMITS.name}
              value={values.name}
              onChange={update}
              className={inputClass}
              {...aria}
            />
          )}
        </Field>
        <Field id="business" label="Business name" optional error={errors.business}>
          {(aria) => (
            <input
              id="business"
              name="business"
              autoComplete="organization"
              maxLength={LIMITS.business}
              value={values.business}
              onChange={update}
              className={inputClass}
              {...aria}
            />
          )}
        </Field>
      </div>

      <Field id="email" label="Email address" error={errors.email}>
        {(aria) => (
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={LIMITS.email}
            value={values.email}
            onChange={update}
            className={inputClass}
            {...aria}
          />
        )}
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="service" label="Service of interest" error={errors.service}>
          {(aria) => (
            <select
              id="service"
              name="service"
              value={values.service}
              onChange={update}
              className={inputClass}
              {...aria}
            >
              <option value="">Select a service</option>
              {serviceOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          )}
        </Field>
        <Field id="budget" label="Estimated budget (NZD)" optional error={errors.budget}>
          {(aria) => (
            <select
              id="budget"
              name="budget"
              value={values.budget}
              onChange={update}
              className={inputClass}
              {...aria}
            >
              <option value="">Select a range</option>
              {budgetOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          )}
        </Field>
      </div>

      <Field
        id="message"
        label="Project description"
        error={errors.message}
        hint="What would you like to improve, build or automate? Please do not include sensitive personal information."
      >
        {(aria) => (
          <textarea
            id="message"
            name="message"
            rows={6}
            maxLength={LIMITS.message}
            value={values.message}
            onChange={update}
            className={`${inputClass} resize-y`}
            {...aria}
          />
        )}
      </Field>

      {/* Honeypot: hidden from people and assistive tech, tempting to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={update}
        />
      </div>

      <div>
        <div className="flex gap-3">
          <input
            id="privacy"
            name="privacy"
            type="checkbox"
            checked={values.privacy}
            onChange={update}
            aria-invalid={Boolean(errors.privacy)}
            {...(errors.privacy ? { 'aria-describedby': 'privacy-error' } : {})}
            className="mt-1 size-4 shrink-0 accent-[var(--st-accent)]"
          />
          <label htmlFor="privacy" className="text-sm text-fg-2">
            I have read the{' '}
            <Link to="/privacy" className="text-accent underline underline-offset-2">
              privacy policy
            </Link>{' '}
            and agree to Soria Tech using these details to respond to my enquiry.
          </label>
        </div>
        {errors.privacy && (
          <p id="privacy-error" className="mt-1.5 text-sm text-danger">
            {errors.privacy}
          </p>
        )}
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        <AnimatePresence>
          {status === 'not-configured' && (
            <m.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div
                role="alert"
                className="flex gap-3 rounded-md border border-line bg-surface p-4 text-sm text-fg-2"
              >
                <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                <p>
                  <strong className="text-fg">Your enquiry has not been sent.</strong> Online
                  enquiries are not connected yet. Your details are still in the form, so nothing
                  has been lost. Please try again soon.
                </p>
              </div>
            </m.div>
          )}
          {status === 'error' && (
            <m.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div
                role="alert"
                className="flex gap-3 rounded-md border border-danger/40 bg-danger/5 p-4 text-sm text-fg-2"
              >
                <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-danger" />
                <p>
                  <strong className="text-fg">Your enquiry has not been sent.</strong>{' '}
                  {serverMessage}
                </p>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>

      <Button
        type="submit"
        disabled={submitting}
        aria-disabled={submitting}
        className="w-full sm:w-auto"
      >
        {submitting ? (
          <>
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            Sending…
          </>
        ) : (
          'Send enquiry'
        )}
      </Button>
    </form>
  )
}
