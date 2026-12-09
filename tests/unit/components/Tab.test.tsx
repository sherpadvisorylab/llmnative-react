import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { Tab, TabGroup, TabItem } from '../../../src/components';

describe('Tab', () => {
    it('in the vertical layouts, only breakpoint classes where the direction changes (CR-161)', () => {
        for (const layout of ['left', 'right'] as const) {
            const { container, unmount } = render(
                <Tab layout={layout}>
                    <TabItem label="One">One content</TabItem>
                </Tab>
            );
            const shell = container.querySelector('[role="tablist"]')!.parentElement!;
            const classes = [shell, ...Array.from(shell.children)].flatMap((element) => element.className.split(' '));
            expect(classes).toContain('max-md:flex-col');
            for (const base of ['flex-col', 'md:flex-row', 'order-1', 'order-2']) expect(classes).not.toContain(base);
            unmount();
        }
    });

    it('the pane scrolls on its own only in the side layouts, elsewhere the page scrolls it (CR-163)', () => {
        const pane = (layout: 'default' | 'top' | 'bottom' | 'left' | 'right') => {
            const { unmount } = render(
                <Tab layout={layout}>
                    <TabItem label="One">One content</TabItem>
                </Tab>
            );
            const classes = screen.getByText('One content').closest('div')!.className.split(' ');
            unmount();
            return classes;
        };
        for (const layout of ['default', 'top', 'bottom'] as const) {
            const classes = pane(layout);
            expect(classes).toContain('overflow-x-clip');
            for (const scroll of ['overflow-y-auto', 'overflow-x-hidden', 'h-full']) expect(classes).not.toContain(scroll);
        }
        for (const layout of ['left', 'right'] as const) expect(pane(layout)).toContain('overflow-y-auto');
    });

    it('switches the active panel when a trigger is clicked', () => {
        render(
            <Tab layout="right">
                <TabItem label="General">General content</TabItem>
                <TabItem label="SEO">SEO content</TabItem>
            </Tab>
        );

        expect(screen.getByText('General content')).toBeInTheDocument();
        fireEvent.click(screen.getByRole('tab', { name: 'SEO' }));
        expect(screen.getByText('SEO content')).toBeInTheDocument();
    });

    it('marks the active trigger with selected state', () => {
        render(
            <Tab layout="left">
                <TabItem label="Identity">Identity content</TabItem>
                <TabItem label="Branding">Branding content</TabItem>
            </Tab>
        );

        expect(screen.getByRole('tab', { name: 'Identity' })).toHaveAttribute('aria-selected', 'true');
        expect(screen.getByRole('tab', { name: 'Branding' })).toHaveAttribute('aria-selected', 'false');
    });

    it('groups the tabs with a heading per group, the first without one, and indexes across the groups (CR-158)', () => {
        const onChange = vi.fn();
        render(
            <Tab layout="left" onChange={onChange}>
                <TabItem label="Overview">Overview content</TabItem>
                <TabGroup label="Workspace">
                    <TabItem label="Connections">Connections content</TabItem>
                    <TabItem label="Memory">Memory content</TabItem>
                </TabGroup>
                <TabGroup label="App">
                    <TabItem label="Tools">Tools content</TabItem>
                </TabGroup>
            </Tab>
        );
        expect(screen.getByRole('group', { name: 'Workspace' })).toContainElement(screen.getByRole('tab', { name: 'Memory' }));
        expect(screen.getByRole('group', { name: 'App' })).toContainElement(screen.getByRole('tab', { name: 'Tools' }));
        expect(screen.getByText('Workspace', { selector: '[role="presentation"]' })).toBeInTheDocument();
        expect(screen.getAllByRole('tab').map((tab) => tab.textContent)).toEqual(['Overview', 'Connections', 'Memory', 'Tools']);

        fireEvent.click(screen.getByRole('tab', { name: 'Tools' }));
        expect(onChange).toHaveBeenCalledWith(3);
        expect(screen.getByText('Tools content')).toBeInTheDocument();
        expect(screen.getByRole('tab', { name: 'Tools' })).toHaveAttribute('aria-selected', 'true');
    });

    it('opens on a tab of a group by its index and shows no group heading in a horizontal layout', () => {
        render(
            <Tab defaultIndex={1}>
                <TabGroup label="One"><TabItem label="A">A content</TabItem></TabGroup>
                <TabGroup label="Two"><TabItem label="B">B content</TabItem></TabGroup>
            </Tab>
        );
        expect(screen.getByText('B content')).toBeInTheDocument();
        expect(screen.queryByText('One', { selector: '[role="presentation"]' })).toBeNull();
        expect(screen.getByRole('group', { name: 'Two' })).toContainElement(screen.getByRole('tab', { name: 'B' }));
    });
});
