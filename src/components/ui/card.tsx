import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

// Adaptado do Card do shadcn/ui para as medidas do tema Areco.
export function Card({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="card"
      className={cn('rounded-sm border border-border bg-card text-foreground', className)}
      {...props}
    />
  )
}
