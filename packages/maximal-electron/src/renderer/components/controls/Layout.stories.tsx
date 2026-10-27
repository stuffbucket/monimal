import { FolderOpen } from 'lucide-react';
import { useState } from 'react';
import { expect, within } from '@maximal/maximal-storybook/test';
import type { Meta, StoryObj } from '@maximal/maximal-storybook';

import { Button } from './Button.js';
import {
  Banner,
  EmptyState,
  Note,
  ViewModeSwitch,
  type ViewMode,
} from './Layout.js';

/** The host's half of the status contract. */
const HOST_CSS = `
  [data-status='running'] { --shell-status: var(--maximal-color-text-brand); --shell-status-muted: var(--maximal-color-bg-selected); }
  [data-status='blocked'] { --shell-status: var(--maximal-color-text-warning); --shell-status-muted: var(--maximal-color-bg-warning-secondary); }
  [data-status='done'] { --shell-status: var(--maximal-color-text-success); --shell-status-muted: var(--maximal-color-bg-success-secondary); }
  [data-status='failed'] { --shell-status: var(--maximal-color-text-danger); --shell-status-muted: var(--maximal-color-bg-danger-secondary); }
`;

function HostStyles() {
  return <style>{HOST_CSS}</style>;
}

/** A token's computed value, resolved rather than transcribed. */
function resolveToken(root: HTMLElement, token: string): string {
  const probe = document.createElement('span');
  probe.style.color = `var(${token})`;
  root.append(probe);
  const value = getComputedStyle(probe).color;
  probe.remove();
  return value;
}

const meta = {
  title: 'Deprecated/Banner',
  component: Banner,
  args: { children: 'An update is available.', status: undefined },
  argTypes: {
    status: {
      description:
        'Reaches the markup as `data-status`. The shipped stylesheet maps no value of it — a status vocabulary is the host\'s — so it draws the same neutral notice whatever you pass, until a host rule sets `--shell-status` and `--shell-status-muted`.',
      control: 'inline-radio',
      options: [undefined, 'running', 'blocked', 'done', 'failed'],
    },
    children: { control: 'text' },
    action: { table: { disable: true } },
  },
  render: (args) => (
    <div style={{ width: 560 }}>
      <Banner {...args} />
    </div>
  ),
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The usual occupant of `ShellLayout`'s `top` slot: something addressing the
 * whole window rather than one panel.
 */
export const Default: Story = {};

/**
 * A dismissible notice carrying `blocked`. The amber comes from `controls.css`,
 * not the package: switch the Stylesheet toolbar to Package and it goes.
 */
export const Warning: Story = {
  args: {
    status: 'blocked',
    children: 'No local model is running.',
    onDismiss: () => undefined,
  },
};

/** The same shape with an action, and the same caveat about the colour. */
export const Failed: Story = {
  args: {
    status: 'failed',
    children: 'The last save failed.',
    action: <Button size="sm">Retry</Button>,
  },
};

/* -------------------------------------------------------------- the others */

/**
 * The same states with the host rule behind them, on both components that carry
 * one. The `play` resolves each token rather than transcribing it, so a palette
 * change cannot leave it passing against a colour nothing draws.
 */
export const HostMapping: StoryObj = {
  name: 'Host mapping',
  render: () => (
    <div style={{ width: 560, display: 'grid', gap: 'var(--space-3)' }}>
      <HostStyles />
      <Banner status="done" testId="done-banner">
        Synchronization completed.
      </Banner>
      <Banner status="failed" testId="mapped-banner">
        The last save failed.
      </Banner>
      <Note status="done">Done</Note>
      <Note status="failed">Failed</Note>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const danger = resolveToken(canvasElement, '--maximal-color-text-danger');
    const success = resolveToken(canvasElement, '--maximal-color-text-success');

    await expect(danger).not.toBe('');
    await expect(danger).not.toBe(success);

    // The notice takes the mapped text colour and fill.
    const doneBanner = getComputedStyle(canvas.getByTestId('done-banner'));
    const banner = getComputedStyle(canvas.getByTestId('mapped-banner'));
    await expect(banner.color).toBe(danger);
    await expect(doneBanner.backgroundColor).not.toBe(banner.backgroundColor);

    // And the notes part according to their status.
    const done = getComputedStyle(canvas.getByText('Done'));
    const failed = getComputedStyle(canvas.getByText('Failed'));
    await expect(done.color).toBe(success);
    await expect(failed.color).toBe(danger);
  },
};

export const Empty: StoryObj = {
  name: 'EmptyState',
  render: () => (
    <div
      style={{
        width: 420,
        height: 160,
        display: 'grid',
        border: '1px solid var(--maximal-color-border-default)',
      }}
    >
      <EmptyState icon={FolderOpen} message="Nothing here yet." />
    </div>
  ),
};

export const ModeSwitch: StoryObj = {
  name: 'ViewModeSwitch',
  render: function ModeSwitchRender() {
    const [mode, setMode] = useState<ViewMode>('grid');
    return <ViewModeSwitch mode={mode} onChange={setMode} />;
  },
};

export const Notes: StoryObj = {
  name: 'Note',
  render: () => (
    <div style={{ display: 'grid', gap: 12, maxWidth: 420 }}>
      <Note>Point OpenAI-compatible clients at this address.</Note>
      <Note status="blocked" live="assertive">
        Could not reach the proxy. Check that it is running.
      </Note>
      <Note status="running" live="polite">
        Signing in…
      </Note>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // The failing note interrupts; the progress note waits. Passing the intent
    // rather than the attributes is the reason this is a component: the client
    // that hand-rolled it set `role="alert"` on every error and `aria-live` on
    // only half the polite ones.
    await expect(canvas.getByRole('alert')).toHaveTextContent('Could not reach the proxy');
    await expect(canvas.getByText('Signing in…')).toHaveAttribute('aria-live', 'polite');
  },
};
