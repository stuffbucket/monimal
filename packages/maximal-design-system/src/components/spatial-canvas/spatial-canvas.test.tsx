// @vitest-environment jsdom

import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'

import {
  SpatialCanvas,
  SpatialCanvasAvatar,
  SpatialCanvasCommentAnchor,
  SpatialCanvasCommentComposer,
  SpatialCanvasCommentCursor,
  SpatialCanvasCommentThread,
  SpatialCanvasCommentThreadCard,
  SpatialCanvasConnectorLayer,
  SpatialCanvasCursor,
  SpatialCanvasCursorGlyph,
  SpatialCanvasItem,
  SpatialCanvasMarquee,
  SpatialCanvasPages,
  SpatialCanvasPresence,
  SpatialCanvasProjectCard,
  SpatialCanvasScene,
  SpatialCanvasSearchResult,
  SpatialCanvasSearchResults,
  SpatialCanvasSurface,
  SpatialCanvasToolButton,
  SpatialCanvasViewport,
  SpatialCanvasZoomControls,
} from './index'

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })

let root: Root | undefined
afterEach(() => {
  act(() => root?.unmount())
  root = undefined
  document.body.replaceChildren()
})

describe('SpatialCanvas', () => {
  it('keeps the participant caret independent from remote interaction state', () => {
    const container = document.createElement('div')
    document.body.append(container)
    root = createRoot(container)

    act(() => {
      root?.render(
        <>
          <SpatialCanvasCursor x={0} y={0} color="blue" state="select" />
          <SpatialCanvasCursor x={20} y={0} color="blue" state="unavailable" />
        </>,
      )
    })

    const select = container.querySelector('[data-state="select"]')
    const unavailable = container.querySelector('[data-state="unavailable"]')
    expect(select?.querySelector('[data-cursor-part="caret"]')).not.toBeNull()
    expect(unavailable?.querySelector('[data-cursor-part="caret"]')).not.toBeNull()
    expect(unavailable?.querySelectorAll('svg')).toHaveLength(1)
    expect(
      unavailable?.querySelector('.spatial-canvas__cursor-unavailable-badge'),
    ).toBeNull()
  })

  it('composes the standalone unavailable glyph from the selection caret', () => {
    const container = document.createElement('div')
    document.body.append(container)
    root = createRoot(container)

    act(() => {
      root?.render(<SpatialCanvasCursorGlyph state="unavailable" />)
    })

    expect(container.querySelector('[data-cursor-part="caret"]')).not.toBeNull()
    expect(
      container.querySelector('.spatial-canvas__cursor-unavailable-badge'),
    ).not.toBeNull()
    expect(container.querySelectorAll('svg')).toHaveLength(2)
  })

  it('owns board geometry, control semantics, and class names', () => {
    const container = document.createElement('div')
    document.body.append(container)
    root = createRoot(container)
    const onPageChange = vi.fn()
    const onAddPage = vi.fn()
    const onProjectRename = vi.fn()
    const onPageRename = vi.fn()
    const onPageMove = vi.fn()

    act(() => {
      root?.render(
        <SpatialCanvasSurface
          open
          embedded
          onOpenChange={vi.fn()}
          title="Board surface"
          description="Embedded board"
          data-testid="surface"
        >
          <SpatialCanvas data-testid="board">
            <SpatialCanvasPages
              projectName="Repository"
              pages={[
                { id: 'projects', name: 'Projects' },
                { id: 'planning', name: 'Planning' },
              ]}
              activePageId="projects"
              panelId="board-panel"
              onPageChange={onPageChange}
              onAddPage={onAddPage}
              onProjectRename={onProjectRename}
              onPageRename={onPageRename}
              onPageMove={onPageMove}
            />
            <SpatialCanvasPresence>
              <SpatialCanvasAvatar
                initials="MA"
                color="purple"
                title="Map agent · agent"
              />
            </SpatialCanvasPresence>
            <SpatialCanvasZoomControls
              zoom={1.25}
              onZoomOut={vi.fn()}
              onReset={vi.fn()}
              onZoomIn={vi.fn()}
            />
            <SpatialCanvasViewport
              id="board-panel"
              tool="sticky"
              role="tabpanel"
              aria-label="Board"
              gridCamera={{ x: 40, y: 60, zoom: 1.25 }}
            >
              <SpatialCanvasScene x={40} y={60} zoom={1.25}>
                <SpatialCanvasConnectorLayer
                  lines={[{ id: 'link', x1: 1, y1: 2, x2: 3, y2: 4 }]}
                />
                <SpatialCanvasProjectCard
                  x={10}
                  y={20}
                  width={280}
                  height={120}
                  selected
                  kind="repository"
                  title="Project"
                  description="/project"
                  meta="repository"
                  onPointerDown={vi.fn()}
                  onDoubleClick={vi.fn()}
                />
                <SpatialCanvasItem
                  kind="sticky"
                  label="Idea"
                  x={320}
                  y={200}
                  width={200}
                  height={160}
                  selected={false}
                  connectionMode
                  onPointerDown={vi.fn()}
                />
                <SpatialCanvasMarquee x={0} y={0} width={20} height={30} />
                <SpatialCanvasCursor
                  x={80}
                  y={90}
                  color="var(--maximal-color-text-brand)"
                  state="text"
                >
                  Editor
                </SpatialCanvasCursor>
              </SpatialCanvasScene>
              <SpatialCanvasCommentCursor x={80} y={90} color="magenta" />
              <SpatialCanvasCommentAnchor x={120} y={90} color="magenta" />
            </SpatialCanvasViewport>
          </SpatialCanvas>
        </SpatialCanvasSurface>,
      )
    })

    expect(container.querySelector('[data-testid="surface"]')?.className)
      .toContain('spatial-canvas-surface--embedded')
    expect(container.querySelector('[data-testid="board"]')?.className)
      .toBe('spatial-canvas')
    expect(container.querySelector('[aria-label="Board"]')?.getAttribute('data-tool'))
      .toBe('sticky')
    expect(container.querySelector('.spatial-canvas__grid')?.getAttribute('style'))
      .toContain('background-size:')
    expect(container.querySelector('.spatial-canvas__scene')?.getAttribute('style'))
      .toContain('translate3d(40px, 60px, 0) scale(1.25)')
    expect(container.querySelector('.spatial-canvas__project')?.getAttribute('style'))
      .toContain('width: 280px')
    expect(container.querySelector('.spatial-canvas__item')?.getAttribute('data-kind'))
      .toBe('sticky')
    expect(container.querySelector('.spatial-canvas__connectors line')).not.toBeNull()
    expect(container.querySelectorAll('.spatial-canvas__connectors circle')).toHaveLength(2)
    expect(container.querySelector('.spatial-canvas__cursor')?.getAttribute('data-state'))
      .toBe('text')
    expect(container.querySelector(
      '.spatial-canvas__cursor-glyph [data-cursor-part="caret"]',
    )).not.toBeNull()
    expect(container.querySelector('.spatial-canvas__cursor-label')?.textContent)
      .toBe('Editor')
    act(() => {
      container.querySelector<HTMLButtonElement>('[aria-label="Pages: Projects"]')?.click()
    })
    const tabs = container.querySelectorAll<HTMLButtonElement>('[role="tab"]')
    expect(tabs[0]?.getAttribute('aria-controls')).toBe('board-panel')
    expect(tabs[1]?.tabIndex).toBe(-1)

    act(() => {
      tabs[0]?.dispatchEvent(new KeyboardEvent('keydown', {
        key: 'ArrowRight',
        bubbles: true,
      }))
      container.querySelector<HTMLButtonElement>('[aria-label="Add page"]')?.click()
    })
    expect(onPageChange).toHaveBeenCalledWith('planning')
    expect(document.activeElement).toBe(tabs[1])
    expect(onAddPage).toHaveBeenCalledOnce()
  })

  it('uses shared iconography for spatial tools and provides comment/search semantics', () => {
    const container = document.createElement('div')
    document.body.append(container)
    root = createRoot(container)
    const onCancelComment = vi.fn()
    const onSubmitComment = vi.fn()
    const onSubmitReply = vi.fn()
    const onSelect = vi.fn()

    act(() => {
      root?.render(
        <>
          <SpatialCanvasToolButton
            tool="sticky"
            label="Sticky note"
            shortcut="S"
            active
            onClick={vi.fn()}
          />
          <SpatialCanvasCommentComposer
            x={40}
            y={60}
            value="Review this"
            onChange={vi.fn()}
            onInsertEmoji={vi.fn()}
            onInsertMention={vi.fn()}
            onSubmit={onSubmitComment}
            onCancel={onCancelComment}
            color="magenta"
          />
          <SpatialCanvasCommentThread
            initials="MA"
            author="Map agent"
            body="Review this"
            timestamp="Just now"
            resolved={false}
            selected
            onSelect={vi.fn()}
            onToggleResolved={vi.fn()}
            onDelete={vi.fn()}
          />
          <SpatialCanvasCommentThreadCard
            x={360}
            y={60}
            side="right"
            vertical="below"
            comment={{
              id: 'comment-1',
              initials: 'MA',
              author: 'Map agent',
              body: 'Review @Taylor',
              timestamp: 'Just now',
            }}
            replies={[]}
            resolved={false}
            reply=""
            replyInitials="MA"
            onReplyChange={vi.fn()}
            onSubmitReply={onSubmitReply}
            onToggleResolved={vi.fn()}
            onDelete={vi.fn()}
            onClose={vi.fn()}
          />
          <SpatialCanvasSearchResults emptyMessage="No projects match">
            <SpatialCanvasSearchResult
              title="maximal-design-system"
              description="/workspace/packages/maximal-design-system"
              onSelect={onSelect}
            />
          </SpatialCanvasSearchResults>
        </>,
      )
    })

    expect(container.querySelector('[aria-label="Sticky note (S)"] svg')).not.toBeNull()
    expect(container.querySelector('[aria-label="Add a comment"]')
      ?.getAttribute('data-state')).toBe('typing')
    expect(container.querySelector('.spatial-canvas__comment-body mark')?.textContent)
      .toBe('@Taylor')
    act(() => {
      container.querySelector('[aria-label="Comment"]')?.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Enter', metaKey: true, bubbles: true }),
      )
      container.querySelector('[aria-label="Comment"]')?.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
      )
      container.querySelector('[aria-label="Reply to comment"]')?.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Enter', ctrlKey: true, bubbles: true }),
      )
      container.querySelector<HTMLButtonElement>('.spatial-canvas__search-result')?.click()
    })
    expect(onSubmitComment).toHaveBeenCalledOnce()
    expect(onCancelComment).toHaveBeenCalledOnce()
    expect(onSubmitReply).toHaveBeenCalledOnce()
    expect(onSelect).toHaveBeenCalledOnce()
  })
})
