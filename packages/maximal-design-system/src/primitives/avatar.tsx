import type { ComponentPropsWithRef, ReactNode } from 'react'

import { BaseAvatar } from './base-ui'

export interface AvatarProps
  extends Omit<ComponentPropsWithRef<typeof BaseAvatar.Root>, 'children' | 'className'> {
  src?: string
  alt: string
  fallback?: ReactNode
  className?: string
}

export function Avatar({
  src,
  alt,
  fallback,
  className,
  ...props
}: AvatarProps) {
  return (
    <BaseAvatar.Root
      {...props}
      className={['maximal-avatar', className].filter(Boolean).join(' ')}
    >
      {src === undefined ? null : (
        <BaseAvatar.Image className="maximal-avatar__image" src={src} alt={alt} />
      )}
      <BaseAvatar.Fallback className="maximal-avatar__fallback">
        {fallback ?? alt.slice(0, 1).toLocaleUpperCase()}
      </BaseAvatar.Fallback>
    </BaseAvatar.Root>
  )
}
