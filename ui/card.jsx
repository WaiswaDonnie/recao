import React from 'react'

export function Card({ className = '', children, ...props }) {
  return (
    <div
      className={[
        'rounded-lg border border-gray-200 bg-white text-foreground shadow-sm',
        className
      ].join(' ')}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardContent({ className = '', children, ...props }) {
  return (
    <div className={['p-6', className].join(' ')} {...props}>
      {children}
    </div>
  )
}
