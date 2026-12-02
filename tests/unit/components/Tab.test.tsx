import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { Tab, TabGroup, TabItem } from '../../../src/components';

describe('Tab', () => {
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
