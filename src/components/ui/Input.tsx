import type { InputHTMLAttributes } from 'react'
import type { UseFormRegisterReturn } from 'react-hook-form'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  registration?: UseFormRegisterReturn
}

export default function Input({ label, error, registration, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-xs">
      {label && (
        <label className="font-label-md text-label-md uppercase text-on-surface-variant">{label}</label>
      )}
      <input
        className={`bg-surface border border-outline-variant px-md py-sm rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none form-inset transition-all ${
          error ? 'border-error' : ''
        } ${className}`}
        {...registration}
        {...props}
      />
      {error && <span className="font-label-sm text-error">{error}</span>}
    </div>
  )
}
