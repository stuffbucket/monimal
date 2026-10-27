import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { Dialog, type DialogPortalContainer } from '../dialog/dialog'
import type { DataAttributes } from '../element-attributes'

export interface SpatialCanvasSurfaceProps
  extends Omit<
    ComponentPropsWithoutRef<'section'>,
    'aria-description' | 'aria-label' | 'children' | 'title'
  >,
  DataAttributes {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  children: ReactNode
  embedded?: boolean
  container?: DialogPortalContainer
}

/** Hosts a spatial canvas as an edge-to-edge window control surface. */
export function SpatialCanvasSurface({
  open,
  onOpenChange,
  title,
  description,
  children,
  embedded = false,
  container,
  className,
  ...props
}: SpatialCanvasSurfaceProps) {
  if (!open) return null

  if (embedded) {
    return (
      <section
        {...props}
        aria-label={title}
        aria-description={description}
        className={[
          'spatial-canvas-surface spatial-canvas-surface--embedded',
          className,
        ].filter(Boolean).join(' ')}
      >
        {children}
      </section>
    )
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      {...(container === undefined ? {} : { container })}
      className={['spatial-canvas-surface', className].filter(Boolean).join(' ')}
      overlayClassName="spatial-canvas-surface__overlay"
      popupProps={props}
    >
      {children}
    </Dialog>
  )
}
