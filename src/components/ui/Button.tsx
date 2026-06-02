import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
}

export default function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonProps) {
  const base = 'font-label-md text-label-md uppercase tracking-widest transition-all active:scale-[0.98]'
  const variants = {
    primary: 'bg-primary text-on-primary hover:bg-primary-container shadow-md',
    secondary: 'bg-secondary text-on-secondary hover:bg-on-secondary-fixed-variant shadow-md',
    outline: 'border border-primary text-primary hover:bg-primary hover:text-on-primary',
    ghost: 'text-primary hover:bg-surface-container',
  }
  const sizes = {
    sm: 'px-4 py-2 text-[11px]',
    md: 'px-6 py-3',
    lg: 'px-8 py-4',
  }
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} rounded-lg ${className}`} {...props}>
      {children}
    </button>
  )
}
