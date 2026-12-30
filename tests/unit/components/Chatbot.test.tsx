import React, { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, screen, waitFor } from '@testing-library/react';
import { Chatbot } from '../../../src/components/widgets/Chatbot';
import type { ChatbotSubmitPayload } from '../../../src/components/widgets/Chatbot';
import { renderWithProviders } from '../../helpers/renderWithProviders';

/** Wrapper controllato minimale — Chatbot non ha uno stato di testo proprio, chi lo
 * consuma possiede `value`/`onChange` (vedi Prompt.tsx/Agentico nel CMS). */
function ControlledChatbot(props: Partial<React.ComponentProps<typeof Chatbot>> & { onSubmit: (p: ChatbotSubmitPayload) => void }) {
    const [value, setValue] = useState(props.value ?? '');
    return <Chatbot {...props} value={value} onChange={setValue} onSubmit={props.onSubmit} />;
}

describe('Chatbot', () => {
    describe('a band at the top (CR-167)', () => {
        it('is inside the border of the composer, above the textarea, and its buttons work', () => {
            const leave = vi.fn();
            renderWithProviders(<ControlledChatbot onSubmit={vi.fn()} header={<><span>Jonny (Orchestrator)</span><button type="button" onClick={leave}>Leave</button></>} />);
            const band = document.querySelector('[data-chatbot-header]') as HTMLElement;
            expect(band).not.toBeNull();
            expect(band.textContent).toContain('Jonny (Orchestrator)');
            const textarea = screen.getByRole('textbox');
            // The band comes before the textarea, in the same border.
            expect(band.compareDocumentPosition(textarea) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
            expect(band.closest('.rounded-xl')).toBe(textarea.closest('.rounded-xl'));
            fireEvent.click(screen.getByRole('button', { name: 'Leave' }));
            expect(leave).toHaveBeenCalledTimes(1);
        });

        it('takes its classes, and without a header there is no band', () => {
            const { unmount } = renderWithProviders(<ControlledChatbot onSubmit={vi.fn()} header="Agent" headerClassName="my-band" />);
            expect(document.querySelector('[data-chatbot-header]')?.className).toBe('my-band');
            unmount();
            renderWithProviders(<ControlledChatbot onSubmit={vi.fn()} />);
            expect(document.querySelector('[data-chatbot-header]')).toBeNull();
        });
    });

    it('renders with no Form ancestor and lets the user type freely', () => {
        renderWithProviders(<ControlledChatbot onSubmit={vi.fn()} placeholder="Say something…" />);

        const textarea = screen.getByPlaceholderText('Say something…');
        fireEvent.change(textarea, { target: { value: 'Hello there' } });

        expect(textarea).toHaveValue('Hello there');
    });

    it('submits the current text on Run click', () => {
        const onSubmit = vi.fn();
        renderWithProviders(<ControlledChatbot onSubmit={onSubmit} value="Migrate old redirects" />);

        fireEvent.click(screen.getByRole('button', { name: /Run/i }));

        expect(onSubmit).toHaveBeenCalledTimes(1);
        expect(onSubmit.mock.calls[0][0]).toMatchObject({ text: 'Migrate old redirects', files: [] });
    });

    it('submits on Enter (without shift) when no slash-commands are configured', () => {
        const onSubmit = vi.fn();
        renderWithProviders(<ControlledChatbot onSubmit={onSubmit} value="quick message" />);

        fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Enter', shiftKey: false });

        expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    it('attaches a file, previews it, forwards it on submit, and clears it after', async () => {
        const onSubmit = vi.fn();
        renderWithProviders(<ControlledChatbot onSubmit={onSubmit} value="see attached" attachments />);

        const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement | null;
        expect(fileInput).not.toBeNull();

        const file = new File(['old-path,new-path\n/a,/b'], 'redirects.csv', { type: 'text/csv' });
        fireEvent.change(fileInput!, { target: { files: [file] } });

        await waitFor(() => {
            expect(screen.getByText('redirects.csv')).toBeInTheDocument();
        });

        fireEvent.click(screen.getByRole('button', { name: /Run/i }));

        expect(onSubmit).toHaveBeenCalledTimes(1);
        const payload = onSubmit.mock.calls[0][0] as ChatbotSubmitPayload;
        expect(payload.files).toHaveLength(1);
        expect(payload.files[0].name).toBe('redirects.csv');

        await waitFor(() => {
            expect(screen.queryByText('redirects.csv')).not.toBeInTheDocument();
        });
    });

    it('reports the selected model on submit and via onModelChange', async () => {
        const onSubmit = vi.fn();
        const onModelChange = vi.fn();
        renderWithProviders(
            <ControlledChatbot
                onSubmit={onSubmit}
                value="hi"
                models={[{ label: 'Claude Sonnet', value: 'anthropic/claude-sonnet-4-0' }, { label: 'GPT-4o', value: 'openai/gpt-4o' }]}
                selectedModel="anthropic/claude-sonnet-4-0"
                onModelChange={onModelChange}
            />
        );

        // The trigger says the name of the model picked (CR-121).
        fireEvent.click(screen.getAllByText('Claude Sonnet')[0]);
        fireEvent.click(await screen.findByText('GPT-4o'));
        expect(onModelChange).toHaveBeenCalledWith('openai/gpt-4o');

        fireEvent.click(screen.getByRole('button', { name: /Run/i }));
        expect(onSubmit.mock.calls[0][0]).toMatchObject({ model: 'anthropic/claude-sonnet-4-0' });
    });

    it('says when the menu of the models opens (CR-177)', async () => {
        const onModelMenuOpen = vi.fn();
        renderWithProviders(
            <ControlledChatbot onSubmit={vi.fn()} value="hi" models={[{ label: 'GPT-4o', value: 'openai/gpt-4o' }]} selectedModel="openai/gpt-4o" onModelMenuOpen={onModelMenuOpen} />
        );
        expect(onModelMenuOpen).not.toHaveBeenCalled();
        fireEvent.click(screen.getAllByText('GPT-4o')[0]);
        await screen.findAllByRole('option').catch(() => undefined);
        expect(onModelMenuOpen).toHaveBeenCalledTimes(1);
    });

    it('a provider whose models were not read says so in its group, a row that cannot be picked (CR-176)', async () => {
        const onModelChange = vi.fn();
        renderWithProviders(
            <ControlledChatbot
                onSubmit={vi.fn()}
                value="hi"
                models={[
                    { label: 'GPT-4o', value: 'openai/gpt-4o', group: 'OpenAI' },
                    { label: 'Models not read from the provider', value: '__unavailable:anthropic', group: 'Anthropic', groupBadge: { label: 'Error', variant: 'danger' }, unavailable: true },
                ]}
                selectedModel="openai/gpt-4o"
                onModelChange={onModelChange}
            />
        );
        fireEvent.click(screen.getAllByText('GPT-4o')[0]);
        expect(await screen.findByText('Error')).toBeTruthy();
        fireEvent.click(await screen.findByText('Models not read from the provider'));
        expect(onModelChange).not.toHaveBeenCalled();
    });

    it('puts the model picker of the app in place of its own menu, and still submits the model picked (CR-169)', () => {
        const onSubmit = vi.fn();
        renderWithProviders(
            <ControlledChatbot
                onSubmit={onSubmit}
                value="hi"
                models={[{ label: 'Claude Sonnet', value: 'anthropic/claude-sonnet-4-0' }]}
                selectedModel="anthropic/claude-sonnet-4-0"
                modelPicker={<span data-testid="app-picker">mine</span>}
            />
        );

        expect(screen.getByTestId('app-picker')).toBeTruthy();
        expect(screen.queryByText('Claude Sonnet')).toBeNull();
        fireEvent.click(screen.getByRole('button', { name: /Run/i }));
        expect(onSubmit.mock.calls[0][0]).toMatchObject({ model: 'anthropic/claude-sonnet-4-0' });
    });

    it('shows the name of the model picked, and the badge of each group on the right of its header (CR-121)', async () => {
        const opaque = JSON.stringify({ provider: 'claude-code', model: 'claude-opus-5-5' });
        renderWithProviders(
            <ControlledChatbot
                onSubmit={vi.fn()}
                models={[
                    { label: 'Claude Opus 5.5', value: opaque, group: 'Claude Code', groupBadge: { label: 'Subscription', variant: 'info' } },
                    { label: 'DeepSeek V4.1 Flash', value: 'opencode/deepseek-v4.1-flash', group: 'OpenCode Zen', groupBadge: { label: 'Pay as you go' } },
                    { label: 'GPT-4o', value: 'openai/gpt-4o', group: 'OpenAI' },
                ]}
                selectedModel={opaque}
            />
        );

        // The name, never the value cut after its last slash.
        fireEvent.click(screen.getAllByText('Claude Opus 5.5')[0]);
        expect(await screen.findByText('Subscription')).toBeInTheDocument();
        expect(screen.getByText('Pay as you go')).toBeInTheDocument();
        expect(screen.getByText('Claude Code').closest('[class*="sticky"]')).toContainElement(screen.getByText('Subscription'));
        // A group without a badge: its name only.
        expect(screen.getByText('OpenAI').className).toContain('sticky');
    });

    it('searches the models on name, value and group, keeping the groups (CR-137)', async () => {
        const onModelChange = vi.fn();
        renderWithProviders(
            <ControlledChatbot
                onSubmit={vi.fn()}
                models={[
                    { label: 'gpt-oss-120b', value: 'groq/openai/gpt-oss-120b', group: 'Groq' },
                    { label: 'deepseek-flash', value: 'deepseek/deepseek-flash', group: 'DeepSeek' },
                    { label: 'Gemini Flash', value: 'vertex/gemini-flash', group: 'Vertex AI' },
                ]}
                onModelChange={onModelChange}
                modelPlaceholder="Choose a model"
            />
        );
        fireEvent.click(screen.getByText('Choose a model'));
        const search = await screen.findByPlaceholderText(/Search|Cerca/);
        fireEvent.change(search, { target: { value: 'flash' } });
        await waitFor(() => expect(screen.getAllByRole('menuitem').map((i) => i.textContent)).toEqual(['deepseek-flash', 'Gemini Flash']));
        expect(screen.getAllByRole('group').map((g) => g.getAttribute('aria-label'))).toEqual(['DeepSeek', 'Vertex AI']);
        fireEvent.change(search, { target: { value: 'vertex' } });
        fireEvent.click(await screen.findByRole('menuitem', { name: 'Gemini Flash' }));
        expect(onModelChange).toHaveBeenCalledWith('vertex/gemini-flash');
    });

    it('shows the name of a model with what the provider calls it, and finds it by either (CR-175)', async () => {
        const onModelChange = vi.fn();
        renderWithProviders(
            <ControlledChatbot
                onSubmit={vi.fn()}
                models={[
                    { label: 'Claude Opus 4.5', detail: 'opus', value: 'claude-code/opus', group: 'Claude Code' },
                    { label: 'DeepSeek V4.1 Flash', detail: 'deepseek-v4.1-flash', value: 'opencode/deepseek-v4.1-flash', group: 'OpenCode' },
                    { label: 'custom-model', value: 'openai-compatible/custom-model', group: 'Custom' },
                ]}
                onModelChange={onModelChange}
                modelPlaceholder="Choose a model"
            />
        );
        fireEvent.click(screen.getByText('Choose a model'));
        await waitFor(() => expect(screen.getAllByRole('menuitem').map((i) => i.textContent)).toEqual(['Claude Opus 4.5opus', 'DeepSeek V4.1 Flashdeepseek-v4.1-flash', 'custom-model']));
        const search = await screen.findByPlaceholderText(/Search|Cerca/);
        fireEvent.change(search, { target: { value: 'opus' } });
        await waitFor(() => expect(screen.getAllByRole('menuitem').map((i) => i.textContent)).toEqual(['Claude Opus 4.5opus']));
        fireEvent.change(search, { target: { value: 'v4.1-flash' } });
        await waitFor(() => expect(screen.getAllByRole('menuitem').map((i) => i.textContent)).toEqual(['DeepSeek V4.1 Flashdeepseek-v4.1-flash']));
        fireEvent.click(screen.getAllByRole('menuitem')[0]);
        expect(onModelChange).toHaveBeenCalledWith('opencode/deepseek-v4.1-flash');
    });

    it('shows per-1M input/output prices, highlights free models and flags missing prices', async () => {
        renderWithProviders(
            <ControlledChatbot
                onSubmit={vi.fn()}
                models={[
                    { label: 'Paid', value: 'openai/gpt-5-mini', pricing: { input: 0.25, output: 2, currency: 'USD', source: 'models.dev' } },
                    { label: 'Free', value: 'opencode/big-pickle', pricing: { input: 0, output: 0, currency: 'USD', source: 'models.dev' } },
                    { label: 'Unknown', value: 'glm/glm-z1-preview', pricing: null },
                    { label: 'No pricing data', value: 'custom/x' },
                ]}
                modelPlaceholder="Choose a model"
            />
        );

        fireEvent.click(screen.getByText('Choose a model'));

        expect(await screen.findByText('$0.25 / $2')).toBeInTheDocument();
        expect(screen.getByText('$0 / $0')).toBeInTheDocument();
        expect(screen.getByText('Free').closest('button')?.className).toContain('bg-success/10');
        expect(screen.getByText('Paid').closest('button')?.className).not.toContain('bg-success/10');
        expect(screen.getAllByText('Price not found')).toHaveLength(1);
        expect(screen.getByText('Unknown').closest('button')).toHaveTextContent('Price not found');
    });

    it('lists grouped models under one sticky header per group, in first-appearance order', async () => {
        const onModelChange = vi.fn();
        renderWithProviders(
            <ControlledChatbot
                onSubmit={vi.fn()}
                models={[
                    { label: 'gpt-oss-120b', value: 'groq/openai/gpt-oss-120b', group: 'Groq' },
                    { label: 'deepseek-flash', value: 'deepseek/deepseek-flash', group: 'DeepSeek' },
                    { label: 'gpt-oss-20b', value: 'groq/openai/gpt-oss-20b', group: 'Groq' },
                ]}
                onModelChange={onModelChange}
                modelPlaceholder="Choose a model"
            />
        );

        fireEvent.click(screen.getByText('Choose a model'));

        await screen.findByText('gpt-oss-20b');
        const menu = screen.getByRole('menu');
        const texts = Array.from(menu.querySelectorAll('div, button')).map((el) => el.textContent).filter((t) => t && !t.includes('\n'));
        expect(texts.filter((t) => ['Groq', 'DeepSeek', 'gpt-oss-120b', 'gpt-oss-20b', 'deepseek-flash'].includes(t!)))
            .toEqual(['Groq', 'gpt-oss-120b', 'gpt-oss-20b', 'DeepSeek', 'deepseek-flash']);
        expect(screen.getByText('Groq').className).toContain('sticky');

        fireEvent.click(screen.getByText('gpt-oss-20b'));
        expect(onModelChange).toHaveBeenCalledWith('groq/openai/gpt-oss-20b');
    });

    it('shows a disabled spinner while running without an onStop handler (no abort capability)', () => {
        renderWithProviders(<ControlledChatbot onSubmit={vi.fn()} value="working…" running />);
        expect(screen.getByRole('button', { name: /Stop/i })).toBeDisabled();
    });

    it('lets the caller stop an in-flight run when onStop is provided', () => {
        const onStop = vi.fn();
        renderWithProviders(<ControlledChatbot onSubmit={vi.fn()} value="working…" running onStop={onStop} />);

        const stopButton = screen.getByRole('button', { name: /Stop/i });
        expect(stopButton).not.toBeDisabled();
        fireEvent.click(stopButton);
        expect(onStop).toHaveBeenCalledTimes(1);
    });

    it('respects the disabled prop regardless of text content', () => {
        const onSubmit = vi.fn();
        renderWithProviders(<ControlledChatbot onSubmit={onSubmit} value="" disabled />);
        expect(screen.getByRole('button', { name: /Run/i })).toBeDisabled();
    });

    it('attaches files dropped onto the composer and forwards them on submit', async () => {
        const onSubmit = vi.fn();
        renderWithProviders(<ControlledChatbot onSubmit={onSubmit} value="see dropped file" attachments />);

        const file = new File(['old-path,new-path\n/a,/b'], 'dropped.csv', { type: 'text/csv' });
        const dataTransfer = { types: ['Files'], files: [file] };

        fireEvent.dragEnter(screen.getByRole('textbox'), { dataTransfer });
        expect(screen.getByText('Drop files to attach')).toBeInTheDocument();

        fireEvent.drop(screen.getByRole('textbox'), { dataTransfer });

        await waitFor(() => {
            expect(screen.getByText('dropped.csv')).toBeInTheDocument();
        });
        expect(screen.queryByText('Drop files to attach')).not.toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: /Run/i }));
        const payload = onSubmit.mock.calls[0][0] as ChatbotSubmitPayload;
        expect(payload.files.map((f) => f.name)).toEqual(['dropped.csv']);
    });

    it('attaches an image pasted from the clipboard (a screenshot), named, and leaves pasted text alone (CR-124)', async () => {
        const onSubmit = vi.fn();
        renderWithProviders(<ControlledChatbot onSubmit={onSubmit} value="look" attachments />);
        const shot = new File(['png'], 'image.png', { type: 'image/png' });
        const pasted = fireEvent.paste(screen.getByRole('textbox'), { clipboardData: { items: [{ kind: 'file', getAsFile: () => shot }] } });
        expect(pasted).toBe(false);
        // Shown as its preview.
        await waitFor(() => expect(screen.getByAltText(/^pasted-\d{14}\.png$/)).toBeInTheDocument());
        // Text in the clipboard is pasted as text: nothing attached, the browser does it.
        expect(fireEvent.paste(screen.getByRole('textbox'), { clipboardData: { items: [{ kind: 'string', getAsFile: () => null }] } })).toBe(true);
        fireEvent.click(screen.getByRole('button', { name: /Run/i }));
        const payload = onSubmit.mock.calls[0][0] as ChatbotSubmitPayload;
        expect(payload.files).toHaveLength(1);
        expect(payload.files[0]).toMatchObject({ type: 'image/png' });
        expect(payload.files[0].name).toMatch(/^pasted-\d{14}\.png$/);
    });

    it('takes nothing from the clipboard without attachments enabled', () => {
        renderWithProviders(<ControlledChatbot onSubmit={vi.fn()} value="" attachments={false} />);
        const shot = new File(['png'], 'image.png', { type: 'image/png' });
        expect(fireEvent.paste(screen.getByRole('textbox'), { clipboardData: { items: [{ kind: 'file', getAsFile: () => shot }] } })).toBe(true);
        expect(screen.queryByAltText(/pasted-/)).not.toBeInTheDocument();
    });

    it('ignores non-file drags and never shows the drop overlay without attachments enabled', () => {
        renderWithProviders(<ControlledChatbot onSubmit={vi.fn()} value="" attachments={false} />);
        const dataTransfer = { types: ['Files'], files: [new File(['x'], 'x.txt', { type: 'text/plain' })] };

        fireEvent.dragEnter(screen.getByRole('textbox'), { dataTransfer });
        expect(screen.queryByText('Drop files to attach')).not.toBeInTheDocument();
    });

    it('runs a button action, shows its label when asked and can disable it (CR-107)', () => {
        const finish = vi.fn();
        const { rerender } = renderWithProviders(
            <ControlledChatbot onSubmit={vi.fn()} actions={[{ key: 'finish', icon: 'git-pull-request', label: 'Finish', onClick: finish, showLabel: true }]} />,
        );

        const button = screen.getByRole('button', { name: 'Finish' });
        expect(button).toHaveTextContent('Finish');
        fireEvent.click(button);
        expect(finish).toHaveBeenCalledTimes(1);

        rerender(<ControlledChatbot onSubmit={vi.fn()} actions={[{ key: 'finish', icon: 'git-pull-request', label: 'Finish', onClick: finish, disabled: true }]} />);
        expect(screen.getByRole('button', { name: 'Finish' })).toBeDisabled();
    });
    describe('slash commands (CR-111)', () => {
        const commands = [
            { name: 'plan', description: 'Write the release plan', icon: 'list' },
            { name: 'review', description: 'Check the open changes' },
            { name: 'bare' },
        ];

        const openMenu = (textarea: HTMLElement, value = '/') => {
            fireEvent.keyDown(textarea, { key: '/' });
            fireEvent.change(textarea, { target: { value } });
        };

        it('a button opens the menu of the commands, the trigger written at the caret (CR-165)', async () => {
            const onSubmit = vi.fn();
            renderWithProviders(<ControlledChatbot onSubmit={onSubmit} commands={commands} commandsButton />);
            const textarea = screen.getByRole('textbox') as HTMLTextAreaElement;
            fireEvent.change(textarea, { target: { value: 'please' } });
            textarea.selectionStart = textarea.selectionEnd = 6;

            fireEvent.click(screen.getByRole('button', { name: 'Commands' }));
            expect(textarea).toHaveValue('please /');
            expect(textarea).toHaveFocus();
            const plan = await screen.findByRole('menuitem', { name: /\/plan/ });
            expect(plan).toBeInTheDocument();

            // Chosen from the menu it opened: as when "/" is typed.
            fireEvent.keyDown(textarea, { key: 'Enter' });
            await waitFor(() => expect(textarea).toHaveValue('please /plan '));
            fireEvent.click(screen.getByRole('button', { name: /Run/i }));
            expect(onSubmit.mock.calls[0][0]).toMatchObject({ text: 'please /plan ' });
        });

        it('the button has the label and icon given, and is not there without commands or without asking for it (CR-165)', () => {
            const { unmount } = renderWithProviders(<ControlledChatbot onSubmit={vi.fn()} commands={commands} commandsButton={{ label: 'Sub agents', icon: 'bot' }} />);
            expect(screen.getByRole('button', { name: 'Sub agents' })).toBeInTheDocument();
            unmount();
            const second = renderWithProviders(<ControlledChatbot onSubmit={vi.fn()} commands={commands} />);
            expect(screen.queryByRole('button', { name: 'Commands' })).not.toBeInTheDocument();
            second.unmount();
            renderWithProviders(<ControlledChatbot onSubmit={vi.fn()} commands={[]} commandsButton />);
            expect(screen.queryByRole('button', { name: 'Commands' })).not.toBeInTheDocument();
        });

        it('shows each command description as a muted line under its name', async () => {
            renderWithProviders(<ControlledChatbot onSubmit={vi.fn()} commands={commands} />);
            openMenu(screen.getByRole('textbox'));

            const plan = await screen.findByRole('menuitem', { name: /\/plan/ });
            expect(plan).toHaveTextContent('Write the release plan');
            const description = screen.getByText('Write the release plan');
            expect(description).toHaveClass('text-muted-foreground', 'truncate');
            expect(plan).toHaveAttribute('title', '/plan — Write the release plan');

            const bare = screen.getByRole('menuitem', { name: '/bare' });
            expect(bare).toHaveTextContent(/^\/bare$/);
            expect(bare).not.toHaveAttribute('title');
        });

        it('shows a command by its label, under the heading of its group, and runs it by its name (CR-168)', async () => {
            const handler = vi.fn(() => '');
            const grouped = [
                { name: 'back', label: 'Jonny (Orchestrator)', icon: 'undo-2', group: 'Back to the agent', handler },
                { name: 'shop/delivery/anna', label: 'Anna (analyst)', group: 'Delivery (shop)', handler },
                { name: 'shop/delivery/leo', label: 'Leo (architect)', avatar: <span data-testid="leo" />, group: 'Delivery (shop)', handler },
                { name: 'help' },
            ];
            renderWithProviders(<ControlledChatbot onSubmit={vi.fn()} commands={grouped} />);
            const textarea = screen.getByRole('textbox');
            openMenu(textarea);

            const menu = await screen.findByRole('menu');
            // No search row under the threshold, unless asked for.
            expect(menu.querySelector('[data-context-menu-search]')).toBeNull();
            // Commands without a group first, then one heading per group in order of appearance.
            const texts = Array.from(menu.querySelectorAll('[role="menuitem"], .sticky')).map((node) => node.textContent);
            expect(texts).toEqual(['/help', 'Back to the agent', '/Jonny (Orchestrator)', 'Delivery (shop)', '/Anna (analyst)', '/Leo (architect)']);

            // A picture in place of the icon.
            expect(screen.getByRole('menuitem', { name: '/Leo (architect)' }).querySelector('[data-testid="leo"]')).not.toBeNull();
            fireEvent.mouseDown(screen.getByRole('menuitem', { name: '/Anna (analyst)' }));
            await waitFor(() => expect(handler).toHaveBeenCalledTimes(1));
        });

        it('with commandsSearchable, a search row on top mirrors the text typed and the empty groups lose their heading (CR-168)', async () => {
            const grouped = [
                { name: 'back', label: 'Jonny (Orchestrator)', group: 'Back to the agent' },
                { name: 'shop/delivery/anna', label: 'Anna (analyst)', group: 'Delivery (shop)' },
            ];
            renderWithProviders(<ControlledChatbot onSubmit={vi.fn()} commands={grouped} commandsSearchable />);
            const textarea = screen.getByRole('textbox');

            openMenu(textarea);
            const menu = await screen.findByRole('menu');
            const search = menu.querySelector('[data-context-menu-search]') as HTMLElement;
            expect(search).toHaveTextContent('Search…');

            openMenu(textarea, '/analy');
            await waitFor(() => expect(screen.getAllByRole('menuitem')).toHaveLength(1));
            expect(screen.getByRole('menu').querySelector('[data-context-menu-search]')).toHaveTextContent('analy');
            expect(screen.queryByText('Back to the agent')).not.toBeInTheDocument();
            expect(screen.getByText('Delivery (shop)')).toBeInTheDocument();
        });

        it('filters the commands by their description as well as their name', async () => {
            renderWithProviders(<ControlledChatbot onSubmit={vi.fn()} commands={commands} />);
            const textarea = screen.getByRole('textbox');

            openMenu(textarea, '/release');
            await waitFor(() => expect(screen.getAllByRole('menuitem')).toHaveLength(1));
            expect(screen.getByRole('menuitem')).toHaveTextContent('/plan');

            openMenu(textarea, '/rev');
            await waitFor(() => expect(screen.getAllByRole('menuitem')).toHaveLength(1));
            expect(screen.getByRole('menuitem')).toHaveTextContent('/review');
        });

        it('inserts "/name " for a command without a handler and sends the text as it is', async () => {
            const onSubmit = vi.fn();
            renderWithProviders(<ControlledChatbot onSubmit={onSubmit} commands={commands} />);
            const textarea = screen.getByRole('textbox') as HTMLTextAreaElement;

            openMenu(textarea, '/pl');
            await screen.findByRole('menuitem', { name: /\/plan/ });
            fireEvent.keyDown(textarea, { key: 'Enter' });

            await waitFor(() => expect(textarea).toHaveValue('/plan '));
            expect(screen.queryByRole('menu')).not.toBeInTheDocument();
            expect(onSubmit).not.toHaveBeenCalled();

            // The owner's state follows the inserted text (not only the DOM): sending right away
            // carries "/plan ", not the "/pl" typed before the choice.
            fireEvent.click(screen.getByRole('button', { name: /Run/i }));
            expect(onSubmit).toHaveBeenCalledTimes(1);
            expect(onSubmit.mock.calls[0][0]).toMatchObject({ text: '/plan ' });

            fireEvent.change(textarea, { target: { value: '/plan the 2.0 release' } });
            fireEvent.click(screen.getByRole('button', { name: /Run/i }));

            expect(onSubmit).toHaveBeenCalledTimes(2);
            expect(onSubmit.mock.calls[1][0]).toMatchObject({ text: '/plan the 2.0 release', files: [] });
        });

        it('sends on Enter while the command menu is closed; Shift+Enter and IME composition do not', () => {
            const onSubmit = vi.fn();
            renderWithProviders(<ControlledChatbot onSubmit={onSubmit} commands={commands} />);
            const textarea = screen.getByRole('textbox');

            fireEvent.change(textarea, { target: { value: 'ship it' } });
            expect(screen.queryByRole('menu')).not.toBeInTheDocument();

            fireEvent.keyDown(textarea, { key: 'Enter', shiftKey: true });
            fireEvent.keyDown(textarea, { key: 'Enter', isComposing: true });
            expect(onSubmit).not.toHaveBeenCalled();

            fireEvent.keyDown(textarea, { key: 'Enter' });
            expect(onSubmit).toHaveBeenCalledTimes(1);
            expect(onSubmit.mock.calls[0][0]).toMatchObject({ text: 'ship it' });
        });

        it('selects the highlighted command on Enter while the menu is open, without sending', async () => {
            const onSubmit = vi.fn();
            renderWithProviders(<ControlledChatbot onSubmit={onSubmit} commands={commands} />);
            const textarea = screen.getByRole('textbox') as HTMLTextAreaElement;

            openMenu(textarea, '/rev');
            await screen.findByRole('menuitem', { name: /\/review/ });
            fireEvent.keyDown(textarea, { key: 'Enter' });

            await waitFor(() => expect(textarea).toHaveValue('/review '));
            expect(onSubmit).not.toHaveBeenCalled();

            fireEvent.keyDown(textarea, { key: 'Enter' });
            expect(onSubmit).toHaveBeenCalledTimes(1);
            expect(onSubmit.mock.calls[0][0]).toMatchObject({ text: '/review ' });
        });
    });
});
