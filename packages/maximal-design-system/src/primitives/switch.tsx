import type { ComponentPropsWithRef, ReactNode } from 'react'

import { BaseSwitch } from './base-ui'

export interface SwitchProps
  extends Omit<ComponentPropsWithRef<typeof BaseSwitch.Root>, 'children' | 'className'> {
  label: ReactNode
  className?: string
}

export function Switch({ label, className, ...props }: SwitchProps) {
  return (
    <label className={['maximal-choice', className].filter(Boolean).join(' ')}>
      <BaseSwitch.Root {...props} className="maximal-switch">
        <BaseSwitch.Thumb className="maximal-switch__thumb" />
      </BaseSwitch.Root>
      <span>{label}</span>
    </label>
  )
}
