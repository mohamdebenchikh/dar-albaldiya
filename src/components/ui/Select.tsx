import type { SelectHTMLAttributes } from 'react'
import type { UseFormRegisterReturn } from 'react-hook-form'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  registration?: UseFormRegisterReturn
  options: { value: string; label: string }[]
}

export default function Select({ label, error, registration, options, className = '', ...props }: SelectProps) {
  return (
    <div className="flex flex-col gap-xs">
      {label && (
        <label className="font-label-sm text-label-sm mb-xs text-on-surface-variant">{label}</label>
      )}
      <select
        className={`w-full bg-surface border border-outline-variant focus:border-secondary outline-none p-sm rounded-lg form-inset transition-all ${className}`}
        {...registration}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <span className="font-label-sm text-error">{error}</span>}
    </div>
  )
}
