import type { ComponentPropsWithRef, ReactNode } from 'react'

import { BaseRadio } from './base-ui'

export interface RadioOption<Value extends string = string> {
  value: Value
  label: ReactNode
  disabled?: boolean
}

export interface RadioProps
  extends Omit<ComponentPropsWithRef<typeof BaseRadio.Root>, 'children' | 'className'> {
  label: ReactNode
  className?: string
}

export function Radio({ label, className, ...props }: RadioProps) {
  return (
    <label className={['maximal-choice', className].filter(Boolean).join(' ')}>
      <BaseRadio.Root {...props} className="maximal-radio">
        <BaseRadio.Indicator className="maximal-radio__indicator" />
      </BaseRadio.Root>
      <span>{label}</span>
    </label>
  )
}
