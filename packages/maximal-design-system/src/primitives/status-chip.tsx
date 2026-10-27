import type { ComponentPropsWithRef, ReactNode } from 'react'

export interface StatusChipProps
  extends Omit<ComponentPropsWithRef<'span'>, 'children'> {
  status: string
  label: ReactNode
}

export function StatusChip({
  status,
  label,
  className,
  ...props
}: StatusChipProps) {
  return (
    <span
      {...props}
      className={['maximal-status-chip', className].filter(Boolean).join(' ')}
      data-status={status}
    >
      {label}
    </span>
  )
}
