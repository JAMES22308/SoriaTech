import type { ReactNode } from 'react'

interface FieldProps {
  id: string
  label: string
  error?: string | undefined
  hint?: string
  optional?: boolean
  children: (aria: { 'aria-invalid': boolean; 'aria-describedby'?: string }) => ReactNode
}

export const inputClass =
  'w-full rounded-md border border-line bg-bg px-4 py-3 text-fg placeholder:text-fg-3 transition-[border-color,box-shadow] duration-200 hover:border-fg-3/60 focus:border-accent focus:shadow-[0_0_0_3px_var(--st-accent-soft)] focus:outline-none aria-[invalid=true]:border-danger'

/** Labelled form field with accessible hint and error wiring. */
export function Field({ id, label, error, hint, optional, children }: FieldProps) {
  const describedBy = [hint ? `${id}-hint` : '', error ? `${id}-error` : '']
    .filter(Boolean)
    .join(' ')
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 flex items-baseline justify-between text-sm font-medium text-fg"
      >
        {label}
        {optional && <span className="text-xs font-normal text-fg-3">Optional</span>}
      </label>
      {children({
        'aria-invalid': Boolean(error),
        ...(describedBy ? { 'aria-describedby': describedBy } : {}),
      })}
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-fg-3">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
