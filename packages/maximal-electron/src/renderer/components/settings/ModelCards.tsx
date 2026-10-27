import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import * as Tooltip from '@radix-ui/react-tooltip';
import { Cpu } from 'lucide-react';
import {
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';

import { useComponentStyles } from '../../lib/component-styles.js';
import { fill, useShellContent } from '../../lib/content.js';
import {
  capabilityLabels,
  groupByKind,
  NO_VALUE,
  formatCompact,
  type ModelCard,
} from '../../lib/settings.js';
import {
  EmptyState,
  Tag,
  ViewModeSwitch,
  type ViewMode,
} from '../controls/Layout.js';
import { useShellPortalContainer } from '../controls/Overlays.js';

/**
 * The model catalogue.
 *
 * Read-only, as it was in the parked shell: routing is decided by
 * configuration, so there is nothing to select. What a card states is what
 * that shell stated — name, identifier, whether it is a preview, the two token
 * limits, and the capabilities it actually has. Vendor and family were fetched
 * there and never shown, so they are not in `ModelCard` here.
 *
 * A tab rather than a dialog. It is a catalogue: a grid that grows with the
 * provider, read while something else is being configured, and worth leaving
 * open.
 */

function tokens(value: number | undefined): string {
  return value === undefined ? NO_VALUE : formatCompact(value);
}

function providerTone(provider: string | undefined): string {
  const normalized = provider?.trim().toLowerCase() ?? '';
  if (normalized.includes('anthropic') || normalized.includes('claude'))
    return 'anthropic';
  if (normalized.includes('openai') || normalized === 'gpt') return 'openai';
  if (normalized.includes('grok') || normalized.includes('xai')) return 'grok';
  if (normalized.includes('google') || normalized.includes('gemini'))
    return 'google';
  if (normalized.includes('github')) return 'github';
  if (normalized.includes('mistral')) return 'mistral';
  if (normalized.includes('deepseek')) return 'deepseek';
  if (normalized.includes('meta') || normalized.includes('llama'))
    return 'meta';
  return 'neutral';
}

function activateModel(
  event: KeyboardEvent | MouseEvent,
  model: ModelCard,
  onModelActivate: ((model: ModelCard) => void) | undefined,
): void {
  if (
    !model.disabled ||
    !model.activationLabel ||
    onModelActivate === undefined
  )
    return;
  if ('key' in event && event.key !== 'Enter' && event.key !== ' ') return;
  if ('key' in event) event.preventDefault();
  onModelActivate(model);
}

function modelIsActivatable(
  model: ModelCard,
  onModelActivate: ((model: ModelCard) => void) | undefined,
): boolean {
  return Boolean(model.disabled && model.activationLabel && onModelActivate);
}

function ProviderAvatar({
  provider,
  render,
}: {
  provider: string;
  render: (provider: string) => ReactNode;
}) {
  const container = useShellPortalContainer();
  const content = useShellContent().models;
  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
        <span
          className="model-card__provider"
          aria-label={fill(content.provider, { provider })}
        >
          {render(provider)}
        </span>
      </Tooltip.Trigger>
      <Tooltip.Portal container={container}>
        <Tooltip.Content className="tooltip" sideOffset={6}>
          {provider}
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

function ModelTable({
  models,
  kind,
  onModelActivate,
}: {
  models: ModelCard[];
  kind: string;
  onModelActivate?: (model: ModelCard) => void;
}) {
  const content = useShellContent().models;
  return (
    <div className="model-table-wrap">
      <table className="model-table">
        <caption>
          <VisuallyHidden>{content.kinds[kind] ?? kind}</VisuallyHidden>
        </caption>
        <thead>
          <tr>
            <th scope="col">{content.model}</th>
            <th scope="col">{content.context}</th>
            <th scope="col">{content.maxOutput}</th>
            <th scope="col">{content.capabilities}</th>
          </tr>
        </thead>
        <tbody>
          {models.map((model) => (
            <tr
              key={model.id}
              data-activatable={
                modelIsActivatable(model, onModelActivate) ? 'true' : undefined
              }
              data-disabled={model.disabled ? 'true' : undefined}
              data-testid={`model-${model.id}`}
              role={
                modelIsActivatable(model, onModelActivate)
                  ? 'button'
                  : undefined
              }
              tabIndex={
                modelIsActivatable(model, onModelActivate) ? 0 : undefined
              }
              aria-label={model.disabled ? model.activationLabel : undefined}
              onClick={(event) => activateModel(event, model, onModelActivate)}
              onKeyDown={(event) =>
                activateModel(event, model, onModelActivate)
              }
            >
              <td>
                <strong>{model.name}</strong>
                {model.disabled ? (
                  <div className="model-card__disabled">{content.disabled}</div>
                ) : null}
                <div className="model-table__id">{model.id}</div>
                {model.disabled === true ? (
                  <span className="model-table__disabled">{content.disabled}</span>
                ) : null}
              </td>
              <td>{tokens(model.contextWindowTokens)}</td>
              <td>{tokens(model.maxOutputTokens)}</td>
              <td>
                <span className="model-table__caps">
                  {capabilityLabels(model.capabilities).map((label) => (
                    <Tag key={label}>{label}</Tag>
                  ))}
                  {capabilityLabels(model.capabilities).length === 0 &&
                    NO_VALUE}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * The rules a model card draws itself with.
 *
 * They travel with the component so exporting one ships the other, and every
 * value is a token. `src/renderer/lib/component-styles.ts` says why.
 */
const MODEL_CARD_STYLES = `
.sb-shell .model-grid {
  display: grid;
  gap: var(--shell-space-4);
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
}

.sb-shell .settings__section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--shell-space-3);
}

.sb-shell .settings__section-heading .settings__section-title {
  margin-bottom: 0;
}

.sb-shell .model-card {
  display: grid;
  gap: var(--shell-space-3);
  align-content: start;
  padding: var(--shell-space-4);
  border: 1px solid var(--maximal-color-border-default);
  border-radius: var(--shell-radius-large);
  background: var(--maximal-color-bg-tertiary);
}

.sb-shell .model-card:hover {
  transform: translateY(calc(-1 * var(--shell-space-1) / 2));
}

.sb-shell .model-card[data-provider='anthropic'] {
  border-color: var(--shell-provider-anthropic-card-border);
  background: var(--shell-provider-anthropic-card-background);
}

.sb-shell .model-card[data-provider='openai'] {
  border-color: var(--shell-provider-openai-card-border);
  background: var(--shell-provider-openai-card-background);
}

.sb-shell .model-card[data-provider='grok'] {
  border-color: var(--shell-provider-grok-card-border);
  background: var(--shell-provider-grok-card-background);
}

.sb-shell .model-card[data-provider='google'] {
  border-color: var(--shell-provider-google-card-border);
  background: var(--shell-provider-google-card-background);
}

.sb-shell .model-card[data-provider='mistral'] {
  border-color: var(--shell-provider-mistral-card-border);
  background: var(--shell-provider-mistral-card-background);
}

.sb-shell .model-card[data-provider='deepseek'] {
  border-color: var(--shell-provider-deepseek-card-border);
  background: var(--shell-provider-deepseek-card-background);
}

.sb-shell .model-card[data-provider='meta'] {
  border-color: var(--shell-provider-meta-card-border);
  background: var(--shell-provider-meta-card-background);
}

.sb-shell .model-card[data-provider='github'] {
  border-color: var(--shell-provider-github-card-border);
  background: var(--shell-provider-github-card-background);
}

.sb-shell .model-card[data-activatable='true'],
.sb-shell .model-table tr[data-activatable='true'] {
  cursor: pointer;
}

.sb-shell .model-card[data-disabled='true'],
.sb-shell .model-table tr[data-disabled='true'] {
  color: var(--maximal-color-text-tertiary);
}

.sb-shell .model-card[data-disabled='true'] {
  border-color: var(--maximal-color-border-danger, var(--maximal-color-bg-hover));
  background: var(--maximal-color-bg-hover);
  box-shadow: inset var(--shell-space-1) 0 0 var(--maximal-color-border-danger, var(--maximal-color-bg-hover));
}

.sb-shell .model-card[data-disabled='true']:hover {
  transform: none;
}

.sb-shell .model-card[data-disabled='true'] .model-card__name,
.sb-shell .model-card[data-disabled='true'] .model-card__stats dd {
  color: var(--maximal-color-text-tertiary);
}

.sb-shell .model-card__disabled,
.sb-shell .model-table__disabled {
  display: inline-flex;
  align-items: center;
  width: fit-content;
  padding: 1px var(--shell-space-2);
  border-radius: var(--shell-radius-pill);
  color: var(--maximal-color-text-ondanger, var(--maximal-color-text-default));
  background: var(--maximal-color-bg-danger, var(--maximal-color-bg-hover));
  font-size: var(--shell-text-xs);
  font-weight: var(--shell-weight-md);
}

.sb-shell .model-table__disabled {
  margin-top: var(--shell-space-1);
}

.sb-shell .model-table-wrap {
  overflow-x: auto;
}

.sb-shell .model-table {
  width: 100%;
  border-collapse: collapse;
  color: var(--maximal-color-text-default);
}

.sb-shell .model-table th,
.sb-shell .model-table td {
  padding: var(--shell-space-3);
  border-bottom: 1px solid var(--maximal-color-border-default);
  text-align: left;
  vertical-align: top;
}

.sb-shell .model-table th {
  color: var(--maximal-color-text-tertiary);
  font-size: var(--shell-text-xs);
  font-weight: var(--shell-weight-md);
  letter-spacing: var(--shell-tracking-caps);
  text-transform: uppercase;
}

.sb-shell .model-table td {
  font-size: var(--shell-text-sm);
}

.sb-shell .model-table__id {
  color: var(--maximal-color-text-tertiary);
  font-family: var(--shell-font-mono);
  font-size: var(--shell-text-xs);
  overflow-wrap: anywhere;
}

.sb-shell .model-table__caps {
  display: flex;
  flex-wrap: wrap;
  gap: var(--shell-space-1);
}

@media (prefers-reduced-motion: reduce) {
  .sb-shell .model-card {
    transition: none;
  }

  .sb-shell .model-card:hover {
    transform: none;
  }
}

.sb-shell .model-card__head {
  display: flex;
  align-items: center;
  gap: var(--shell-space-2);
}

.sb-shell .model-card__name {
  margin: 0;
  flex: 1;
  min-width: 0;
  font-size: var(--shell-text-base);
  font-weight: var(--shell-weight-md);
  color: var(--maximal-color-text-default);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sb-shell .model-card__provider {
  display: inline-flex;
  flex: 0 0 auto;
}

.sb-shell .model-card__disabled {
  display: inline-flex;
  border: 1px solid var(--maximal-color-border-strong);
  border-radius: var(--shell-radius-pill);
  padding: 1px var(--shell-space-2);
  color: var(--maximal-color-text-default);
  font-size: var(--shell-text-xs);
  font-weight: var(--shell-weight-lg);
  text-transform: uppercase;
}

.sb-shell .model-card__actions {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: var(--shell-space-2);
}

.sb-shell .model-card__id {
  margin: 0;
  font-family: var(--shell-font-mono);
  font-size: var(--shell-text-xs);
  color: var(--maximal-color-text-tertiary);
  overflow-wrap: anywhere;
}

.sb-shell .model-card__stats {
  display: flex;
  gap: var(--shell-space-4);
  margin: 0;
}

.sb-shell .model-card__stats dt {
  font-size: var(--shell-text-xs);
  color: var(--maximal-color-text-tertiary);
}

.sb-shell .model-card__stats dd {
  margin: 0;
  font-size: var(--shell-text-sm);
  color: var(--maximal-color-text-default);
  font-variant-numeric: tabular-nums;
}

.sb-shell .model-card__caps {
  display: flex;
  flex-wrap: wrap;
  gap: var(--shell-space-1);
  margin: 0;
  font-size: var(--shell-text-xs);
  color: var(--maximal-color-text-tertiary);
}
`;

/**
 * The models a provider offers, as a catalogue.
 *
 * A tab rather than a dialog: a grid that grows with the provider, read while
 * something else is being configured, and worth leaving open.
 *
 * Fetches nothing. The caller supplies the cards and the refresh action.
 */
/** A read-only model catalogue grouped by model type. */
export function ModelCardGrid({
  models,
  renderProviderAvatar,
  renderActions,
  onModelActivate,
}: {
  models: ModelCard[];
  renderProviderAvatar?: (provider: string) => ReactNode;
  renderActions?: (model: ModelCard) => ReactNode;
  onModelActivate?: (model: ModelCard) => void;
}) {
  useComponentStyles('model-cards', MODEL_CARD_STYLES);
  const [mode, setMode] = useState<ViewMode>('grid');

  const content = useShellContent().models;
  if (models.length === 0) {
    return <EmptyState icon={Cpu} message={content.empty} />;
  }

  return groupByKind(models).map((group) => (
    <section className="settings__section" key={group.kind}>
      <div className="settings__section-heading">
        <h2 className="settings__section-title">
          {content.kinds[group.kind] ?? group.kind} ({group.models.length})
        </h2>
        <ViewModeSwitch mode={mode} onChange={setMode} />
      </div>

      {mode === 'list' ? (
        <ModelTable
          models={group.models}
          kind={group.kind}
          onModelActivate={onModelActivate}
        />
      ) : (
        <div className="model-grid">
          {group.models.map((model) => {
            const tone = providerTone(model.provider);
            return (
              <article
                className="model-card"
                key={model.id}
                aria-label={model.disabled ? model.activationLabel : undefined}
                data-activatable={
                  modelIsActivatable(model, onModelActivate)
                    ? 'true'
                    : undefined
                }
                data-disabled={model.disabled ? 'true' : undefined}
                data-provider={tone}
                data-testid={`model-${model.id}`}
                role={
                  modelIsActivatable(model, onModelActivate)
                    ? 'button'
                    : undefined
                }
                tabIndex={
                  modelIsActivatable(model, onModelActivate) ? 0 : undefined
                }
                onClick={(event) =>
                  activateModel(event, model, onModelActivate)
                }
                onKeyDown={(event) =>
                  activateModel(event, model, onModelActivate)
                }
              >
                <header className="model-card__head">
                  <h3 className="model-card__name">{model.name}</h3>
                  {model.disabled ? (
                    <span className="model-card__disabled">{content.disabled}</span>
                  ) : null}
                  {model.preview === true && <Tag>{content.preview}</Tag>}
                  {model.provider !== undefined &&
                  renderProviderAvatar !== undefined ? (
                    <ProviderAvatar
                      provider={model.provider}
                      render={renderProviderAvatar}
                    />
                  ) : null}
                </header>
                <p className="model-card__id">{model.id}</p>

                <dl className="model-card__stats">
                  <div>
                    <dt>{content.context}</dt>
                    <dd>{tokens(model.contextWindowTokens)}</dd>
                  </div>
                  <div>
                    <dt>{content.maxOutput}</dt>
                    <dd>{tokens(model.maxOutputTokens)}</dd>
                  </div>
                </dl>

                <p className="model-card__caps">
                  {capabilityLabels(model.capabilities).map((label) => (
                    <Tag key={label}>{label}</Tag>
                  ))}
                  {capabilityLabels(model.capabilities).length === 0 &&
                    NO_VALUE}
                </p>
                {renderActions !== undefined ? (
                  <div className="model-card__actions">
                    {renderActions(model)}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      )}
    </section>
  ));
}
