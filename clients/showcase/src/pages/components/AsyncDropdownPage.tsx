import React from 'react';
import { AsyncDropdown, DropdownSelect, Form, Icon, searchDropdownItems } from '@llmnative/react';
import PageLayout from '../../showcase/page';
import Section from '../../docs-kit/page/Section';
import PropDocsTable from '../../docs-kit/docs/PropDocsTable';
import { usePlayground } from '../../docs-kit/playground';
import type { PlaygroundConfig, PropDef } from '../../docs-kit/playground';

type Workspace = { id: string; name: string; description: string; icon: string };

const workspaces: Workspace[] = [
    { id: 'acme', name: 'Acme Corp', description: 'Production workspace', icon: 'building-2' },
    { id: 'blog', name: 'Blog Dev', description: 'Content experimentation', icon: 'newspaper' },
    { id: 'design', name: 'Design Studio', description: 'Design system workspace', icon: 'palette' },
    { id: 'retail', name: 'Retail Group', description: 'Commerce operations', icon: 'store' },
];

const sleep = (milliseconds: number, signal: AbortSignal) => new Promise<void>((resolve, reject) => {
    const timeout = window.setTimeout(resolve, milliseconds);
    signal.addEventListener('abort', () => { window.clearTimeout(timeout); reject(new DOMException('Aborted', 'AbortError')); }, { once: true });
});

export default function AsyncDropdownPage() {
    const [selectedId, setSelectedId] = React.useState('acme');
    const loadWorkspaces = React.useCallback(async (query: string, signal: AbortSignal) => {
        await sleep(250, signal);
        const normalized = query.trim().toLowerCase();
        return normalized ? workspaces.filter((item) => item.name.toLowerCase().includes(normalized)) : workspaces;
    }, []);

    const props = React.useMemo<PropDef[]>(() => [
        { name: 'trigger', type: 'string | ReactNode | TriggerConfig', required: true, description: 'The Dropdown trigger. Inherited from Dropdown.', control: 'text' },
        { name: 'loadItems', type: '(query: string, signal: AbortSignal) => Promise<TItem[]>', required: true, description: 'Async reader called on open and after debounced searches.' },
        { name: 'getItemId', type: '(item: TItem) => string', required: true, description: 'Returns the stable item identity.' },
        { name: 'renderItem', type: '(item: TItem) => ReactNode', required: true, description: 'Renders a result row.' },
        { name: 'onSelect', type: '(item: TItem) => void | Promise<void>', required: true, description: 'Handles selection before optional automatic close.' },
        { name: 'selectedId', type: 'string | null', description: 'Current item identity; receives selected row styling.', control: 'text' },
        { name: 'searchPlaceholder', type: 'string', description: 'Overrides the localized search placeholder.', control: 'text' },
        { name: 'emptyState', type: 'ReactNode', description: 'Content displayed for an empty result set.', control: 'text' },
        { name: 'loadingState', type: 'ReactNode', description: 'Content displayed while the loader is pending.', control: 'text' },
        { name: 'errorState', type: '(error: unknown) => ReactNode', description: 'Optional custom error renderer.' },
        { name: 'debounceMs', type: 'number', default: '200', description: 'Delay before running non-empty search queries.', control: 'number' },
        { name: 'closeOnSelect', type: 'boolean', default: 'true', description: 'Closes the dropdown after onSelect settles.', control: 'boolean' },
        { name: 'header', type: 'ReactNode', description: 'Optional content below the search field.', control: 'text' },
        { name: 'footer', type: 'ReactNode', description: 'Standard Dropdown footer content.', control: 'text' },
        { name: 'open / defaultOpen / onOpenChange', type: 'boolean / boolean / (open) => void', description: 'Standard controlled and uncontrolled Dropdown state.' },
        { name: 'position / placement / strategy', type: '"start" | "end" / "auto" | "top" | "bottom" / "fixed" | "absolute"', description: 'Standard Dropdown positioning props.' },
        { name: 'wrapperClassName / className / triggerClassName / menuClassName', type: 'string', description: 'Standard UIProps and Dropdown styling overrides.' },
        { name: 'inputClassName / selectedClassName', type: 'string', description: 'Style overrides for the search field and current result.', control: 'text' },
        { name: 'motion', type: 'MotionReference', description: 'Standard framework motion override.' },
        { name: 'getItemSection / renderSectionHeader', type: '(item) => string | undefined / (section, items) => ReactNode', description: 'CR-169: a sticky heading above the groups (e.g. "Cloud" above its providers).' },
        { name: 'multiple / selectedIds / max', type: 'boolean / string[] / number', description: 'CR-169: more choices in order: numbered, the menu stays open, no more than max.' },
        { name: 'searchable', type: 'boolean | number', default: 'true', description: 'CR-169: the search on top, never, or only past that many items. Enter chooses the first item shown.' },
        { name: 'noneItem', type: '{ label: ReactNode; onSelect: () => void }', description: 'CR-169: a first item that chooses none, marked when nothing is chosen.' },
        { name: 'appearance / invalid / renderSelected', type: '"pill" | "field" / boolean / () => ReactNode', default: '"pill"', description: 'CR-169: the trigger of a form field, in error, with the choices shown before it.' },
        { name: 'getMissingItem / missingGroupLabel', type: '(id) => TItem / string', description: 'CR-169: the chosen ids no longer offered, kept in their own group.' },
        { name: 'triggerProps', type: 'DropdownTriggerProps', description: 'CR-169: id, disabled and aria attributes of the trigger button (Dropdown).' },
    ], []);

    const playground = React.useMemo<PlaygroundConfig>(() => ({
        props,
        defaultProps: {
            trigger: 'Switch workspace',
            searchPlaceholder: 'Search workspaces…',
            emptyState: 'No workspace found',
            debounceMs: 200,
            closeOnSelect: true,
            placement: 'bottom',
            position: 'start',
            defaultOpen: true,
            inputClassName: '',
            selectedClassName: '',
        },
        render: (values) => (
            <AsyncDropdown
                key={`${values.defaultOpen}-${values.placement}-${values.position}`}
                trigger={values.trigger || 'Switch workspace'}
                defaultOpen={values.defaultOpen}
                placement={values.placement || undefined}
                position={values.position || undefined}
                searchPlaceholder={values.searchPlaceholder || undefined}
                emptyState={values.emptyState || undefined}
                debounceMs={Number(values.debounceMs) || 0}
                closeOnSelect={Boolean(values.closeOnSelect)}
                selectedId={selectedId}
                loadItems={loadWorkspaces}
                getItemId={(item) => item.id}
                onSelect={(item) => setSelectedId(item.id)}
                inputClassName={values.inputClassName || undefined}
                selectedClassName={values.selectedClassName || undefined}
                renderItem={(item) => <WorkspaceRow item={item} />}
            />
        ),
    }), [loadWorkspaces, props, selectedId]);

    usePlayground(playground, 'AsyncDropdown playground');

    return (
        <PageLayout title="AsyncDropdown" description="A framework-native searchable Dropdown with cancellable async loading, shared theme, icon and localization behavior.">
            <Section
                title="Async entity switcher"
                description="Use AsyncDropdown for sites, tenants, editor entities and any resource that must be loaded on demand. The framework handles the search field, loading, empty/error states and menu lifecycle; your application supplies only the reader and selection action."
                preview={<div className="min-h-72 pt-3 pr-3"><AsyncDropdown trigger="Switch workspace" defaultOpen selectedId={selectedId} loadItems={loadWorkspaces} getItemId={(item) => item.id} renderItem={(item) => <WorkspaceRow item={item} />} onSelect={(item) => setSelectedId(item.id)} /></div>}
                code={`import { AsyncDropdown } from '@llmnative/react';

<AsyncDropdown
  trigger="Switch workspace"
  selectedId={currentId}
  loadItems={(query, signal) => workspaceRepository.search(query, signal)}
  getItemId={(workspace) => workspace.id}
  renderItem={(workspace) => <WorkspaceRow item={workspace} />}
  onSelect={(workspace) => setCurrentWorkspace(workspace)}
/>`}
            />
            <Section
                title="Selection and search"
                description="Results are loaded when the menu opens. Typing debounces the next request and aborts stale work, so late responses cannot overwrite newer results."
                preview={<div className="min-h-72 pt-3 pr-3"><AsyncDropdown trigger="Find a workspace" defaultOpen selectedId={selectedId} searchPlaceholder="Type a workspace name…" emptyState="Nothing matches this search" loadItems={loadWorkspaces} getItemId={(item) => item.id} renderItem={(item) => <WorkspaceRow item={item} />} onSelect={(item) => setSelectedId(item.id)} /></div>}
                code={`<AsyncDropdown
  trigger="Find a workspace"
  searchPlaceholder="Type a workspace name…"
  debounceMs={200}
  emptyState="Nothing matches this search"
  loadItems={searchWorkspaces}
  getItemId={(item) => item.id}
  renderItem={(item) => item.name}
  onSelect={selectWorkspace}
/>`}
            />
            <Section
                title="Groups, and a form field (CR-136)"
                description="getItemGroup groups the items under a header that stays below the search while the list scrolls. DropdownSelect is the same menu as a field of a form: one value, the search, the groups. renderGroupHeader and getItemClassName shape the headers and the rows, as in the model picker of Chatbot."
                preview={
                    <div className="w-full max-w-md">
                        <Form appearance="empty">
                            <DropdownSelect
                                name="model"
                                label="Model"
                                options={[
                                    ...['gemini-3.1-flash-lite', 'gemini-3.5-flash', 'gemini-3.8-flash', 'gemini-4-argon', 'gemini-4-hydrogen'].map((model) => ({ label: model, value: `vertex/${model}`, group: 'Vertex AI', hint: 'EU' })),
                                    ...['claude-haiku-5-5', 'claude-sonnet-5-5', 'claude-opus-5-5'].map((model) => ({ label: model, value: `anthropic/${model}`, group: 'Anthropic' })),
                                    ...['haiku', 'sonnet', 'opus'].map((model) => ({ label: model, value: `runner/claude-code:${model}`, group: 'Subscriptions on the runner' })),
                                ]}
                            />
                        </Form>
                    </div>
                }
                code={`<DropdownSelect name="model" label="Model" options={[
    { label: 'gemini-3.5-flash', value: 'vertex/gemini-3.5-flash', group: 'Vertex AI', hint: 'EU' },
    { label: 'claude-haiku-5-5', value: 'anthropic/claude-haiku-5-5', group: 'Anthropic' },
]} />

<AsyncDropdown loadItems={…} getItemId={…} renderItem={…} getItemGroup={(item) => item.provider} onSelect={…} />`}
            />
            <Section
                title="Sections, more choices, a field (CR-169)"
                description="getItemSection puts the groups under a sticky section. multiple chooses more items in order, numbered, with max; renderSelected shows them in a field (appearance=&quot;field&quot;). searchable={5} shows the search only past five items, Enter chooses the first; noneItem chooses none. searchDropdownItems filters by text, group or section for a loadItems. With useFormContext and useFieldValidation the same field joins the validation of a Form, as DropdownSelect does."
                preview={<div className="min-h-80 w-full max-w-md pt-3"><ModelsFieldDemo /></div>}
                code={`const load = async (query: string) => searchDropdownItems(models, query, {
    text: (m) => m.label, group: (m) => m.provider, section: (m) => m.where,
});

<AsyncDropdown
  appearance="field"
  multiple max={3} selectedIds={ids}
  renderSelected={() => ids.map((id, at) => <Chip key={id}>{at + 1} {nameOf(id)}</Chip>)}
  trigger="Add a model"
  searchable={5}
  loadItems={load}
  getItemId={(m) => m.id} renderItem={(m) => m.label}
  getItemGroup={(m) => m.provider} getItemSection={(m) => m.where}
  onSelect={(m) => setIds(toggle(ids, m.id))}
  footer={<EffortRow />}
/>`}
            />
            <PropDocsTable props={props} title="Properties" />
        </PageLayout>
    );
}

function WorkspaceRow({ item }: { item: Workspace }) {
    return (
        <span className="flex min-w-0 items-center gap-2">
            <Icon name={item.icon} size={16} className="shrink-0 text-muted-foreground" />
            <span className="min-w-0"><span className="block truncate font-medium">{item.name}</span><span className="block truncate text-xs text-muted-foreground">{item.description}</span></span>
        </span>
    );
}

type ModelItem = { id: string; label: string; provider: string; where: string };
const models: ModelItem[] = [
    ...['claude-haiku-5-5', 'claude-sonnet-5-5', 'claude-opus-5-5'].map((model) => ({ id: `anthropic/${model}`, label: model, provider: 'Anthropic', where: 'Cloud' })),
    ...['gemini-3.5-flash', 'gemini-4-argon'].map((model) => ({ id: `vertex/${model}`, label: model, provider: 'Vertex AI', where: 'Cloud' })),
    ...['haiku', 'sonnet', 'opus'].map((model) => ({ id: `runner/${model}`, label: model, provider: 'Claude Code', where: 'Runner' })),
];

/** CR-169: more models in order in a field, under their sections and groups, with a footer. */
function ModelsFieldDemo() {
    const [ids, setIds] = React.useState<string[]>(['anthropic/claude-sonnet-5-5']);
    const load = React.useCallback(async (query: string) => searchDropdownItems(models, query, { text: (item) => item.label, group: (item) => item.provider, section: (item) => item.where }), []);
    const nameOf = (id: string) => models.find((item) => item.id === id)?.label ?? id;
    return (
        <AsyncDropdown
            appearance="field"
            multiple
            max={3}
            selectedIds={ids}
            renderSelected={() => ids.map((id, at) => (
                <span key={id} className="inline-flex items-center gap-1 rounded-md bg-muted px-1.5 py-0.5 text-sm">
                    <span className="text-xs text-muted-foreground">{at + 1}</span>{nameOf(id)}
                    <button type="button" aria-label={`Remove ${nameOf(id)}`} onClick={() => setIds(ids.filter((item) => item !== id))}><Icon name="x" size={12} /></button>
                </span>
            ))}
            trigger={<span className="text-muted-foreground">Add a model</span>}
            searchable={5}
            debounceMs={0}
            loadItems={load}
            getItemId={(item) => item.id}
            renderItem={(item) => item.label}
            getItemGroup={(item) => item.provider}
            getItemSection={(item) => item.where}
            onSelect={(item) => setIds((before) => (before.includes(item.id) ? before.filter((id) => id !== item.id) : [...before, item.id]))}
            footer={<div className="px-3 py-2 text-xs text-muted-foreground">A footer of the app (e.g. the effort)</div>}
        />
    );
}
