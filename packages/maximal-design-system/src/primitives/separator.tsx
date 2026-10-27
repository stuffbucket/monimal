import type { ComponentPropsWithRef } from 'react'

import { BaseSeparator } from './base-ui'

export interface SeparatorProps
  extends Omit<ComponentPropsWithRef<typeof BaseSeparator>, 'className'> {
  className?: string
}

export function Separator({ className, ...props }: SeparatorProps) {
  return (
    <BaseSeparator
      {...props}
      className={['maximal-separator', className].filter(Boolean).join(' ')}
    />
  )
}
