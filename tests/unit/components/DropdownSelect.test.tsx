import { describe, expect, it, vi } from 'vitest';
import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import React from 'react';
import Form from '../../../src/components/widgets/Form';
import { DropdownSelect } from '../../../src/components/ui/fields/DropdownSelect';
import { AsyncDropdown } from '../../../src/components/blocks/Dropdown';
import { Select } from '../../../src/components/ui/fields/Select';
import { renderWithProviders } from '../../helpers/renderWithProviders';

// CR-136: AsyncDropdown with groups under sticky headers, and DropdownSelect, the form field on it.

const OPTIONS = [
    { label: 'gemini-3.1-flash-lite', value: 'vertex/gemini-3.1-flash-lite', group: 'Vertex AI', hint: 'UE' },
    { label: 'gemini-4-argon', value: 'vertex/gemini-4-argon', group: 'Vertex AI', hint: 'UE' },
    { label: 'haiku', value: 'runner/claude-code:haiku', group: 'Abbonamenti sul runner' },
];

const openMenu = async () => {
    fireEvent.click(screen.getByRole('button', { name: /Vertex AI · gemini-4-argon|Select/ }));
    return waitFor(() => {
        const menu = screen.getAllByRole('menu').find((m) => m.getAttribute('aria-hidden') === 'false');
        expect(menu).toBeTruthy();
        return menu!;
    });
};

describe('AsyncDropdown with groups', () => {
    it('lists the items under the header of their group, sticky, in the order each group first appears', async () => {
        renderWithProviders(
            <AsyncDropdown
                trigger="Apri"
                loadItems={async () => [{ id: 'a', g: 'Due' }, { id: 'b', g: 'Uno' }, { id: 'c', g: 'Due' }]}
                getItemId={(item) => item.id}
                getItemGroup={(item) => item.g}
                renderItem={(item) => item.id}
                onSelect={() => undefined}
            />,
        );
        fireEvent.click(screen.getByRole('button', { name: 'Apri' }));
        const groups = await screen.findAllByRole('group');
        expect(groups.map((g) => g.getAttribute('aria-label'))).toEqual(['Due', 'Uno']);
        expect(groups[0].firstElementChild?.className).toMatch(/sticky/);
        expect(within(groups[0]).getAllByRole('menuitem').map((i) => i.textContent)).toEqual(['a', 'c']);
    });
});

describe('DropdownSelect', () => {
    it('shows the chosen option with its group and keeps the value for the form', () => {
        renderWithProviders(
            <Form appearance="empty" showNotice={false} defaultValues={{ modello: 'vertex/gemini-4-argon' }}>
                <DropdownSelect name="modello" label="Modello" options={OPTIONS} />
            </Form>,
        );
        expect(screen.getByRole('button', { name: /Vertex AI · gemini-4-argon/ })).toBeInTheDocument();
        expect(document.querySelector('input[type="hidden"][name="modello"]')).toHaveValue('vertex/gemini-4-argon');
    });

    it('CR-173: shows the selectedLabel of the chosen option, and its row stays under its group', async () => {
        const options = [
            { label: 'sherpalab:testt', value: 'm1|sherpalab:testt', group: 'sherpalab', selectedLabel: 'sherpalab:testt' },
            { label: 'sherpalab:other', value: 'm1|sherpalab:other', group: 'sherpalab', selectedLabel: 'sherpalab:other' },
        ];
        renderWithProviders(
            <Form appearance="empty" showNotice={false} defaultValues={{ memoria: 'm1|sherpalab:testt' }}>
                <DropdownSelect name="memoria" label="Memoria" options={options} />
            </Form>,
        );
        const trigger = screen.getByRole('button', { name: 'sherpalab:testt' });
        expect(trigger.textContent).not.toContain('·');
        fireEvent.click(trigger);
        const group = await screen.findByRole('group', { name: 'sherpalab' });
        expect(within(group).getAllByRole('menuitem').map((item) => item.textContent)).toEqual(['sherpalab:testt', 'sherpalab:other']);
    });

    it('searches on label, value and group, groups the rows and writes the choice to the form', async () => {
        const changes = vi.fn();
        renderWithProviders(
            <Form appearance="empty" showNotice={false} defaultValues={{ modello: 'vertex/gemini-4-argon' }} onRecordChange={changes}>
                <DropdownSelect name="modello" label="Modello" options={OPTIONS} />
            </Form>,
        );
        const menu = await openMenu();
        // The items load after the menu opens: wait for the groups, never read them at once.
        expect((await within(menu).findAllByRole('group')).map((g) => g.getAttribute('aria-label'))).toEqual(['Vertex AI', 'Abbonamenti sul runner']);
        expect(within(menu).getAllByText('UE')).toHaveLength(2);
        fireEvent.change(within(menu).getByPlaceholderText(/Search|Cerca/), { target: { value: 'abbonamenti' } });
        await waitFor(() => expect(within(menu).getAllByRole('menuitem').map((i) => i.textContent)).toEqual(['haiku']));
        fireEvent.click(within(menu).getByRole('menuitem', { name: 'haiku' }));
        await waitFor(() => expect(changes).toHaveBeenLastCalledWith(expect.objectContaining({ modello: 'runner/claude-code:haiku' })));
        expect(document.querySelector('input[type="hidden"][name="modello"]')).toHaveValue('runner/claude-code:haiku');
    });

    // CR-170: a field `top` px from the top of an 800px viewport, a menu 900px tall.
    const menuAt = async (top: number, placement?: 'auto' | 'top' | 'bottom') => {
        Object.defineProperty(window, 'innerHeight', { configurable: true, value: 800 });
        const rect = { top, bottom: top + 36, left: 100, right: 400, width: 300, height: 36, x: 100, y: top, toJSON: () => ({}) };
        const spy = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(rect as DOMRect);
        const height = vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockReturnValue(900);
        try {
            renderWithProviders(
                <Form appearance="empty" showNotice={false} defaultValues={{ modello: 'vertex/gemini-4-argon' }}>
                    <DropdownSelect name="modello" label="Modello" options={OPTIONS} placement={placement} />
                </Form>,
            );
            return await openMenu();
        } finally {
            spy.mockRestore();
            height.mockRestore();
        }
    };

    it('opens the menu above when it does not fit below and there is more room above (CR-170)', async () => {
        const menu = await menuAt(700);
        expect(menu.style.bottom).toBe('104px');
        expect(menu.style.top).toBe('');
    });

    it('opens the menu below when there is room below, as before (CR-170)', async () => {
        const menu = await menuAt(10);
        expect(menu.style.top).toBe('50px');
        expect(menu.style.bottom).toBe('');
    });

    it('opens above once the items it loads after opening do not fit below (CR-171)', async () => {
        Object.defineProperty(window, 'innerHeight', { configurable: true, value: 800 });
        const rect = { top: 680, bottom: 716, left: 100, right: 400, width: 300, height: 36, x: 100, y: 680, toJSON: () => ({}) };
        const spy = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(rect as DOMRect);
        // As a browser: an element is as tall as the items in it (the items arrive after the menu opens).
        const height = vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockImplementation(function (this: HTMLElement) {
            return 30 + this.querySelectorAll('[role^="menuitem"], [role="option"]').length * 40;
        });
        try {
            renderWithProviders(
                <Form appearance="empty" showNotice={false} defaultValues={{ modello: 'vertex/gemini-4-argon' }}>
                    <DropdownSelect name="modello" label="Modello" options={OPTIONS} />
                </Form>,
            );
            const menu = await openMenu();
            await waitFor(() => expect(within(menu).getAllByRole('menuitem').length).toBeGreaterThan(0));
            await waitFor(() => expect(menu.style.bottom).toBe('124px'));
            expect(menu.style.top).toBe('');
        } finally {
            spy.mockRestore();
            height.mockRestore();
        }
    });

    it('always opens below with placement="bottom" (CR-170)', async () => {
        const menu = await menuAt(700, 'bottom');
        expect(menu.style.top).toBe('740px');
        expect(menu.style.bottom).toBe('');
    });
});

describe('Select stays simple', () => {
    it('is the native select, with the groups as optgroup', () => {
        renderWithProviders(
            <Form appearance="empty" showNotice={false} defaultValues={{ s: '' }}>
                <Select name="s" label="S" options={OPTIONS} />
            </Form>,
        );
        const select = document.querySelector('select[name="s"]')!;
        expect([...select.querySelectorAll('optgroup')].map((g) => g.getAttribute('label'))).toEqual(['Vertex AI', 'Abbonamenti sul runner']);
    });
});
