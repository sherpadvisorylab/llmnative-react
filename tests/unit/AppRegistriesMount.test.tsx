import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, render } from '@testing-library/react';
import React from 'react';
import { AppProvider } from '../../src/App';
import type { AppProvidersConfig } from '../../src/Config';

// The adapters of <App> are created once per mount: a mount React tries again (a child suspended before it committed,
// StrictMode) does not create them again, so a GitHub session is asked once.
describe('the adapters of a mount of <App>', () => {
    afterEach(() => vi.unstubAllGlobals());

    function session() {
        const asked: string[] = [];
        vi.stubGlobal('fetch', vi.fn(async (url: string) => {
            asked.push(String(url));
            return new Response('{}', { status: 401 });
        }));
        return () => asked.filter((url) => url.endsWith('/me')).length;
    }

    function suspendingOnce() {
        let resolve!: () => void;
        const gate = new Promise<void>((done) => { resolve = done; });
        let ready = false;
        void gate.then(() => { ready = true; });
        function Child() {
            if (!ready) React.use(gate);
            return <p>ready</p>;
        }
        return { Child, release: async () => { await act(async () => { resolve(); await gate; }); } };
    }

    it('a mount tried again before it commits, in StrictMode, creates them once', async () => {
        const meCalls = session();
        const providers = { github: { sessionUrl: '/api/auth/github' } } as AppProvidersConfig;
        const { Child, release } = suspendingOnce();
        await act(async () => {
            render(<React.StrictMode><AppProvider providers={providers}><Child /></AppProvider></React.StrictMode>);
        });
        await release();
        expect(meCalls()).toBe(1);
    });

    it('a later mount with the same providers creates its own', async () => {
        const meCalls = session();
        const providers = { github: { sessionUrl: '/api/auth/github' } } as AppProvidersConfig;
        const first = render(<AppProvider providers={providers}><p>one</p></AppProvider>);
        await act(async () => {});
        first.unmount();
        render(<AppProvider providers={providers}><p>two</p></AppProvider>);
        await act(async () => {});
        expect(meCalls()).toBe(2);
    });
});
