import type { Meta, StoryObj } from '@maximal/maximal-storybook'
import { useMemo, useState, type ReactElement } from 'react'

import { ICON_SETS, type IconSetName } from '@maximal/maximal-design-system/icons'
import compactRaw from '../../../src/icons/compact/icons.sheet.svg?raw'
import compactSource from '../../../src/icons/compact/icons.sheet.svg?url'
import prominentRaw from '../../../src/icons/prominent/icons.sheet.svg?raw'
import prominentSource from '../../../src/icons/prominent/icons.sheet.svg?url'
import endpointRaw from '../../../src/icons/stroke-endpoints/icons.sheet.svg?raw'
import endpointSource from '../../../src/icons/stroke-endpoints/icons.sheet.svg?url'
import '../foundation-reference.css'
import './icons.css'

const SOURCES: Record<IconSetName, string> = {
  compact: compactSource,
  prominent: prominentSource,
  'stroke-endpoints': endpointSource,
}

const RAW_SHEETS: Record<IconSetName, string> = {
  compact: compactRaw,
  prominent: prominentRaw,
  'stroke-endpoints': endpointRaw,
}

const LABELS: Record<IconSetName, string> = {
  compact: 'Compact icons',
  prominent: 'Prominent icons',
  'stroke-endpoints': 'Stroke endpoints',
}

const COMPONENT_EXPORTS: Readonly<Record<string, string>> = {
  'icon.16.ai': 'AiIcon',
  'icon.16.close': 'CloseIcon',
  'icon.16.design': 'DesignIcon',
  'icon.16.folder': 'FolderIcon',
  'icon.16.person': 'PersonIcon',
  'icon.16.rectangle': 'MaximizeIcon',
  'icon.16.stamp': 'StampIcon',
  'icon.16.widget': 'WidgetIcon',
  'icon.24.chevron.down': 'ChevronDownIcon',
  'icon.24.code-block.small': 'CodeIcon',
  'icon.24.command': 'CommandIcon',
  'icon.24.comment': 'CommentIcon',
  'icon.24.eye.small': 'EyeIcon',
  'icon.24.grid': 'GridIcon',
  'icon.24.hand': 'HandIcon',
  'icon.24.help': 'HelpIcon',
  'icon.24.home.small': 'HomeIcon',
  'icon.24.minus.small': 'MinimizeIcon',
  'icon.24.move': 'MoveIcon',
  'icon.24.notification.bell.small': 'BellIcon',
  'icon.24.pen': 'PenIcon',
  'icon.24.play.small': 'PlayIcon',
  'icon.24.plus.small': 'PlusIcon',
  'icon.24.search.small': 'SearchIcon',
  'icon.24.section': 'SectionIcon',
  'icon.24.settings': 'SettingsIcon',
  'icon.24.shapes': 'ShapesIcon',
  'icon.24.sidebar.closed': 'SidebarIcon',
  'icon.24.sticky': 'StickyIcon',
  'icon.24.table': 'TableIcon',
  'icon.24.text.small': 'TextIcon',
}

const ZOOM_LEVELS = [25, 50, 100] as const
type Zoom = typeof ZOOM_LEVELS[number]

const PREVIEW_SCALES = [1, 1.5, 2] as const
type PreviewScale = typeof PREVIEW_SCALES[number]

type ViewMode = 'grid' | 'sheet'

interface ParsedIcon {
  id: string
  shortName: string
  category: string
  canvas: number
  viewW: number
  viewH: number
  viewBox: string
  markup: string
  componentName: string | undefined
}

function parseIconSheet(svg: string, defaultCanvas: number): readonly ParsedIcon[] {
  const regex = /<g\s+[^>]*id="(icon\.[^"]+)"[^>]*>/g
  const matches = [...svg.matchAll(regex)]
  const icons: ParsedIcon[] = []

  for (const match of matches) {
    const id = match[1]
    if (id === undefined) continue
    const start = match.index + match[0].length
    let depth = 1
    let pos = start
    const tagRe = /<\/?g\b[^>]*>/g
    tagRe.lastIndex = start
    let tagMatch: RegExpExecArray | null
    while (depth > 0 && (tagMatch = tagRe.exec(svg)) !== null) {
      if (tagMatch[0].startsWith('</')) depth--
      else if (!tagMatch[0].endsWith('/>')) depth++
      if (depth === 0) pos = tagMatch.index
    }

    const cleaned = svg
      .slice(start, pos)
      .replace(/<rect\b[^>]*stroke-dasharray=[^>]*\/>/g, '')
      .replace(/\sclip-path="url\([^"]+\)"/g, '')

    let minX = Number.POSITIVE_INFINITY
    let maxX = Number.NEGATIVE_INFINITY
    let minY = Number.POSITIVE_INFINITY
    let maxY = Number.NEGATIVE_INFINITY
    const addX = (x: number) => {
      if (!Number.isFinite(x)) return
      if (x < minX) minX = x
      if (x > maxX) maxX = x
    }
    const addY = (y: number) => {
      if (!Number.isFinite(y)) return
      if (y < minY) minY = y
      if (y > maxY) maxY = y
    }

    for (const dm of cleaned.matchAll(/\bd="([^"]+)"/g)) {
      const pathData = dm[1]
      if (pathData === undefined) continue
      const tokens = pathData.match(/[a-zA-Z]|-?\d+(?:\.\d+)?/g) ?? []
      let cmd = ''
      let index = 0
      while (index < tokens.length) {
        const token = tokens[index]
        if (token !== undefined && /^[a-zA-Z]$/.test(token)) {
          cmd = token
          index++
          continue
        }
        if (cmd === 'M' || cmd === 'L' || cmd === 'T') {
          addX(Number(tokens[index++]))
          addY(Number(tokens[index++]))
        } else if (cmd === 'H') {
          addX(Number(tokens[index++]))
        } else if (cmd === 'V') {
          addY(Number(tokens[index++]))
        } else if (cmd === 'C') {
          addX(Number(tokens[index++]))
          addY(Number(tokens[index++]))
          addX(Number(tokens[index++]))
          addY(Number(tokens[index++]))
          addX(Number(tokens[index++]))
          addY(Number(tokens[index++]))
        } else if (cmd === 'S' || cmd === 'Q') {
          addX(Number(tokens[index++]))
          addY(Number(tokens[index++]))
          addX(Number(tokens[index++]))
          addY(Number(tokens[index++]))
        } else if (cmd === 'A') {
          index += 5
          addX(Number(tokens[index++]))
          addY(Number(tokens[index++]))
        } else {
          index++
        }
      }
    }

    for (const rm of cleaned.matchAll(
      /<rect\b[^>]*\bx="(-?\d+(?:\.\d+)?)"[^>]*\by="(-?\d+(?:\.\d+)?)"[^>]*\bwidth="(-?\d+(?:\.\d+)?)"[^>]*\bheight="(-?\d+(?:\.\d+)?)"/g,
    )) {
      const x = Number(rm[1])
      const y = Number(rm[2])
      const w = Number(rm[3])
      const h = Number(rm[4])
      addX(x)
      addX(x + w)
      addY(y)
      addY(y + h)
    }

    for (const cm of cleaned.matchAll(
      /<circle\b[^>]*\bcx="(-?\d+(?:\.\d+)?)"[^>]*\bcy="(-?\d+(?:\.\d+)?)"[^>]*\br="(-?\d+(?:\.\d+)?)"/g,
    )) {
      const cx = Number(cm[1])
      const cy = Number(cm[2])
      const r = Number(cm[3])
      addX(cx - r)
      addX(cx + r)
      addY(cy - r)
      addY(cy + r)
    }

    const baseSize = id.startsWith('icon.16.') ? 16 : defaultCanvas
    const spanW = maxX - minX
    const spanH = maxY - minY
    const viewW = Math.max(baseSize, Math.ceil(spanW + 4))
    const viewH = Math.max(baseSize, Math.ceil(spanH + 4))
    const cx = (minX + maxX) / 2
    const cy = (minY + maxY) / 2
    const vx = Math.round(cx - viewW / 2)
    const vy = Math.round(cy - viewH / 2)

    const shortName = id.replace(/^icon\.(?:16\.stroke|16|24)\./, '')
    const category = shortName.split('.')[0] ?? 'general'
    const markup = cleaned
      .replace(/fill="black"/g, 'fill="currentColor"')
      .replace(/stroke="black"/g, 'stroke="currentColor"')

    icons.push({
      id,
      shortName,
      category,
      canvas: baseSize,
      viewW,
      viewH,
      viewBox: `${String(vx)} ${String(vy)} ${String(viewW)} ${String(viewH)}`,
      markup,
      componentName: COMPONENT_EXPORTS[id],
    })
  }

  return icons
}

function IconSheet({ setName }: { setName: IconSetName }): ReactElement {
  const [mode, setMode] = useState<ViewMode>('grid')
  const [query, setQuery] = useState('')
  const [scale, setScale] = useState<PreviewScale>(1.5)
  const [zoom, setZoom] = useState<Zoom>(50)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const set = ICON_SETS[setName]

  const icons = useMemo(
    () => parseIconSheet(RAW_SHEETS[setName], set.canvas),
    [set.canvas, setName],
  )

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase()
    if (trimmed === '') return icons
    return icons.filter(
      (icon) =>
        icon.id.toLowerCase().includes(trimmed)
        || icon.shortName.toLowerCase().includes(trimmed)
        || (icon.componentName?.toLowerCase().includes(trimmed) ?? false),
    )
  }, [icons, query])

  const handleCopy = (value: string) => {
    void navigator.clipboard?.writeText(value)
    setCopiedId(value)
  }

  return (
    <main className="icon-catalog">
      <header className="icon-catalog__header">
        <div>
          <p>Foundations / Icons</p>
          <h1>{LABELS[setName]}</h1>
          <span>
            {set.count} icons · {set.canvas}px canvas · <code>{set.namespaces.join(', ')}</code>
          </span>
        </div>
        <div className="icon-catalog__controls">
          <div className="icon-catalog__segmented" role="group" aria-label="Catalog view">
            <button
              aria-pressed={mode === 'grid'}
              onClick={() => setMode('grid')}
              type="button"
            >
              Contact sheet
            </button>
            <button
              aria-pressed={mode === 'sheet'}
              onClick={() => setMode('sheet')}
              type="button"
            >
              Source SVG
            </button>
          </div>
          {mode === 'grid' ? (
            <div className="icon-catalog__segmented" role="group" aria-label="Glyph scale">
              {PREVIEW_SCALES.map((itemScale) => (
                <button
                  aria-pressed={scale === itemScale}
                  key={itemScale}
                  onClick={() => setScale(itemScale)}
                  type="button"
                >
                  {itemScale}×
                </button>
              ))}
            </div>
          ) : (
            <div className="icon-catalog__zoom" role="group" aria-label="Preview zoom">
              {ZOOM_LEVELS.map((level) => (
                <button
                  aria-pressed={zoom === level}
                  key={level}
                  onClick={() => setZoom(level)}
                  type="button"
                >
                  {level}%
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      {mode === 'grid' ? (
        <>
          <div className="icon-catalog__toolbar">
            <input
              aria-label={`Search ${LABELS[setName].toLowerCase()}`}
              className="icon-catalog__search"
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Filter ${String(icons.length)} icons by name, ID, or component…`}
              type="search"
              value={query}
            />
            <span className="icon-catalog__status">
              Showing {filtered.length} of {icons.length}
              {copiedId === null ? ' · Click any tile to copy its ID' : ` · Copied ${copiedId}`}
            </span>
          </div>

          <div
            aria-label={`${LABELS[setName]} contact sheet`}
            className="icon-catalog__grid"
            role="list"
          >
            {filtered.map((icon) => {
              const copied = copiedId === icon.id
              return (
                <button
                  aria-label={`${icon.id}${icon.componentName === undefined ? '' : ` (${icon.componentName})`}`}
                  className="icon-catalog__tile"
                  data-copied={copied ? '' : undefined}
                  key={icon.id}
                  onClick={() => handleCopy(icon.id)}
                  title={`Click to copy ${icon.id}`}
                  type="button"
                >
                  <span className="icon-catalog__glyph-stage">
                    <svg
                      aria-hidden="true"
                      dangerouslySetInnerHTML={{ __html: icon.markup }}
                      fill="none"
                      height={Math.round(icon.viewH * scale)}
                      viewBox={icon.viewBox}
                      width={Math.round(icon.viewW * scale)}
                    />
                  </span>
                  <span className="icon-catalog__tile-meta">
                    <strong className="icon-catalog__tile-name">{icon.shortName}</strong>
                    <code className="icon-catalog__tile-id">
                      {copied ? 'Copied!' : (icon.componentName ?? icon.id)}
                    </code>
                  </span>
                </button>
              )
            })}
          </div>
        </>
      ) : (
        <div
          aria-label={`${LABELS[setName]} reference sheet viewport`}
          className="icon-catalog__viewport"
          role="region"
          tabIndex={0}
        >
          <img
            alt={`${LABELS[setName]} reference sheet`}
            draggable="false"
            src={SOURCES[setName]}
            style={{ width: `${String((set.width * zoom) / 100)}px` }}
          />
        </div>
      )}
    </main>
  )
}

const meta = {
  title: 'Design System/Foundations/Icons',
  globals: { shell: 'design-system' },
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Compact16: Story = { render: () => <IconSheet setName="compact" /> }
export const Prominent24: Story = { render: () => <IconSheet setName="prominent" /> }
export const StrokeEndpoints: Story = { render: () => <IconSheet setName="stroke-endpoints" /> }
