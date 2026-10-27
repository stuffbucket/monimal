import { readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import * as componentSubpath from '@maximal/maximal-design-system/components'
import * as compositionSubpath from '@maximal/maximal-design-system/compositions'
import * as iconSubpath from '@maximal/maximal-design-system/icons'
import * as primitiveSubpath from '@maximal/maximal-design-system/primitives'
import * as utilitySubpath from '@maximal/maximal-design-system/utilities'

import * as packageRoot from '../index'
import * as componentBarrel from './index'

const standalonePrimitives = [
  'Avatar',
  'Button',
  'Checkbox',
  'Icon',
  'Radio',
  'Separator',
  'StatusChip',
  'Switch',
  'Tab',
] as const

const interactivePrimitives = [
  'Button',
  'Checkbox',
  'Radio',
  'Switch',
  'Tab',
] as const

const standaloneComponents = [
  'Accordion',
  'AlertDialog',
  'Autocomplete',
  'Callout',
  'Card',
  'Collapsible',
  'Combobox',
  'ContextMenu',
  'CopyButton',
  'Dialog',
  'Field',
  'Fieldset',
  'Menu',
  'Menubar',
  'NumberInput',
  'Popover',
  'RadioGroup',
  'ScrollArea',
  'Scrollbar',
  'Select',
  'Slider',
  'SpatialCanvas',
  'Tabs',
  'TextInput',
  'Toast',
  'ToggleGroup',
  'Toolbar',
  'Tooltip',
  'UnitValueInput',
] as const

const interactiveComponents = [
  'Accordion',
  'AlertDialog',
  'Autocomplete',
  'Callout',
  'Card',
  'Collapsible',
  'Combobox',
  'ContextMenu',
  'CopyButton',
  'Dialog',
  'Field',
  'Menu',
  'Menubar',
  'NumberInput',
  'Popover',
  'RadioGroup',
  'ScrollArea',
  'Scrollbar',
  'Select',
  'Slider',
  'SpatialCanvas',
  'Tabs',
  'TextInput',
  'Toast',
  'ToggleGroup',
  'Toolbar',
  'Tooltip',
  'UnitValueInput',
] as const

const workspaceShellStory = 'Design System/Compositions/Workspace Shell'
const iconStory = 'Design System/Foundations/Icons'
const spatialCanvasStory = 'Design System/Components/SpatialCanvas'

const publicRuntimeCatalog: Record<string, string | null> = {
  Accordion: 'Design System/Components/Accordion',
  AiIcon: iconStory,
  AlertDialog: 'Design System/Components/AlertDialog',
  Autocomplete: 'Design System/Components/Autocomplete',
  Avatar: 'Design System/Primitives/Avatar',
  BellIcon: iconStory,
  Button: 'Design System/Primitives/Button',
  Callout: 'Design System/Components/Callout',
  CanvasInspectorSections: workspaceShellStory,
  CanvasToolbar: workspaceShellStory,
  Card: 'Design System/Components/Card',
  Checkbox: 'Design System/Primitives/Checkbox',
  ChevronDownIcon: iconStory,
  CloseIcon: iconStory,
  CodeIcon: iconStory,
  CollaboratorPopover: workspaceShellStory,
  CommandIcon: iconStory,
  CommentIcon: iconStory,
  Collapsible: 'Design System/Components/Collapsible',
  Combobox: 'Design System/Components/Combobox',
  CompactControlCluster: workspaceShellStory,
  CompactControlGroup: workspaceShellStory,
  CompactProjectCluster: workspaceShellStory,
  ContextMenu: 'Design System/Components/ContextMenu',
  ControlButton: 'Design System/Primitives/Button',
  CopyButton: 'Design System/Components/CopyButton',
  DesignIcon: iconStory,
  Dialog: 'Design System/Components/Dialog',
  EdgeResizer: workspaceShellStory,
  EyeIcon: iconStory,
  Field: 'Design System/Components/Field',
  Fieldset: 'Design System/Components/Fieldset',
  FolderIcon: iconStory,
  GridIcon: iconStory,
  HandIcon: iconStory,
  HelpIcon: iconStory,
  HomeIcon: iconStory,
  Icon: 'Design System/Primitives/Icon',
  IconButton: 'Design System/Primitives/Button',
  InspectorPanel: 'Design System/Components/InspectorPanel',
  MaximalMarkIcon: iconStory,
  MaximizeIcon: iconStory,
  Menu: 'Design System/Components/Menu',
  MenuCheckboxItem: 'Design System/Components/Menu',
  MenuFooter: 'Design System/Components/Menu',
  MenuGroup: 'Design System/Components/Menu',
  MenuItem: 'Design System/Components/Menu',
  MenuItemContent: 'Design System/Components/Menu',
  MenuRadioGroup: 'Design System/Components/Menu',
  MenuRadioItem: 'Design System/Components/Menu',
  MenuRoot: 'Design System/Components/Menu',
  MenuSeparator: 'Design System/Components/Menu',
  MenuSubmenu: 'Design System/Components/Menu',
  Menubar: 'Design System/Components/Menubar',
  MinimizeIcon: iconStory,
  MoveIcon: iconStory,
  NumberInput: 'Design System/Components/NumberInput',
  PageControls: workspaceShellStory,
  PenIcon: iconStory,
  PersonIcon: iconStory,
  PlayIcon: iconStory,
  Popover: 'Design System/Components/Popover',
  PlusIcon: iconStory,
  Property: 'Design System/Components/PropertyList',
  PropertyList: 'Design System/Components/PropertyList',
  ProjectDetails: workspaceShellStory,
  ProjectNavigation: workspaceShellStory,
  Radio: 'Design System/Primitives/Radio',
  RadioGroup: 'Design System/Components/RadioGroup',
  ScrollArea: 'Design System/Components/ScrollArea',
  Scrollbar: 'Design System/Components/Scrollbar',
  SearchIcon: iconStory,
  Select: 'Design System/Components/Select',
  Separator: 'Design System/Primitives/Separator',
  SectionIcon: iconStory,
  SettingsIcon: iconStory,
  ShellStatusControls: workspaceShellStory,
  Sidebar: workspaceShellStory,
  SidebarIcon: iconStory,
  SidebarSection: workspaceShellStory,
  SidebarSectionSplit: workspaceShellStory,
  Slider: 'Design System/Components/Slider',
  SpatialCanvas: spatialCanvasStory,
  SpatialCanvasAvatar: spatialCanvasStory,
  SpatialCanvasCommentAnchor: spatialCanvasStory,
  SpatialCanvasCommentComposer: spatialCanvasStory,
  SpatialCanvasCommentCursor: spatialCanvasStory,
  SpatialCanvasCommentPin: spatialCanvasStory,
  SpatialCanvasCommentThread: spatialCanvasStory,
  SpatialCanvasCommentThreadCard: spatialCanvasStory,
  SpatialCanvasConnectorLayer: spatialCanvasStory,
  SpatialCanvasControlGroup: spatialCanvasStory,
  SpatialCanvasCorner: spatialCanvasStory,
  SpatialCanvasCursor: spatialCanvasStory,
  SpatialCanvasCursorGlyph: spatialCanvasStory,
  SpatialCanvasFloatingPanel: spatialCanvasStory,
  SpatialCanvasHeaderAction: spatialCanvasStory,
  SpatialCanvasItem: spatialCanvasStory,
  SpatialCanvasMarquee: spatialCanvasStory,
  SpatialCanvasPages: spatialCanvasStory,
  SpatialCanvasPanelHeader: spatialCanvasStory,
  SpatialCanvasPresence: spatialCanvasStory,
  SpatialCanvasProjectCard: spatialCanvasStory,
  SpatialCanvasScene: spatialCanvasStory,
  SpatialCanvasSearchResult: spatialCanvasStory,
  SpatialCanvasSearchResults: spatialCanvasStory,
  SpatialCanvasSidePanel: spatialCanvasStory,
  SpatialCanvasSurface: spatialCanvasStory,
  SpatialCanvasToolButton: spatialCanvasStory,
  SpatialCanvasTopBar: spatialCanvasStory,
  SpatialCanvasViewport: spatialCanvasStory,
  SpatialCanvasZoomControls: spatialCanvasStory,
  ShapesIcon: iconStory,
  StampIcon: iconStory,
  StickyIcon: iconStory,
  StatusChip: 'Design System/Primitives/StatusChip',
  SubmenuIndicator: 'Design System/Components/ContextMenu',
  SurfaceCanvasCluster: workspaceShellStory,
  Switch: 'Design System/Primitives/Switch',
  Tab: 'Design System/Primitives/Tab',
  TabBar: workspaceShellStory,
  TabSearch: workspaceShellStory,
  Tabs: 'Design System/Components/Tabs',
  TableIcon: iconStory,
  Terminal: workspaceShellStory,
  TextIcon: iconStory,
  TextInput: 'Design System/Components/TextInput',
  ToastProvider: 'Design System/Components/Toast',
  ToastViewport: 'Design System/Components/Toast',
  ToggleButton: 'Design System/Primitives/Button',
  ToggleGroup: 'Design System/Components/ToggleGroup',
  ToggleSidebar: workspaceShellStory,
  Toolbar: 'Design System/Components/Toolbar',
  ToolbarButton: 'Design System/Components/Toolbar',
  ToolbarGroup: 'Design System/Components/Toolbar',
  Tooltip: 'Design System/Components/Tooltip',
  UnitValueInput: 'Design System/Components/UnitValueInput',
  WindowControls: workspaceShellStory,
  WidgetIcon: iconStory,
  WorkspaceShell: workspaceShellStory,
  WorkspaceShellSpike: workspaceShellStory,
  ZoomMenu: workspaceShellStory,
  createToastManager: null,
  useToastManager: null,
}

describe('component stories', () => {
  const storyRoot = new URL('../../stories/', import.meta.url)
  const storyFiles = readdirSync(storyRoot, {
    encoding: 'utf8',
    recursive: true,
  }).filter((file) => file.endsWith('.stories.tsx'))
  const stories = storyFiles.map((file) => ({
    file,
    source: readFileSync(new URL(file, storyRoot), 'utf8'),
  }))

  it.each(standalonePrimitives)('%s owns a state-complete primitive Storybook entry', (primitive) => {
    const storyFile = storyFiles.find(
      (file) =>
        file.startsWith('primitives/')
        && file.split('/').at(-1) === `${primitive}.stories.tsx`,
    )

    expect(storyFile).toBeDefined()
    if (storyFile === undefined) throw new Error(`Missing ${primitive} stories`)

    const story = readFileSync(new URL(storyFile, storyRoot), 'utf8')
    expect(story).toContain(`title: 'Design System/Primitives/${primitive}'`)
    expect(story.match(/^export const \w+:/gm)?.length ?? 0).toBeGreaterThan(1)
  })

  it.each(standaloneComponents)('%s owns a state-complete component Storybook entry', (component) => {
    const storyFile = storyFiles.find(
      (file) =>
        file.startsWith('components/')
        && file.split('/').at(-1) === `${component}.stories.tsx`,
    )

    expect(storyFile).toBeDefined()
    if (storyFile === undefined) throw new Error(`Missing ${component} stories`)

    const story = readFileSync(new URL(storyFile, storyRoot), 'utf8')
    expect(story).toContain(`title: 'Design System/Components/${component}'`)
    expect(story.match(/^export const \w+:/gm)?.length ?? 0).toBeGreaterThan(1)
  })

  it.each([...interactivePrimitives, ...interactiveComponents])(
    '%s owns executable interaction evidence',
    (component) => {
      const story = stories.find(
        ({ file }) => file.split('/').at(-1) === `${component}.stories.tsx`,
      )

      expect(story, `Missing ${component} stories`).toBeDefined()
      expect(
        story?.source,
        `${component} needs a Storybook play function`,
      ).toMatch(/\bplay:\s*async\b/)
    },
  )

  it('classifies every public runtime UI export and links it to owned evidence', () => {
    const runtimeExports = [
      ...Object.entries(componentSubpath),
      ...Object.entries(compositionSubpath),
      ...Object.entries(iconSubpath),
      ...Object.entries(primitiveSubpath),
    ]
      .filter(
        ([, value]) =>
          typeof value === 'function'
          || (typeof value === 'object' && value !== null && '$$typeof' in value),
      )
      .map(([name]) => name)
      .sort()

    expect(runtimeExports).toEqual(Object.keys(publicRuntimeCatalog).sort())

    const storyTitles = stories.flatMap(({ source }) =>
      [...source.matchAll(/title: '([^']+)'/g)].map((match) => match[1]),
    )
    expect(new Set(storyTitles).size).toBe(storyTitles.length)

    for (const [name, owner] of Object.entries(publicRuntimeCatalog)) {
      if (owner === null) continue
      expect(
        storyTitles,
        `${name} must link to an existing Storybook entry`,
      ).toContain(owner)
    }
  })

  it('does not retain grouped component showcases', () => {
    for (const file of [
      'FormControls.stories.tsx',
      'NavigationControls.stories.tsx',
      'Overlays.stories.tsx',
      'Surfaces.stories.tsx',
    ]) {
      expect(storyFiles.some((storyFile) => storyFile.endsWith(file))).toBe(false)
    }
  })

  it('re-exports every component barrel symbol from the package root', () => {
    expect(Object.hasOwn(componentBarrel, 'ToastProvider')).toBe(true)
    expect(Object.hasOwn(componentBarrel, 'ToastViewport')).toBe(true)

    for (const [exportName, component] of Object.entries(componentBarrel)) {
      expect(
        Reflect.get(packageRoot, exportName),
        `${exportName} must retain its package-root export`,
      ).toBe(component)
      expect(
        Reflect.get(componentSubpath, exportName),
        `${exportName} must retain its components-subpath export`,
      ).toBe(component)
    }
  })

  it('publishes the component barrel as a package subpath', () => {
    const manifest = readFileSync(
      new URL('../../package.json', import.meta.url),
      'utf8',
    )

    expect(manifest)
      .toContain('"./components": "./src/components/index.ts"')
    expect(manifest)
      .toContain('"./compositions": "./src/compositions/index.ts"')
    expect(manifest)
      .toContain('"./primitives": "./src/primitives/index.ts"')
    expect(manifest)
      .toContain('"./utilities": "./src/utilities/index.ts"')
  })

  it('keeps runtime categories out of the component barrel', () => {
    expect(Object.hasOwn(componentBarrel, 'CANVAS_ZOOM')).toBe(false)
    expect(utilitySubpath).toHaveProperty('CANVAS_ZOOM')
    expect(primitiveSubpath).toHaveProperty('Button')
    expect(compositionSubpath).toHaveProperty('WorkspaceShell')

    for (const category of [
      compositionSubpath,
      primitiveSubpath,
      utilitySubpath,
    ]) {
      for (const [exportName, exported] of Object.entries(category)) {
        expect(
          Reflect.get(packageRoot, exportName),
          `${exportName} must retain its package-root export`,
        ).toBe(exported)
      }
    }
  })
})
