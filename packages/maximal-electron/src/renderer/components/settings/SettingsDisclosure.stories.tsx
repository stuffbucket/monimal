import { Field, TextInput } from '@maximal/maximal-design-system/components';
import '@maximal/maximal-design-system/styles.css';
import type { Meta, StoryObj } from '@maximal/maximal-storybook';
import { expect, userEvent, within } from '@maximal/maximal-storybook/test';

import { ScrollArea } from '../controls/ScrollArea.js';

import {
  SettingsDisclosure,
  SettingsDisclosureList,
} from './SettingsDisclosure.js';
import { SettingsSection } from './SettingsPage.js';

function ProviderSettings() {
  return (
    <ScrollArea
      style={{ maxHeight: 'calc(var(--shell-control-lg) * 9)', paddingInline: 'var(--shell-space-4)' }}
    >
      <SettingsSection
        title="Provider configuration"
        description="Credentials and request options are retained while a provider is disabled."
      >
        <SettingsDisclosureList>
          <SettingsDisclosure
            title="Ollama hosted search"
            description="Search and fetch through ollama.com using an API key."
            meta="Enabled"
          >
            <TextInput
              description="Provided by the environment until you save an override."
              label="API key"
              onChange={() => undefined}
              type="password"
              value=""
            />
          </SettingsDisclosure>
          <SettingsDisclosure
            title="Brokered model search"
            description="Broker search through a remotely served model."
            meta="Enabled"
          >
            <TextInput
              label="Model"
              onChange={() => undefined}
              value="gpt-5.6-sol"
            />
          </SettingsDisclosure>
          <SettingsDisclosure
            title="DuckDuckGo fallback"
            description="No-key HTML search with direct HTTPS page fetching."
            meta="Disabled"
          >
            <Field
              description="One domain per line."
              label="Allowed domains"
              textareaProps={{
                onChange: () => undefined,
                rows: 4,
                value: '',
              }}
            />
          </SettingsDisclosure>
        </SettingsDisclosureList>
      </SettingsSection>
    </ScrollArea>
  );
}

const meta = {
  title: 'Deprecated/SettingsDisclosure',
  component: SettingsDisclosure,
  args: {
    title: 'Ollama hosted search',
    description: 'Search and fetch through ollama.com using an API key.',
    meta: 'Enabled',
    children: <span>Settings</span>,
  },
  render: () => <ProviderSettings />,
} satisfies Meta<typeof SettingsDisclosure>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ProviderList: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const ollama = canvas.getByText('Ollama hosted search').closest('summary');
    if (ollama === null) throw new Error('Ollama disclosure summary was not rendered');

    await userEvent.click(ollama);
    const input = canvas.getByLabelText('API key');
    await userEvent.tab();
    await expect(input).toHaveFocus();
    const group = input.closest<HTMLElement>('.maximal-text-input__group');
    if (group === null) throw new Error('TextInput group was not rendered');
    await expect(getComputedStyle(group).outlineStyle).toBe('solid');
    await expect(canvas.getAllByText('Enabled')).toHaveLength(2);
  },
};