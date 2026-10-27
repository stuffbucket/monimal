import { Check, Minus } from 'lucide-react'
import type { ComponentPropsWithRef, ReactNode } from 'react'

import { BaseCheckbox } from './base-ui'

export interface CheckboxProps
  extends Omit<ComponentPropsWithRef<typeof BaseCheckbox.Root>, 'children' | 'className'> {
  label: ReactNode
  className?: string
}

export function Checkbox({ label, className, indeterminate, ...props }: CheckboxProps) {
  return (
    <label className={['maximal-choice', className].filter(Boolean).join(' ')}>
      <BaseCheckbox.Root
        {...props}
        {...(indeterminate === undefined ? {} : { indeterminate })}
        className="maximal-checkbox"
      >
        <BaseCheckbox.Indicator className="maximal-checkbox__indicator">
          {indeterminate ? <Minus aria-hidden size={12} /> : <Check aria-hidden size={12} />}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      <span>{label}</span>
    </label>
  )
}
