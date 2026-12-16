import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import React, { useState } from 'react';
import { I18nProvider } from '../../../src/I18n';
import { AsyncDropdown, searchDropdownItems } from '../../../src/components/blocks/Dropdown';

// CR-169: the complete selection menu: two levels of groups, more choices, an optional search, a field.

const renderWithI18n = (ui: React.ReactElement) => render(ui, { wrapper: I18nProvider });

type Model = { id: string; label: string; provider: string; where?: string };
const MODELS: Model[] = [
    { id: 'anthropic/sonnet', label: 'Claude Sonnet', provider: 'Anthropic', where: 'Cloud' },
    { id: 'anthropic/opus', label: 'Claude Opus', provider: 'Anthropic', where: 'Cloud' },
    { id: 'openai/gpt-5', label: 'GPT-5', provider: 'OpenAI', where: 'Cloud' },
    { id: 'cc/haiku', label: 'haiku', provider: 'Claude Code', where: 'Runner' },
];
const load = (list: Model[] = MODELS) => async (query: string) => searchDropdownItems(list, query, { text: (item) => item.label, group: (item) => item.provider, section: (item) => item.where });
const common = {
    trigger: 'Models',
    getItemId: (item: Model) => item.id,
    renderItem: (item: Model) => item.label,
    getItemGroup: (item: Model) => item.provider,
    debounceMs: 0,
};

describe('AsyncDropdown (CR-169)', () => {
    it('puts the groups under their sections, each heading in its place', async () => {
        renderWithI18n(<AsyncDropdown {...common} defaultOpen loadItems={load()} getItemSection={(item) => item.where} onSelect={() => undefined} />);
        const cloud = await screen.findByRole('group', { name: 'Cloud' });
        expect(within(cloud).getByRole('group', { name: 'Anthropic' })).toHaveTextContent('Claude Opus');
        expect(within(cloud).getByRole('group', { name: 'OpenAI' })).toHaveTextContent('GPT-5');
        expect(within(screen.getByRole('group', { name: 'Runner' })).getByRole('group', { name: 'Claude Code' })).toHaveTextContent('haiku');
        // The nested heading sticks below its section.
        const providerHeading = within(cloud).getByText('Anthropic');
        expect(providerHeading.getAttribute('data-depth')).toBe('2');
    });

    it('chooses more in order: numbers, stays open, stops at max', async () => {
        const seen: string[] = [];
        function Many() {
            const [ids, setIds] = useState<string[]>(['openai/gpt-5']);
            return <AsyncDropdown {...common} loadItems={load()} multiple max={2} selectedIds={ids} onSelect={(item) => { seen.push(item.id); setIds((before) => (before.includes(item.id) ? before.filter((id) => id !== item.id) : [...before, item.id])); }} />;
        }
        renderWithI18n(<Many />);
        fireEvent.click(screen.getByRole('button', { name: 'Models' }));
        await screen.findByText('Claude Sonnet');
        expect(screen.getByText('GPT-5').closest('[role="menuitem"]')?.querySelector('[data-order]')?.textContent).toBe('1');
        fireEvent.click(screen.getByText('Claude Sonnet'));
        await waitFor(() => expect(screen.getByText('Claude Sonnet').closest('[role="menuitem"]')?.querySelector('[data-order]')?.textContent).toBe('2'));
        // Still open, and at max another cannot be chosen; a chosen one can be taken away.
        expect(screen.getByText('Claude Opus')).toBeVisible();
        fireEvent.click(screen.getByText('Claude Opus'));
        expect(seen).toEqual(['anthropic/sonnet']);
        fireEvent.click(screen.getByText('GPT-5'));
        expect(seen).toEqual(['anthropic/sonnet', 'openai/gpt-5']);
    });

    it('has its search only past a number of items; Enter chooses the first shown; a group by its name', async () => {
        const onSelect = vi.fn();
        const { unmount } = renderWithI18n(<AsyncDropdown {...common} defaultOpen loadItems={load()} searchable={8} onSelect={onSelect} />);
        await screen.findByText('GPT-5');
        expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
        unmount();
        renderWithI18n(<AsyncDropdown {...common} defaultOpen loadItems={load()} searchable={3} onSelect={onSelect} />);
        const search = await screen.findByRole('textbox');
        fireEvent.change(search, { target: { value: 'openai' } });
        await waitFor(() => expect(screen.queryByText('Claude Opus')).not.toBeInTheDocument());
        fireEvent.keyDown(search, { key: 'Enter' });
        expect(onSelect).toHaveBeenCalledWith(MODELS[2]);
    });

    it('offers a first item that chooses none, marked when nothing is chosen', async () => {
        const none = vi.fn();
        renderWithI18n(<AsyncDropdown {...common} defaultOpen loadItems={load()} noneItem={{ label: 'As its skill', onSelect: none }} onSelect={() => undefined} />);
        const item = (await screen.findByText('As its skill')).closest('[role="menuitem"]')!;
        expect(item.className).toContain('bg-accent');
        fireEvent.click(item);
        expect(none).toHaveBeenCalledTimes(1);
    });

    it('as a field: as wide as the row, in error, named by a label, the choices shown before its trigger', () => {
        renderWithI18n(
            <>
                <label htmlFor="models">Models of the agent</label>
                <AsyncDropdown {...common} trigger="Add a model" loadItems={load()} appearance="field" invalid triggerProps={{ id: 'models' }} multiple selectedIds={['openai/gpt-5']} renderSelected={() => <span>chip GPT-5</span>} onSelect={() => undefined} />
            </>,
        );
        const trigger = screen.getByLabelText('Models of the agent');
        expect(trigger.tagName).toBe('BUTTON');
        expect(trigger).toHaveAttribute('aria-invalid', 'true');
        expect(trigger.className).toContain('w-full');
        const box = screen.getByText('chip GPT-5').parentElement!;
        expect(box.className).toContain('border-destructive');
        expect(box).toContainElement(trigger);
    });

    it('keeps the chosen items no longer offered in their own group, first', async () => {
        renderWithI18n(<AsyncDropdown {...common} defaultOpen loadItems={load()} selectedId="mistral/large" getMissingItem={(id) => ({ id, label: id, provider: '' })} missingGroupLabel="Chosen before" onSelect={() => undefined} />);
        const before = await screen.findByRole('group', { name: 'Chosen before' });
        expect(before).toHaveTextContent('mistral/large');
        const groups = screen.getAllByRole('group').map((group) => group.getAttribute('aria-label'));
        expect(groups[0]).toBe('Chosen before');
    });

    it('says no choice is missing before the items are read', async () => {
        let release: (items: Model[]) => void = () => undefined;
        const slow = () => new Promise<Model[]>((resolve) => { release = resolve; });
        renderWithI18n(<AsyncDropdown {...common} defaultOpen loadItems={slow} selectedId="openai/gpt-5" getMissingItem={(id) => ({ id, label: id, provider: '' })} missingGroupLabel="Chosen before" onSelect={() => undefined} />);
        await waitFor(() => expect(screen.getByText(/loading/i)).toBeInTheDocument());
        expect(screen.queryByText('Chosen before')).not.toBeInTheDocument();
        release(MODELS);
        await screen.findByText('GPT-5');
        expect(screen.queryByText('Chosen before')).not.toBeInTheDocument();
    });

    it('without the new props it is as before: search always on, one choice, the menu closes', async () => {
        const onSelect = vi.fn();
        renderWithI18n(<AsyncDropdown {...common} loadItems={load()} selectedId="openai/gpt-5" onSelect={onSelect} />);
        fireEvent.click(screen.getByRole('button', { name: 'Models' }));
        expect(await screen.findByRole('textbox')).toBeInTheDocument();
        fireEvent.click(await screen.findByText('Claude Opus'));
        await waitFor(() => expect(screen.getByRole('button', { name: 'Models' })).toHaveAttribute('aria-expanded', 'false'));
        expect(onSelect).toHaveBeenCalledWith(MODELS[1]);
    });
});

describe('searchDropdownItems (CR-169)', () => {
    it('matches the text, or every item of a group or a section by its name, without case or accents', () => {
        const opts = { text: (item: Model) => item.label, group: (item: Model) => item.provider, section: (item: Model) => item.where };
        expect(searchDropdownItems(MODELS, 'OPUS', opts).map((item) => item.id)).toEqual(['anthropic/opus']);
        expect(searchDropdownItems(MODELS, 'anthropic', opts)).toHaveLength(2);
        expect(searchDropdownItems(MODELS, 'runnér', opts).map((item) => item.id)).toEqual(['cc/haiku']);
        expect(searchDropdownItems(MODELS, '  ', opts)).toHaveLength(4);
    });
});
