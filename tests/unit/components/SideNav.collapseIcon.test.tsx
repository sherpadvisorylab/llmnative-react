import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import SideNav from '../../../src/components/blocks/SideNav';
import { IconProvider } from '../../../src/providers/icon/IconProviderContext';
import { PhosphorIconProvider } from '../../../src/providers/icon/PhosphorIconProvider';
import { I18nProvider } from '../../../src/I18n';

// CR-162 — the button of the sidebar shows the panel to close it while open and to open it while collapsed.
describe('SideNav collapse icon (CR-162)', () => {
    const icona = (button: HTMLElement) => button.querySelector('svg')?.getAttribute('class') ?? '';

    for (const placement of ['footer', 'header'] as const) {
        it(`shows panel-left-close while open and panel-left-open while collapsed (${placement})`, async () => {
            render(
                <I18nProvider><IconProvider config="lucide">
                    <MemoryRouter initialEntries={['/']}>
                        <SideNav header={<span>Logo</span>} collapseButtonPlacement={placement} items={[{ path: '/', title: 'Home', icon: 'house' }]} />
                    </MemoryRouter>
                </IconProvider></I18nProvider>
            );
            const chiudi = screen.getByRole('button', { name: 'Collapse sidebar' });
            await waitFor(() => expect(icona(chiudi)).toContain('lucide-panel-left-close'));
            fireEvent.click(chiudi);
            const apri = screen.getByRole('button', { name: 'Expand sidebar' });
            await waitFor(() => expect(icona(apri)).toContain('lucide-panel-left-open'));
            expect(icona(apri)).not.toContain('chevrons');
        });
    }

    it('resolves both names with Phosphor, as two icons', () => {
        const phosphor = new PhosphorIconProvider();
        const chiudi = phosphor.resolve('panel-left-close');
        const apri = phosphor.resolve('panel-left-open');
        expect(chiudi).not.toBeNull();
        expect(apri).not.toBeNull();
        expect(apri).not.toBe(chiudi);
    });
});
