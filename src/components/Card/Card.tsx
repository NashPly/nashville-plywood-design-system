import React from 'react'
import { cn } from '../../utils/cn'

export interface CardProps {
  className?: string
  children: React.ReactNode
}

export function Card({ className, children }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border border-surface-border bg-surface shadow-sm',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function CardHeader({ className, children }: CardProps) {
  return (
    <div className={cn('border-b border-surface-border px-6 py-4', className)}>
      {children}
    </div>
  )
}

export function CardBody({ className, children }: CardProps) {
  return (
    <div className={cn('px-6 py-4', className)}>
      {children}
    </div>
  )
}

export function CardFooter({ className, children }: CardProps) {
  return (
    <div
      className={cn(
        'border-t border-surface-border bg-surface-muted px-6 py-4',
        className,
      )}
    >
      {children}
    </div>
  )
}
