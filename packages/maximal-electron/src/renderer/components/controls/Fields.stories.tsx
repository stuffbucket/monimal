import { useState } from 'react';
import type { Meta, StoryObj } from '@maximal/maximal-storybook';

import {
  Select,
  Switch,
  Textarea,
} from './Fields.js';

const APPROVAL = [
  { value: 'writes' as const, label: 'Anything that changes files' },
  { value: 'all' as const, label: 'Every tool' },
  { value: 'none' as const, label: 'Never ask' },
];

const meta = {
  title: 'Deprecated/FormField',
  component: Switch,
  args: {
    label: 'Dock badge',
    checked: true,
    onChange: () => undefined,
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Every remaining field control in one place. */
export const AllControls: StoryObj = {
  name: 'All controls',
  render: function AllControlsStory() {
    const [long, setLong] = useState('');
    const [choice, setChoice] = useState<'writes' | 'all' | 'none'>('writes');
    const [on, setOn] = useState(true);

    return (
      <div style={{ width: 380, display: 'grid', gap: 'var(--space-4)' }}>
        <Textarea
          aria-label="Prompt"
          value={long}
          onChange={setLong}
          placeholder="Ask anything…"
        />

        <Select
          aria-label="Ask before running"
          value={choice}
          onChange={setChoice}
          options={APPROVAL}
        />

        <Select
          aria-label="Disabled"
          value={choice}
          onChange={setChoice}
          options={APPROVAL}
          disabled
        />

        <Switch label="Dock badge" checked={on} onChange={setOn} />
        <Switch
          label="Menu bar only"
          layout="spread"
          checked={on}
          onChange={setOn}
        />
      </div>
    );
  },
};
