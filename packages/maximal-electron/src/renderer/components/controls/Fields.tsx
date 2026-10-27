import * as Tooltip from '@radix-ui/react-tooltip';
import { type ReactNode } from 'react';

import { useComponentStyles } from '../../lib/component-styles.js';
import { useShellPortalContainer } from './Overlays.js';

const FIELD_STYLES = `
.sb-shell {
  --shell-field-action-inset: 2px;
  --shell-field-half: 50%;
  --shell-switch-duration: 120ms;
}

.sb-shell .input:disabled,
.sb-shell .switch:disabled {
  opacity: var(--shell-disabled-opacity, 0.5);
  cursor: not-allowed;
}

.sb-shell .input {
  width: 100%;
  height: var(--shell-control-height, var(--shell-control-md));
  padding: 0 var(--shell-space-2);
  color: var(--maximal-color-text-default);
  font: inherit;
  font-size: var(--shell-text-base);
  background: var(--shell-field-background);
  border: 1px solid var(--shell-input-border);
  border-radius: var(--shell-radius);
}

.sb-shell .input::placeholder {
  color: var(--maximal-color-text-tertiary);
}

.sb-shell .input[data-active='true'] {
  border-color: var(--maximal-color-border-brand);
  box-shadow:
    0 0 0 var(--shell-focus-ring-width) var(--maximal-color-bg-selected),
    0 0 var(--shell-space-2) var(--maximal-color-border-brand);
}

.sb-shell .input:focus {
  border-color: var(--maximal-color-border-selected, var(--maximal-color-border-brand));
  outline: none;
  box-shadow: 0 0 0 var(--shell-focus-ring-width) var(--maximal-color-border-selected, var(--maximal-color-border-brand));
}

.sb-shell .input:hover:not(:disabled) {
  border-color: var(--maximal-color-border-strong-hover, var(--maximal-color-border-brand));
}

.sb-shell .input[aria-invalid='true'] {
  border-color: var(--maximal-color-border-danger, var(--maximal-color-bg-hover));
}

.sb-shell .input--multiline {
  height: auto;
  padding: var(--shell-space-2);
  line-height: var(--shell-leading-base);
  resize: vertical;
}

.sb-shell .input--select {
  padding-right: var(--shell-space-1);
}

.sb-shell .switch {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: var(--shell-space-3);
  width: fit-content;
  padding: 0;
  color: var(--maximal-color-text-secondary);
  font: inherit;
  text-align: left;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.sb-shell .switch[data-layout='spread'] {
  justify-content: space-between;
  width: 100%;
}

.sb-shell .switch > span:not(.switch__track) {
  color: var(--maximal-color-text-secondary);
  font-size: var(--shell-text-base);
  font-weight: var(--shell-weight-md);
  line-height: var(--shell-leading-base);
}

.sb-shell .switch__track {
  position: relative;
  box-sizing: border-box;
  width: var(--shell-control-lg);
  height: calc(var(--shell-control-sm) - var(--shell-space-1));
  flex: none;
  border: 1px solid var(--maximal-color-icon-secondary);
  border-radius: var(--shell-radius-pill);
  background: var(--maximal-color-bg-pressed);
  transition:
    background var(--shell-switch-duration) ease-out,
    border-color var(--shell-switch-duration) ease-out;
}

.sb-shell .switch__track[data-on='true'] {
  border-color: var(--maximal-color-border-brand);
  background: var(--maximal-color-bg-brand);
}

.sb-shell .switch__thumb {
  position: absolute;
  top: var(--shell-field-action-inset);
  left: var(--shell-field-action-inset);
  width: calc(var(--shell-control-sm) - var(--shell-space-2));
  height: calc(var(--shell-control-sm) - var(--shell-space-2));
  box-sizing: border-box;
  border: 1px solid var(--maximal-color-border-strong);
  border-radius: var(--shell-field-half);
  background: var(--maximal-color-icon-secondary);
  transition:
    border-color var(--shell-switch-duration) ease-out,
    transform var(--shell-switch-duration) ease-out;
}

.sb-shell .switch__track[data-on='true'] .switch__thumb {
  border-color: var(--maximal-color-border-strong);
  background: var(--maximal-color-bg-default);
  transform: translateX(var(--shell-space-3));
}
`;

function useFieldStyles(): void {
  useComponentStyles('fields', FIELD_STYLES);
}

/** What a field hands to the control it wraps. */
export interface FieldControl {
  id: string;
  'aria-describedby': string | undefined;
  'aria-invalid': boolean | undefined;
}

/** A multi-line text input. */
export function Textarea({
  value,
  onChange,
  placeholder,
  disabled,
  autoFocus,
  rows = 3,
  onBlur,
  onKeyDown,
  testId,
  ...field
}: {
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  rows?: number;
  onBlur?: (event: React.FocusEvent<HTMLTextAreaElement>) => void;
  onKeyDown?: (event: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  testId?: string;
} & Partial<FieldControl>) {
  useFieldStyles();
  return (
    <textarea
      className="input input--multiline"
      rows={rows}
      value={value}
      placeholder={placeholder}
      disabled={disabled}
      autoFocus={autoFocus}
      onChange={(event) => onChange(event.target.value)}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
      data-testid={testId}
      {...field}
    />
  );
}

export interface Option<T extends string> {
  value: T;
  label: string;
}

/** A native select. The platform's own popup beats a rebuilt one. */
export function Select<T extends string>({
  value,
  onChange,
  options,
  disabled,
  testId,
  ...field
}: {
  value: T;
  onChange: (next: T) => void;
  options: Option<T>[];
  disabled?: boolean;
  testId?: string;
} & Partial<FieldControl>) {
  useFieldStyles();
  return (
    <select
      className="input input--select"
      value={value}
      disabled={disabled}
      onChange={(event) => onChange(event.target.value as T)}
      data-testid={testId}
      {...field}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

/** A labelled switch. Reads as a setting rather than as a form control. */
export function Switch({
  label,
  displayLabel,
  tooltip,
  layout = 'compact',
  checked,
  onChange,
  disabled,
  testId,
  className,
}: {
  label: string;
  displayLabel?: ReactNode;
  tooltip?: ReactNode;
  layout?: 'spread' | 'compact';
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
  testId?: string;
  className?: string;
}) {
  useFieldStyles();
  const container = useShellPortalContainer();
  const renderedLabel =
    displayLabel === undefined ? <span>{label}</span> : displayLabel;
  const track = (
    <span className="switch__track" data-on={checked}>
      <span className="switch__thumb" />
    </span>
  );
  const control = (
    <button
      type="button"
      className={`switch${className ? ` ${className}` : ''}`}
      role="switch"
      aria-label={label}
      aria-checked={checked}
      data-layout={layout}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      data-testid={testId}
    >
      {layout === 'compact' ? track : renderedLabel}
      {layout === 'compact' ? renderedLabel : track}
    </button>
  );

  if (tooltip === undefined) return control;

  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>{control}</Tooltip.Trigger>
      <Tooltip.Portal container={container}>
        <Tooltip.Content className="tooltip" sideOffset={6}>
          {tooltip}
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}
