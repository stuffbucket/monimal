import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'

import '@maximal/maximal-design-system/styles.css'
import { ContextMenu } from '@maximal/maximal-design-system/components'

const meta = {
  title: 'Design System/Components/ContextMenu',
  component: ContextMenu,
  globals: { shell: 'design-system' },
  parameters: {
    docs: {
      story: { inline: false, height: '220px' },
    },
  },
} satisfies Meta<typeof ContextMenu>

export default meta
type Story = StoryObj<typeof meta>

const surface = (
  <div
    aria-label="Context menu target"
    role="button"
    tabIndex={0}
    style={{
      border: 'var(--border-width-thin) solid var(--maximal-color-border-default)',
      borderRadius: 'var(--radius-large)',
      padding: 'var(--spacer-5)',
    }}
  >
    Right-click this surface
  </div>
)

export const Default: Story = {
  parameters: {
    docs: { story: { inline: true } },
  },
  args: {
    children: surface,
    items: [
      { label: 'Open' },
      { label: 'Duplicate' },
      { label: 'Delete' },
    ],
  },
  play: async ({ canvasElement }) => {
    const target = within(canvasElement).getByRole('button', { name: 'Context menu target' })

    await userEvent.pointer({ keys: '[MouseRight]', target })
    const body = within(canvasElement.ownerDocument.body)
    const open = await body.findByRole('menuitem', { name: 'Open' })
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(open).toHaveFocus())
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => {
      expect(body.getByRole('menuitem', { name: 'Duplicate' })).toHaveFocus()
    })
  },
}

export const Open: Story = {
  args: {
    children: surface,
    defaultOpen: true,
    items: [
      { label: 'Open' },
      { label: 'Duplicate' },
      { label: 'Delete' },
    ],
  },
}

export const DisabledItem: Story = {
  args: {
    children: surface,
    defaultOpen: true,
    items: [
      { label: 'Cut' },
      { label: 'Copy' },
      { label: 'Paste', disabled: true },
    ],
  },
}

export const ContentVariations: Story = {
  args: {
    children: surface,
    defaultOpen: true,
    items: [
      { label: 'Plain text' },
      {
        label: (
          <span style={{ display: 'flex', gap: 'var(--spacer-3)' }}>
            With shortcut
            <span style={{ color: 'var(--maximal-color-text-secondary)' }}>⌘K</span>
          </span>
        ),
      },
    ],
  },
}
