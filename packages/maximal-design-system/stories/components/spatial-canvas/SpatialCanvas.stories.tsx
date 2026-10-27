import type { Meta, StoryObj } from '@storybook/react-vite'
import { useRef, useState, type PointerEvent } from 'react'
import { expect, userEvent, within } from 'storybook/test'

import '@maximal/maximal-design-system/styles.css'
import {
  SpatialCanvas,
  SpatialCanvasAvatar,
  SpatialCanvasCommentAnchor,
  SpatialCanvasCommentComposer,
  SpatialCanvasCommentThread,
  SpatialCanvasCommentThreadCard,
  SpatialCanvasConnectorLayer,
  SpatialCanvasControlGroup,
  SpatialCanvasCorner,
  SpatialCanvasCursor,
  SpatialCanvasCursorGlyph,
  SpatialCanvasHeaderAction,
  SpatialCanvasItem,
  SpatialCanvasPages,
  SpatialCanvasPresence,
  SpatialCanvasProjectCard,
  SpatialCanvasScene,
  SpatialCanvasSearchResult,
  SpatialCanvasSearchResults,
  SpatialCanvasSurface,
  SpatialCanvasToolButton,
  SpatialCanvasTopBar,
  SpatialCanvasViewport,
  SpatialCanvasZoomControls,
  type SpatialCanvasCommentEntry,
  type SpatialCanvasToolKind,
} from '@maximal/maximal-design-system/components'

const meta = {
  title: 'Design System/Components/SpatialCanvas',
  component: SpatialCanvas,
  globals: { shell: 'design-system' },
  args: { children: null },
  parameters: {
    controls: { disable: true },
  },
  decorators: [
    (Story) => (
      <div style={{ height: 'var(--height-window-minimum)', width: '100%' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SpatialCanvas>

export default meta
type Story = StoryObj<typeof meta>

export const Board: Story = {
  name: 'Board Composition',
  play: async ({ canvasElement }) => {
    const viewport = canvasElement.querySelector('.spatial-canvas__viewport')
    if (viewport === null) throw new Error('Canvas viewport was not rendered')
    const gridElement = viewport.querySelector('.spatial-canvas__grid')
    if (gridElement === null) throw new Error('Canvas grid was not rendered')
    const grid = getComputedStyle(gridElement)
    await expect(grid.backgroundImage).toContain('radial-gradient')
    await expect(grid.backgroundImage).toContain('0.75px')
    await expect(grid.backgroundImage).toContain('1.25px')
    await expect(grid.backgroundPosition).toBe('0px 12px')
    await expect(grid.backgroundSize).toBe('16px 16px')
    await expect(grid.pointerEvents).toBe('none')
  },
  render: () => (
    <SpatialCanvas>
      <SpatialCanvasTopBar>
        <SpatialCanvasCorner>
          <SpatialCanvasHeaderAction
            kind="menu"
            label="Maximal menu"
            onClick={() => undefined}
          />
          <SpatialCanvasPages
            pages={[{ id: 'projects', name: 'Projects' }]}
            activePageId="projects"
            panelId="spatial-story-panel"
            onPageChange={() => undefined}
            onAddPage={() => undefined}
          />
        </SpatialCanvasCorner>
        <SpatialCanvasPresence>
          <SpatialCanvasAvatar
            initials="JD"
            color="var(--maximal-color-text-brand)"
            title="Jordan · human"
          />
          <SpatialCanvasAvatar
            initials="AG"
            color="var(--maximal-color-text-warning)"
            title="Agent · agent"
          />
          <SpatialCanvasHeaderAction
            kind="comments"
            label="Comments (2)"
            onClick={() => undefined}
          />
          <SpatialCanvasHeaderAction
            kind="chat"
            label="Chat"
            onClick={() => undefined}
          />
          <SpatialCanvasHeaderAction
            kind="share"
            label="Share"
            onClick={() => undefined}
          />
        </SpatialCanvasPresence>
      </SpatialCanvasTopBar>
      <SpatialCanvasControlGroup label="Board tools">
        <SpatialCanvasToolButton
          tool="select"
          label="Move"
          shortcut="V"
          active
          onClick={() => undefined}
        />
        <SpatialCanvasToolButton
          tool="sticky"
          label="Sticky note"
          shortcut="S"
          active={false}
          onClick={() => undefined}
        />
      </SpatialCanvasControlGroup>
      <SpatialCanvasZoomControls
        zoom={1}
        onZoomOut={() => undefined}
        onReset={() => undefined}
        onZoomIn={() => undefined}
      />
      <SpatialCanvasViewport
        id="spatial-story-panel"
        camera={{ x: 240, y: 140, zoom: 1 }}
        tool="select"
        role="tabpanel"
        aria-label="Spatial canvas"
      >
        <SpatialCanvasScene x={240} y={140} zoom={1}>
          <SpatialCanvasConnectorLayer
            lines={[{ id: 'line', x1: 208, y1: 32, x2: 300, y2: 184 }]}
          />
          <SpatialCanvasProjectCard
            x={0}
            y={0}
            width={208}
            height={64}
            selected={false}
            kind="repository"
            title="maximal-design-system"
            description="/workspace/packages/maximal-design-system"
            meta="repository"
            onPointerDown={() => undefined}
            onDoubleClick={() => undefined}
          />
          <SpatialCanvasItem
            kind="sticky"
            label="Shared idea"
            x={300}
            y={128}
            width={160}
            height={112}
            selected
            connectionMode
            onPointerDown={() => undefined}
          />
          <SpatialCanvasCursor
            x={248}
            y={72}
            color="var(--maximal-color-text-brand)"
          >
            Yav
          </SpatialCanvasCursor>
          <SpatialCanvasCursor
            x={480}
            y={240}
            color="var(--maximal-color-text-warning)"
          >
            Sophie
          </SpatialCanvasCursor>
        </SpatialCanvasScene>
      </SpatialCanvasViewport>
    </SpatialCanvas>
  ),
}

function PageNavigationDemo() {
  const [projectName, setProjectName] = useState('Untitled project')
  const [activePageId, setActivePageId] = useState('projects')
  const [pages, setPages] = useState([
    { id: 'projects', name: 'Page 1' },
    { id: 'planning', name: 'Page 2' },
  ])
  return (
    <SpatialCanvas>
      <SpatialCanvasTopBar>
        <SpatialCanvasCorner>
          <SpatialCanvasHeaderAction
            className="spatial-canvas__project-menu-trigger"
            kind="menu"
            label="Maximal menu"
            onClick={() => undefined}
          />
          <SpatialCanvasPages
            projectName={projectName}
            onProjectRename={setProjectName}
            pages={pages}
            activePageId={activePageId}
            panelId="control-cluster-page"
            onPageChange={setActivePageId}
            onPageRename={(pageId, name) =>
              setPages((current) =>
                current.map((page) =>
                  page.id === pageId ? { ...page, name } : page,
                ))}
            onAddPage={() =>
              setPages((current) => [
                ...current,
                {
                  id: `page-${String(current.length + 1)}`,
                  name: `Page ${String(current.length + 1)}`,
                },
              ])}
          />
        </SpatialCanvasCorner>
        <span />
      </SpatialCanvasTopBar>
      <SpatialCanvasViewport
        id="control-cluster-page"
        tool="select"
        role="region"
        aria-label="Corner and page navigation example"
      />
    </SpatialCanvas>
  )
}

export const PageNavigation: Story = {
  render: () => <PageNavigationDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const project = canvas.getByRole('button', { name: 'Untitled project' })
    const pages = canvas.getByRole('button', { name: 'Pages: Page 1' })

    await userEvent.click(project)
    await expect(project).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(project)
    await expect(canvas.getByRole('textbox', { name: 'Project name' }))
      .toBeVisible()
    await userEvent.keyboard('{Escape}')
    await userEvent.click(pages)
    const addPage = canvas.getByRole('button', { name: 'Add page' })
    for (let index = 0; index < 8; index += 1) {
      await userEvent.click(addPage)
    }
    await expect(canvas.getByLabelText('10 pages')).toHaveTextContent('…')
  },
}

const TOOLS: ReadonlyArray<{
  tool: SpatialCanvasToolKind
  label: string
  shortcut: string
}> = [
  { tool: 'select', label: 'Move', shortcut: 'V' },
  { tool: 'hand', label: 'Hand', shortcut: 'H' },
  { tool: 'sticky', label: 'Sticky note', shortcut: 'S' },
  { tool: 'shape', label: 'Shape', shortcut: 'O' },
  { tool: 'section', label: 'Section', shortcut: 'Shift+S' },
  { tool: 'connector', label: 'Connector', shortcut: 'L' },
  { tool: 'comment', label: 'Comment', shortcut: 'C' },
]

function BoardToolsDemo() {
  const [active, setActive] = useState<SpatialCanvasToolKind>('select')
  return (
    <SpatialCanvas>
      <SpatialCanvasControlGroup label="Board tools">
        {TOOLS.map((item) => (
          <SpatialCanvasToolButton
            key={item.tool}
            {...item}
            active={active === item.tool}
            onClick={() => setActive(item.tool)}
          />
        ))}
      </SpatialCanvasControlGroup>
      <SpatialCanvasViewport
        tool={active}
        role="region"
        aria-label="Board tools example"
      />
    </SpatialCanvas>
  )
}

export const BoardTools: Story = {
  render: () => <BoardToolsDemo />,
}

const INITIAL_COMMENT: SpatialCanvasCommentEntry = {
  id: 'comment-1',
  initials: 'MA',
  author: 'Map agent',
  body: 'Please review @Taylor',
  timestamp: 'Just now',
  color: 'var(--maximal-color-text-brand)',
}

const INITIAL_REPLIES: ReadonlyArray<SpatialCanvasCommentEntry> = [{
  id: 'reply-1',
  initials: 'TS',
  author: 'Taylor',
  body: 'On it',
  timestamp: 'Just now',
  color: 'var(--maximal-color-text-warning)',
}]

function DiscussionDemo() {
  const [draft, setDraft] = useState('')
  const [reply, setReply] = useState('')
  const [replies, setReplies] = useState(INITIAL_REPLIES)
  const [resolved, setResolved] = useState(false)

  return (
    <SpatialCanvas>
      <SpatialCanvasCommentAnchor
        x={48}
        y={96}
        color="var(--maximal-color-text-brand)"
      />
      <SpatialCanvasCommentComposer
        x={48}
        y={96}
        value={draft}
        onChange={setDraft}
        onInsertEmoji={() => setDraft((current) => `${current}🙂`)}
        onInsertMention={() => setDraft((current) => `${current}@`)}
        onSubmit={() => setDraft('')}
        onCancel={() => setDraft('')}
        color="var(--maximal-color-text-brand)"
      />
      <SpatialCanvasCommentThreadCard
        x={380}
        y={120}
        side="right"
        vertical="below"
        comment={INITIAL_COMMENT}
        replies={replies}
        resolved={resolved}
        reply={reply}
        replyInitials="MA"
        onReplyChange={setReply}
        onSubmitReply={() => {
          if (!reply.trim()) return
          setReplies((current) => [
            ...current,
            {
              id: `reply-${String(current.length + 1)}`,
              initials: 'MA',
              author: 'Map agent',
              body: reply.trim(),
              timestamp: 'Just now',
            },
          ])
          setReply('')
        }}
        onToggleResolved={() => setResolved((current) => !current)}
        onDelete={() => undefined}
        onClose={() => undefined}
      />
      <div
        style={{
          position: 'absolute',
          right: 'var(--spacer-3)',
          bottom: 'var(--spacer-3)',
          width: 'var(--width-sidebar-standard)',
        }}
      >
        <SpatialCanvasCommentThread
          initials="MA"
          author="Map agent"
          body="Please review @Taylor"
          timestamp="Just now"
          replyCount={replies.length}
          resolved={resolved}
          selected
          onSelect={() => undefined}
          onToggleResolved={() => setResolved((current) => !current)}
          onDelete={() => undefined}
        />
      </div>
    </SpatialCanvas>
  )
}

export const Discussion: Story = {
  render: () => <DiscussionDemo />,
}

export const SearchResults: Story = {
  render: () => (
    <SpatialCanvas>
      <SpatialCanvasSearchResults emptyMessage="No projects match">
        <SpatialCanvasSearchResult
          title="maximal-design-system"
          description="/workspace/packages/maximal-design-system"
          onSelect={() => undefined}
        />
        <SpatialCanvasSearchResult
          title="project-catalog"
          description="/workspace/packages/project-catalog"
          onSelect={() => undefined}
        />
      </SpatialCanvasSearchResults>
    </SpatialCanvas>
  ),
}

export const Cursors: Story = {
  render: () => (
    <SpatialCanvas>
      <SpatialCanvasViewport
        id="presence-cursor-states"
        camera={{ x: 80, y: 80, zoom: 1 }}
        tool="select"
        role="img"
        aria-label="Multiplayer cursor states"
      >
        <SpatialCanvasScene x={80} y={80} zoom={1}>
          <SpatialCanvasCursor
            x={0}
            y={0}
            color="var(--maximal-color-text-brand)"
          >
            You
          </SpatialCanvasCursor>
          <SpatialCanvasCursor
            x={260}
            y={24}
            color="var(--maximal-color-text-warning)"
            state="crosshair"
          >
            Planning agent
          </SpatialCanvasCursor>
          <SpatialCanvasCursor
            x={32}
            y={140}
            color="var(--maximal-color-text-success)"
            state="text"
          >
            Demo harness
          </SpatialCanvasCursor>
          <span
            style={{
              position: 'absolute',
              top: 'var(--spacer-6)',
              left: 'var(--width-sidebar-standard)',
              color: 'var(--maximal-color-text-danger)',
            }}
          >
            <SpatialCanvasCursorGlyph state="unavailable" />
          </span>
        </SpatialCanvasScene>
      </SpatialCanvasViewport>
    </SpatialCanvas>
  ),
}

function AttachedConnectorDemo() {
  const [position, setPosition] = useState({ x: 320, y: 100 })
  const drag = useRef<
    { x: number; y: number; originX: number; originY: number } | undefined
  >(undefined)

  const beginDrag = (event: PointerEvent<HTMLButtonElement>) => {
    drag.current = {
      x: event.clientX,
      y: event.clientY,
      originX: position.x,
      originY: position.y,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current === undefined) return
    setPosition({
      x: drag.current.originX + event.clientX - drag.current.x,
      y: drag.current.originY + event.clientY - drag.current.y,
    })
  }

  return (
    <SpatialCanvasSurface
      open
      embedded
      onOpenChange={() => undefined}
      title="Embedded project map"
      description="A spatial canvas constrained by its parent layout."
    >
      <SpatialCanvas>
        <SpatialCanvasViewport
          id="connector-demo-panel"
          camera={{ x: 180, y: 150, zoom: 1 }}
          tool="select"
          role="tabpanel"
          aria-label="Attached connector demonstration"
          onPointerMove={moveDrag}
          onPointerUp={() => {
            drag.current = undefined
          }}
          onPointerCancel={() => {
            drag.current = undefined
          }}
        >
          <SpatialCanvasScene x={180} y={150} zoom={1}>
            <SpatialCanvasConnectorLayer
              lines={[{
                id: 'responsive-line',
                x1: 208,
                y1: 32,
                x2: position.x,
                y2: position.y + 56,
              }]}
            />
            <SpatialCanvasProjectCard
              x={0}
              y={0}
              width={208}
              height={64}
              selected={false}
              kind="repository"
              title="maximal-design-system"
              description="/workspace/packages/maximal-design-system"
              meta="repository"
              onPointerDown={() => undefined}
              onDoubleClick={() => undefined}
            />
            <SpatialCanvasItem
              kind="sticky"
              label="Drag me — the connector stays attached"
              x={position.x}
              y={position.y}
              width={160}
              height={112}
              selected
              connectionMode
              onPointerDown={beginDrag}
            />
          </SpatialCanvasScene>
        </SpatialCanvasViewport>
      </SpatialCanvas>
    </SpatialCanvasSurface>
  )
}

export const AttachedConnector: Story = {
  render: () => <AttachedConnectorDemo />,
}
