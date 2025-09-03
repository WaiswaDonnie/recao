import React from 'react'

export function Button({ children, variant = 'default', size = 'default', className = '', ...props }) {
  const variants = {
    default: 'bg-recao-blue text-white hover:bg-recao-blue/90',
    outline: 'border border-gray-300 text-recao-charcoal hover:bg-gray-50',
    ghost: 'bg-transparent hover:bg-gray-100 text-recao-blue'
  }

  const sizes = {
    sm: 'h-9 px-4 text-sm',
    default: 'h-10 px-5',
    lg: 'h-11 px-6 text-base'
  }

  return (
    <button
      className={[
        'inline-flex items-center justify-center rounded-md font-medium transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-recao-blue',
        'disabled:pointer-events-none disabled:opacity-50',
        variants[variant] || variants.default,
        sizes[size] || sizes.default,
        className
      ].join(' ')}
      {...props}
    >
      {children}
    </button>
  )
}
