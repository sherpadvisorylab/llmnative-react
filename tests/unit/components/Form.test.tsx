import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { screen, fireEvent, waitFor, act } from '@testing-library/react';
import React from 'react';

vi.mock('../../../src/Config', () => ({
    getConfig: vi.fn(() => ({})),
    onConfigChange: vi.fn(),
    default: {},
}));
vi.mock('../../../src/providers/firebase-init', () => ({ default: vi.fn(), getSafeAuth: vi.fn() }));
vi.mock('../../../src/Theme', () => ({
    useMotionRegistry: vi.fn(() => ({})),
    useTheme: vi.fn(() => ({
        Card:          { wrapClass: '', className: '', headerClass: '', bodyClass: '', footerClass: '', showLoader: false },
        Loader:        { wrapClass: '', className: '', icon: '', title: '', description: '' },
        Modal:         { size: 'md', position: 'center', wrapClass: '', className: '', headerClass: '', titleClass: '', bodyClass: '', footerClass: '', iconExpand: '', iconCollapse: '' },
        ActionButton:  { className: '', badgeClass: '' },
        LoadingButton: { className: '', badgeClass: '', spinnerClass: '' },
        Badge:         { className: '' },
        Alert:         { className: '' },
        Table:         { wrapClass: '', scrollClass: '', className: '', headerClass: '', bodyClass: '', footerClass: '', selectedClass: '' },
        Select:        { wrapClass: '', className: '' },
        Autocomplete:  { wrapClass: '', className: '' },
        Form: {
            wrapClass: '',
            buttonSaveClass: '', buttonDeleteClass: '', buttonBackClass: '',
            Card: { headerClass: '', bodyClass: '', footerClass: '' },
            i18n: { headerAdd: '', headerEdit: '', headerNewRecord: '', buttonSave: 'Save', buttonDelete: 'Delete', buttonBack: 'Back', noticeRequiredFields: '' },
        },
        Grid: {
            i18n: { buttonAdd: 'Add', headerAdd: '', headerEdit: '' },
            Table:   { wrapperClass: '', className: '', headerClass: '', bodyClass: '', footerClass: '', scrollClass: '', selectedClass: '' },
            Gallery: { wrapperClass: '', scrollClass: '', headerClass: '', bodyClass: '', footerClass: '', selectedClass: '', gutterSize: 0, rowCols: 3 },
            Card:    { className: '', headerClass: '', bodyClass: '', footerClass: '' },
            Modal:   { size: 'md', position: 'center', wrapClass: '', className: '', headerClass: '', titleClass: '', bodyClass: '', footerClass: '' },
        },
    })),
    ThemeProvider: ({ children }: any) => children,
}));

import Form, { useFieldValidation, useFormContext } from '../../../src/components/widgets/Form';
import { ActionButton } from '../../../src/components/ui/Buttons';
import { Input, Tel, TextArea } from '../../../src/components/ui/fields/Input';
import { UploadImage } from '../../../src/components/ui/fields/Upload';
import { StorageProvider } from '../../../src/providers/storage/StorageProviderContext';
import type { StorageProviderAdapter } from '../../../src/providers/storage/StorageProvider';
import { MockDataProvider } from '../../../src/providers/data/mock';
import { renderWithProviders } from '../../helpers/renderWithProviders';
import { useFormController } from '../../../src/components/widgets/form-controller';

beforeEach(() => {
    localStorage.clear();
});

afterEach(() => {
    vi.useRealTimers();
});

// â”€â”€ defaultValues (FormData path â€” no DB read) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

describe('Form â€” defaultValues', () => {
    it('renders children inside a form element', () => {
        renderWithProviders(
            <Form defaultValues={{}}>
                <Input name="name" label="Name" />
            </Form>
        );
        expect(screen.getByRole('textbox')).toBeInTheDocument();
    });

    it('pre-fills fields from defaultValues', () => {
        renderWithProviders(
            <Form defaultValues={{ email: 'test@example.com' }}>
                <Input name="email" label="Email" />
            </Form>
        );
        expect(screen.getByDisplayValue('test@example.com')).toBeInTheDocument();
    });

    it('reflects user edits in the field', () => {
        renderWithProviders(
            <Form defaultValues={{ title: '' }}>
                <Input name="title" label="Title" />
            </Form>
        );
        const input = screen.getByRole('textbox') as HTMLInputElement;
        fireEvent.change(input, { target: { name: 'title', value: 'Hello' } });
        expect(input.value).toBe('Hello');
    });

    it('supports CSS-only floating labels for inputs and textareas', () => {
        renderWithProviders(
            <Form defaultValues={{ title: '', description: '' }}>
                <Input name="title" label="Title" labelMode="floating" />
                <TextArea name="description" label="Description" labelMode="floating" />
            </Form>
        );

        const title = screen.getByLabelText('Title') as HTMLInputElement;
        const description = screen.getByLabelText('Description') as HTMLTextAreaElement;

        expect(title.placeholder).toBe(' ');
        expect(description.placeholder).toBe(' ');
    });

    it('renders Save button', () => {
        renderWithProviders(
            <Form defaultValues={{}} path="/items" keyGenerator={() => 'new'}>
                <Input name="x" />
            </Form>
        );
        expect(screen.getByRole('button', { name: /save|salva/i })).toBeInTheDocument();
    });

    it('keeps Save disabled until the record changes', () => {
        renderWithProviders(
            <Form defaultValues={{ title: 'Original' }} path="/items/item_1">
                <Input name="title" label="Title" />
            </Form>
        );

        const saveButton = screen.getByRole('button', { name: /save|salva/i }) as HTMLButtonElement;
        const input = screen.getByRole('textbox') as HTMLInputElement;

        expect(saveButton.disabled).toBe(true);

        fireEvent.change(input, { target: { name: 'title', value: 'Updated' } });
        expect(saveButton.disabled).toBe(false);

        fireEvent.change(input, { target: { name: 'title', value: 'Original' } });
        expect(saveButton.disabled).toBe(true);
    });
});

// â”€â”€ path â€” existing record (FormDatabase path) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

describe('Form â€” loading from DataProvider', () => {
    it('shows loading state then renders record fields', async () => {
        const provider = new MockDataProvider({
            '/users': { u1: { name: 'Alice', role: 'admin' } },
        });
        renderWithProviders(
            <Form path="/users/u1">
                <Input name="name" label="Name" />
                <Input name="role" label="Role" />
            </Form>,
            { provider }
        );

        // Loading spinner shown initially
        expect(screen.getByText(/loading/i)).toBeInTheDocument();

        // After read resolves, fields are pre-filled
        await waitFor(() => {
            expect(screen.getByDisplayValue('Alice')).toBeInTheDocument();
        });
        expect(screen.getByDisplayValue('admin')).toBeInTheDocument();
    });
});

// â”€â”€ save â€” writes to DataProvider â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

describe('Form â€” save', () => {
    it('calls provider.set() with form data on save', async () => {
        const provider = new MockDataProvider();

        renderWithProviders(
            <Form
                path="/products/new_id"
                defaultValues={{ title: 'Widget' }}
            >
                <Input name="title" label="Title" />
            </Form>,
            { provider }
        );

        const saveBtn = screen.getByRole('button', { name: /save|salva/i });
        fireEvent.change(screen.getByRole('textbox'), { target: { name: 'title', value: 'Widget updated' } });
        fireEvent.click(saveBtn);

        await waitFor(async () => {
            const saved = await provider.read('/products/new_id');
            expect(saved).toMatchObject({ title: 'Widget updated' });
        });
    });

    it('calls onComplete after save', async () => {
        const onComplete = vi.fn(async () => false);
        const provider = new MockDataProvider();

        renderWithProviders(
            <Form
                path="/items/item_1"
                defaultValues={{ _key: 'item_1', name: 'Test' }}
                onComplete={onComplete}
            >
                <Input name="name" />
            </Form>,
            { provider }
        );

        const input = screen.getByRole('textbox') as HTMLInputElement;
        fireEvent.change(input, { target: { name: 'name', value: 'Test updated' } });
        fireEvent.click(screen.getByRole('button', { name: /save|salva/i }));

        await waitFor(() => {
            expect(onComplete).toHaveBeenCalledWith(
                expect.objectContaining({ action: 'update' })
            );
        });
    });

    it('renders the save notice as sticky when noticeAnchorRef is provided', async () => {
        const provider = new MockDataProvider();
        const anchorRef = React.createRef<HTMLDivElement>();

        renderWithProviders(
            <div ref={anchorRef}>
                <Form
                    path="/products/sticky_notice"
                    defaultValues={{ title: 'Widget' }}
                    noticeAnchorRef={anchorRef}
                >
                    <Input name="title" label="Title" />
                </Form>
            </div>,
            { provider }
        );

        fireEvent.change(screen.getByRole('textbox'), { target: { name: 'title', value: 'Widget updated' } });
        fireEvent.click(screen.getByRole('button', { name: /save|salva/i }));

        await waitFor(() => {
            expect(screen.getByRole('alert')).toBeInTheDocument();
        });

        expect(anchorRef.current?.querySelector('[role="alert"]')?.textContent).toContain('Record saved successfully');
    });

    it('saves with Ctrl+S when a field inside the form is focused', async () => {
        const provider = new MockDataProvider();

        renderWithProviders(
            <Form path="/products/shortcut" defaultValues={{ title: 'Widget' }}>
                <Input name="title" label="Title" />
            </Form>,
            { provider }
        );

        const input = screen.getByRole('textbox') as HTMLInputElement;
        fireEvent.change(input, { target: { name: 'title', value: 'Widget v2' } });
        input.focus();
        await waitFor(() => {
            expect(screen.getByRole('button', { name: /save|salva/i })).not.toBeDisabled();
        });

        fireEvent.keyDown(input, { key: 's', code: 'KeyS', ctrlKey: true, bubbles: true });

        await waitFor(async () => {
            const saved = await provider.read('/products/shortcut');
            expect(saved).toMatchObject({ title: 'Widget v2' });
        });
    });

    it('lets an external button reuse native dirty state and save through FormController', async () => {
        const provider = new MockDataProvider({
            '/products': { controlled: { title: 'Widget' } },
        });

        function ControlledForm() {
            const form = useFormController();

            return (
                <>
                    <ActionButton
                        label="Save from header"
                        disabled={form.saveDisabled}
                        loading={form.isSaving}
                        onClick={() => { void form.save(); }}
                    />
                    <Form controller={form} path="/products/controlled">
                        <Input name="title" label="Title" />
                    </Form>
                </>
            );
        }

        renderWithProviders(<ControlledForm />, { provider });

        await waitFor(() => {
            expect(screen.getByDisplayValue('Widget')).toBeInTheDocument();
        });

        const saveButton = screen.getByRole('button', { name: /save from header/i }) as HTMLButtonElement;
        const input = screen.getByRole('textbox') as HTMLInputElement;

        expect(saveButton.disabled).toBe(true);

        fireEvent.change(input, { target: { name: 'title', value: 'Widget v2' } });
        expect(saveButton.disabled).toBe(false);

        fireEvent.click(saveButton);

        await waitFor(async () => {
            const saved = await provider.read('/products/controlled');
            expect(saved).toMatchObject({ title: 'Widget v2' });
        });
    });
});

describe('Form â€” draft restore', () => {
    it('does not persist a local draft unless explicitly enabled', async () => {
        const initial = (
            <Form path="/drafts/item_disabled" defaultValues={{ title: 'Original' }}>
                <Input name="title" label="Title" />
            </Form>
        );

        const firstRender = renderWithProviders(initial);
        const input = screen.getByRole('textbox') as HTMLInputElement;
        fireEvent.change(input, { target: { name: 'title', value: 'Draft value' } });

        await new Promise((resolve) => setTimeout(resolve, 250));
        firstRender.unmount();

        renderWithProviders(initial);

        expect(screen.queryByText(/unsaved changes found/i)).not.toBeInTheDocument();
        expect(screen.getByDisplayValue('Original')).toBeInTheDocument();
    });

    it('offers to restore a local draft from its bucket after remount and can discard it again', async () => {
        const initial = (
            <Form path="/drafts/item_1" defaultValues={{ title: 'Original' }} draftBucket="tenant-a">
                <Input name="title" label="Title" />
            </Form>
        );

        const firstRender = renderWithProviders(initial);
        const input = screen.getByRole('textbox') as HTMLInputElement;
        fireEvent.change(input, { target: { name: 'title', value: 'Draft value' } });

        await new Promise((resolve) => setTimeout(resolve, 250));
        firstRender.unmount();

        renderWithProviders(initial);

        expect(await screen.findByText(/unsaved changes found/i)).toBeInTheDocument();
        fireEvent.click(screen.getByRole('button', { name: /restore/i }));

        await waitFor(() => {
            expect(screen.getByDisplayValue('Draft value')).toBeInTheDocument();
        });

        fireEvent.click(screen.getAllByRole('button', { name: /discard/i })[0]);

        await waitFor(() => {
            expect(screen.getByDisplayValue('Original')).toBeInTheDocument();
        });
    });

    it('flushes a dirty draft when the user leaves before the debounce expires', async () => {
        const initial = (
            <Form path="/drafts/immediate_exit" defaultValues={{ title: 'Original' }} draftBucket="tenant-a">
                <Input name="title" label="Title" />
            </Form>
        );

        const firstRender = renderWithProviders(initial);
        fireEvent.change(screen.getByRole('textbox'), { target: { name: 'title', value: 'Final edit' } });
        firstRender.unmount();

        renderWithProviders(initial);

        expect(await screen.findByText(/unsaved changes found/i)).toBeInTheDocument();
        fireEvent.click(screen.getByRole('button', { name: /restore/i }));
        await waitFor(() => {
            expect(screen.getByDisplayValue('Final edit')).toBeInTheDocument();
        });
    });

    it('isolates drafts with the same form path in different buckets', async () => {
        const tenantA = (
            <Form path="/drafts/shared" defaultValues={{ title: 'Original' }} draftBucket="tenant-a">
                <Input name="title" label="Title" />
            </Form>
        );
        const tenantB = (
            <Form path="/drafts/shared" defaultValues={{ title: 'Original' }} draftBucket="tenant-b">
                <Input name="title" label="Title" />
            </Form>
        );

        const firstRender = renderWithProviders(tenantA);
        fireEvent.change(screen.getByRole('textbox'), { target: { name: 'title', value: 'Tenant A draft' } });
        await new Promise((resolve) => setTimeout(resolve, 250));
        firstRender.unmount();

        renderWithProviders(tenantB);

        expect(screen.queryByText(/unsaved changes found/i)).not.toBeInTheDocument();
        expect(screen.getByDisplayValue('Original')).toBeInTheDocument();
    });

    it('surfaces a notice instead of crashing when the local draft is too large to store', async () => {
        const setItemSpy = vi.spyOn(window.localStorage, 'setItem').mockImplementation(() => {
            throw new DOMException('Quota exceeded', 'QuotaExceededError');
        });

        renderWithProviders(
            <Form path="/drafts/oversized" defaultValues={{ title: 'Original' }} draftBucket="tenant-a">
                <Input name="title" label="Title" />
            </Form>
        );
        fireEvent.change(screen.getByRole('textbox'), { target: { name: 'title', value: 'Too big for storage' } });

        expect(await screen.findByText(/could not save a local draft/i)).toBeInTheDocument();

        setItemSpy.mockRestore();
    });

    it('restores an UploadImage field whose real upload finished well before leaving the page', async () => {
        let resolveUpload: (url: string) => void = () => {};
        const storage: StorageProviderAdapter = {
            upload: vi.fn(() => new Promise<string>(resolve => { resolveUpload = resolve; })),
            createUpload: () => ({ url: Promise.resolve(undefined), pause: () => {}, resume: () => {}, cancel: () => {} }),
            rename: async () => false,
            move: async () => 0,
            getURL: async () => undefined,
            getFileInfo: async () => undefined,
            download: async () => undefined,
            delete: async () => 0,
            list: async () => [],
        };
        // A local (not https://) URL on purpose â€” an <img src="https://..."> triggers happy-dom's
        // real resource-fetch simulation, unrelated noise this test isn't about.
        const remoteUrl = 'blob:uploads-pg1-hero-hero.png';

        // No `path` prop â€” mirrors PageEditorPage.tsx, which relies on location.pathname as the
        // draft identity instead (Form.tsx: `path || location.pathname + location.hash`).
        const initial = (
            <StorageProvider registry={{ demo: storage }} defaultKey="demo">
                <Form defaultValues={{ components: [{ data: { backgroundImage: [] } }] }} draftBucket="pages:site-a">
                    <UploadImage name="components.0.data.backgroundImage" uploadPath="uploads/pg1/hero" editable />
                </Form>
            </StorageProvider>
        );

        // A non-root route: with no `path` prop, draftStorageKey falls back to
        // location.pathname, and `/` normalizes to an EMPTY identity (trimSlash('/') === ''),
        // which would make draftStorageKey undefined and silently disable drafts entirely â€”
        // an edge case of the fallback itself, not of anything Upload-related, but easy to
        // trip in a test if the route isn't set explicitly like a real page URL always is.
        const route = '/sites/site-a/pages/page-chi-siamo';
        const firstRender = renderWithProviders(initial, { route });
        const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
        const file = new File(['bytes'], 'hero.png', { type: 'image/png' });
        fireEvent.change(fileInput, { target: { files: [file] } });

        await waitFor(() => expect(storage.upload).toHaveBeenCalled());
        await act(async () => { resolveUpload(remoteUrl); });

        // Real thumbnail visible == progress reached 100 â€” this is what a user explicitly waits
        // for before navigating away, expecting the upload to be "done".
        await waitFor(() => {
            expect(screen.getByAltText('preview-0')).toHaveAttribute('src', remoteUrl);
        });

        // Ample time for the 150ms debounced draft-save to fire before "leaving the page".
        await new Promise(resolve => setTimeout(resolve, 400));
        firstRender.unmount();

        renderWithProviders(initial, { route });
        expect(await screen.findByText(/unsaved changes found/i)).toBeInTheDocument();
        fireEvent.click(screen.getByRole('button', { name: /restore/i }));

        await waitFor(() => {
            expect(screen.getByAltText('preview-0')).toHaveAttribute('src', remoteUrl);
        });
    });
});

// â”€â”€ validation â€” required fields block submit â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

describe('Form â€” required validation', () => {
    it('blocks submit and shows error when a required Input is empty', async () => {
        const provider = new MockDataProvider();
        renderWithProviders(
            <Form path="/items/x" defaultValues={{ title: 'Seed' }}>
                <Input name="title" label="Title" required />
            </Form>,
            { provider }
        );

        fireEvent.change(screen.getByRole('textbox'), { target: { name: 'title', value: '' } });
        fireEvent.click(screen.getByRole('button', { name: /save|salva/i }));

        // Error message appears
        await waitFor(() => {
            expect(screen.getByText(/title is required/i)).toBeInTheDocument();
        });

        // Nothing was written to the provider
        const saved = await provider.read('/items/x');
        expect(saved).toBeUndefined();
    });

    it('draws a label given as a node and uses its text in the required message', async () => {
        const provider = new MockDataProvider();
        renderWithProviders(
            <Form path="/items/x" defaultValues={{ title: 'Seed' }}>
                <Input
                    name="title"
                    label={<>Title <ActionButton icon="info" ariaLabel="About the title" onClick={() => undefined} /></>}
                    required
                />
            </Form>,
            { provider }
        );

        // The node sits inside the label, with the required mark.
        const label = screen.getByText(/^Title/).closest('label')!;
        expect(label).toBeInTheDocument();
        expect(label.querySelector('button[aria-label="About the title"]')).not.toBeNull();
        expect(label.textContent).toContain('*');

        fireEvent.change(screen.getByRole('textbox'), { target: { name: 'title', value: '' } });
        fireEvent.click(screen.getByRole('button', { name: /save|salva/i }));

        await waitFor(() => {
            expect(screen.getByText(/title is required/i)).toBeInTheDocument();
        });
    });

    it('allows submit when required Input has a value', async () => {
        const provider = new MockDataProvider();
        renderWithProviders(
            <Form path="/items/y" defaultValues={{ title: 'Hello' }}>
                <Input name="title" label="Title" required />
            </Form>,
            { provider }
        );

        fireEvent.change(screen.getByRole('textbox'), { target: { name: 'title', value: 'Hello again' } });
        fireEvent.click(screen.getByRole('button', { name: /save|salva/i }));

        await waitFor(async () => {
            const saved = await provider.read('/items/y');
            expect(saved).toMatchObject({ title: 'Hello again' });
        });
    });

    it('blocks submit and shows error for multiple required fields', async () => {
        const provider = new MockDataProvider();
        renderWithProviders(
            <Form path="/items/z" defaultValues={{ name: 'Alice', email: 'alice@example.com' }}>
                <Input name="name"  label="Name"  required />
                <Input name="email" label="Email" required />
            </Form>,
            { provider }
        );

        const inputs = screen.getAllByRole('textbox') as HTMLInputElement[];
        fireEvent.change(inputs[0], { target: { name: 'name', value: '' } });
        fireEvent.change(inputs[1], { target: { name: 'email', value: '' } });
        fireEvent.click(screen.getByRole('button', { name: /save|salva/i }));

        await waitFor(() => {
            expect(screen.getByText(/name is required/i)).toBeInTheDocument();
            expect(screen.getByText(/email is required/i)).toBeInTheDocument();
        });
    });

    it('clears the error when the user fills the field after a failed submit', async () => {
        renderWithProviders(
            <Form path="/items/clr" defaultValues={{ title: 'Seed' }}>
                <Input name="title" label="Title" required />
            </Form>
        );

        fireEvent.change(screen.getByRole('textbox'), { target: { name: 'title', value: '' } });
        fireEvent.click(screen.getByRole('button', { name: /save|salva/i }));

        await waitFor(() => {
            expect(screen.getByText(/title is required/i)).toBeInTheDocument();
        });

        const input = screen.getByRole('textbox') as HTMLInputElement;
        fireEvent.change(input, { target: { name: 'title', value: 'New value' } });

        await waitFor(() => {
            expect(screen.queryByText(/title is required/i)).not.toBeInTheDocument();
        });
    });

    it('runs custom validator and blocks submit when it returns an error', async () => {
        const provider = new MockDataProvider();
        const validateEmail = (v: string) =>
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? undefined : 'Invalid email address';

        renderWithProviders(
            <Form path="/items/v" defaultValues={{ email: 'valid@example.com' }}>
                <Input name="email" label="Email" validator={validateEmail} />
            </Form>,
            { provider }
        );

        fireEvent.change(screen.getByRole('textbox'), { target: { name: 'email', value: 'not-an-email' } });
        fireEvent.click(screen.getByRole('button', { name: /save|salva/i }));

        await waitFor(() => {
            expect(screen.getByText('Invalid email address')).toBeInTheDocument();
        });

        const saved = await provider.read('/items/v');
        expect(saved).toBeUndefined();
    });

    it('awaits async validators and blocks submit when they return an error', async () => {
        const provider = new MockDataProvider();
        const validateJson = vi.fn(async (value: string) => {
            await Promise.resolve();
            return value.startsWith('{') ? undefined : 'Invalid JSON payload';
        });

        renderWithProviders(
            <Form path="/items/async-validator" defaultValues={{ payload: '{"ok":true}' }}>
                <Input name="payload" label="Payload" validator={validateJson} />
            </Form>,
            { provider }
        );

        fireEvent.change(screen.getByRole('textbox'), { target: { name: 'payload', value: 'oops' } });
        fireEvent.click(screen.getByRole('button', { name: /save|salva/i }));

        await waitFor(() => {
            expect(screen.getByText('Invalid JSON payload')).toBeInTheDocument();
        });

        expect(validateJson).toHaveBeenCalledWith('oops');
        const saved = await provider.read('/items/async-validator');
        expect(saved).toBeUndefined();
    });
});

// â”€â”€ nested dot notation â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

describe('Form â€” nested dot notation', () => {
    it('pre-fills nested object fields', () => {
        renderWithProviders(
            <Form defaultValues={{ address: { city: 'Rome', zip: '00100' } }}>
                <Input name="address.city" label="City" />
                <Input name="address.zip"  label="ZIP"  />
            </Form>
        );
        expect(screen.getByDisplayValue('Rome')).toBeInTheDocument();
        expect(screen.getByDisplayValue('00100')).toBeInTheDocument();
    });

    it('saves nested fields as a nested object', async () => {
        const provider = new MockDataProvider();
        renderWithProviders(
            <Form
                path="/orders/ord_1"
                defaultValues={{ shipping: { country: 'US' } }}
            >
                <Input name="shipping.country" label="Country" />
            </Form>,
            { provider }
        );

        fireEvent.change(screen.getByRole('textbox'), { target: { name: 'shipping.country', value: 'IT' } });
        fireEvent.click(screen.getByRole('button', { name: /save|salva/i }));

        await waitFor(async () => {
            const saved = await provider.read('/orders/ord_1');
            expect(saved).toMatchObject({ shipping: { country: 'IT' } });
        });
    });
});


// â”€â”€ Action form: onSubmit (CR-125) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

describe('Form â€” onSubmit (action form)', () => {
    function ActionForm({ onSubmit, required = false, email = 'a@b.it', onComplete }: {
        onSubmit: (args: { record: Record<string, unknown> }) => Promise<void> | void;
        required?: boolean;
        email?: string;
        onComplete?: (args: { action: string }) => Promise<boolean>;
    }) {
        const form = useFormController();
        return (
            <>
                <ActionButton label="Send" disabled={form.saveDisabled} onClick={() => { void form.save(); }} />
                <Form controller={form} appearance="empty" defaultValues={{ email }} onSubmit={onSubmit} onComplete={onComplete}>
                    <Input name="email" label="Email" required={required} />
                </Form>
            </>
        );
    }

    it('submits the values as they are, unchanged, and says nothing of its own (AC1)', async () => {
        const onSubmit = vi.fn(async () => undefined);
        const onComplete = vi.fn(async () => true);
        renderWithProviders(<ActionForm onSubmit={onSubmit} onComplete={onComplete} />);

        const send = screen.getByRole('button', { name: /send/i }) as HTMLButtonElement;
        expect(send.disabled).toBe(false);
        fireEvent.click(send);
        await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
        expect(onSubmit.mock.calls[0][0]).toEqual({ record: { email: 'a@b.it' } });
        await waitFor(() => expect(onComplete).toHaveBeenCalledWith(expect.objectContaining({ action: 'submit' })));
        expect(screen.queryByText(/saved successfully/i)).not.toBeInTheDocument();
        expect(screen.queryByText(/no changes to save/i)).not.toBeInTheDocument();
    });

    it('reads and writes nothing in the data provider (AC1)', async () => {
        const db = new MockDataProvider();
        const set = vi.spyOn(db, 'set');
        const read = vi.spyOn(db, 'read');
        const onSubmit = vi.fn(async () => undefined);
        renderWithProviders(<ActionForm onSubmit={onSubmit} />, { provider: db, route: '/people#p1' });

        fireEvent.click(screen.getByRole('button', { name: /send/i }));
        await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
        expect(set).not.toHaveBeenCalled();
        // Nor reads the record named by the hash of the route, as a saving Form without a path does.
        expect(read).not.toHaveBeenCalled();
    });

    it('submits on Enter in a field (AC1)', async () => {
        const onSubmit = vi.fn(async () => undefined);
        renderWithProviders(<ActionForm onSubmit={onSubmit} />);

        fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Enter' });
        await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    });

    it('checks the fields before submitting', async () => {
        const onSubmit = vi.fn(async () => undefined);
        renderWithProviders(<ActionForm onSubmit={onSubmit} required email="" />);

        fireEvent.click(screen.getByRole('button', { name: /send/i }));
        await waitFor(() => expect(screen.getByText(/email is required/i)).toBeInTheDocument());
        expect(onSubmit).not.toHaveBeenCalled();
    });

    it('shows the error of onSubmit in its notice (AC2)', async () => {
        const onSubmit = vi.fn(async () => { throw new Error('The code has expired'); });
        renderWithProviders(<ActionForm onSubmit={onSubmit} />);

        fireEvent.click(screen.getByRole('button', { name: /send/i }));
        await waitFor(() => expect(screen.getByText('The code has expired')).toBeInTheDocument());
    });

    it('says nothing and stops when onSubmit returns false: the page already says why', async () => {
        const onSubmit = vi.fn(async () => false as const);
        const onComplete = vi.fn(async () => true);
        let submitted: boolean | undefined;
        function Probe() {
            const form = useFormController();
            return (
                <>
                    <ActionButton label="Send" onClick={async () => { submitted = await form.save(); }} />
                    <Form controller={form} appearance="empty" defaultValues={{ email: 'a@b.it' }} onSubmit={onSubmit} onComplete={onComplete}>
                        <Input name="email" label="Email" />
                    </Form>
                </>
            );
        }
        renderWithProviders(<Probe />);

        fireEvent.click(screen.getByRole('button', { name: /send/i }));
        await waitFor(() => expect(submitted).toBe(false));
        expect(onComplete).not.toHaveBeenCalled();
        expect(screen.queryByText(/went wrong/i)).not.toBeInTheDocument();
    });

    it('takes no path, onSave, onDelete or keyGenerator (AC3)', () => {
        const errors = vi.spyOn(console, 'error').mockImplementation(() => undefined);
        // @ts-expect-error an action form saves nothing: onSubmit with a path does not type-check
        const both = <Form path="/people" onSubmit={async () => undefined}><Input name="email" /></Form>;
        // @ts-expect-error nor onSubmit with onSave
        const withSave = <Form onSave={async () => undefined} onSubmit={async () => undefined}><Input name="email" /></Form>;
        expect(() => renderWithProviders(both)).toThrow(/onSubmit makes an action form/);
        expect(() => renderWithProviders(withSave)).toThrow(/onSubmit makes an action form/);
        errors.mockRestore();
    });
});

// â”€â”€ Saving form: changes, errors â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

describe('Form â€” onSave', () => {
    function SaveForm({ onSave }: { onSave: (args: { record?: Record<string, unknown> }) => Promise<string | undefined> }) {
        const form = useFormController();
        return (
            <>
                <ActionButton label="Save it" disabled={form.saveDisabled} onClick={() => { void form.save(); }} />
                <Form controller={form} appearance="empty" defaultValues={{ version: '1.0.0' }} onSave={onSave}>
                    <Input name="version" label="Version" />
                </Form>
            </>
        );
    }

    it('saves only when a field changed', async () => {
        const onSave = vi.fn(async () => undefined);
        renderWithProviders(<SaveForm onSave={onSave} />);

        const save = screen.getByRole('button', { name: /save it/i }) as HTMLButtonElement;
        expect(save.disabled).toBe(true);
        fireEvent.change(screen.getByRole('textbox'), { target: { name: 'version', value: '1.0.1' } });
        expect(save.disabled).toBe(false);
        fireEvent.click(save);
        await waitFor(() => expect(onSave).toHaveBeenCalledTimes(1));
        expect(onSave.mock.calls[0][0]).toMatchObject({ record: { version: '1.0.1' } });
    });

    it('says there is nothing to save when none was made', async () => {
        const onSave = vi.fn(async () => undefined);
        let save!: () => Promise<boolean>;
        function Probe() {
            const form = useFormController();
            save = form.save;
            return (
                <Form controller={form} appearance="empty" defaultValues={{ version: '1.0.0' }} onSave={onSave}>
                    <Input name="version" label="Version" />
                </Form>
            );
        }
        renderWithProviders(<Probe />);

        let saved = true;
        await act(async () => { saved = await save(); });
        expect(saved).toBe(false);
        expect(onSave).not.toHaveBeenCalled();
        expect(screen.getByText(/no changes to save/i)).toBeInTheDocument();
    });

    it('writes nothing and says nothing when onSave returns false', async () => {
        const provider = new MockDataProvider();
        const set = vi.spyOn(provider, 'set');
        const onSave = vi.fn(async (): Promise<string | undefined | false> => false);
        function Probe() {
            const form = useFormController();
            return (
                <>
                    <ActionButton label="Save it" disabled={form.saveDisabled} onClick={() => { void form.save(); }} />
                    <Form controller={form} appearance="empty" path="/releases/r1" defaultValues={{ version: '1.0.0' }} onSave={onSave}>
                        <Input name="version" label="Version" />
                    </Form>
                </>
            );
        }
        renderWithProviders(<Probe />, { provider });

        fireEvent.change(screen.getByRole('textbox'), { target: { name: 'version', value: '1.0.1' } });
        fireEvent.click(screen.getByRole('button', { name: /save it/i }));
        await waitFor(() => expect(onSave).toHaveBeenCalledTimes(1));
        expect(set).not.toHaveBeenCalled();
        expect(screen.queryByText(/saved successfully/i)).not.toBeInTheDocument();
    });

    it('shows the error of onSave in its notice instead of rejecting (AC2)', async () => {
        const onSave = vi.fn(async (): Promise<string | undefined> => { throw new Error('Permission denied'); });
        renderWithProviders(<SaveForm onSave={onSave} />);

        fireEvent.change(screen.getByRole('textbox'), { target: { name: 'version', value: '1.0.1' } });
        fireEvent.click(screen.getByRole('button', { name: /save it/i }));
        await waitFor(() => expect(screen.getByText('Permission denied')).toBeInTheDocument());
        expect(screen.queryByText(/saved successfully/i)).not.toBeInTheDocument();
    });
});

// â”€â”€ Tel and the attributes of a code (CR-125) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

describe('Input â€” Tel and the attributes of a code', () => {
    it('gives a phone number its type and a code its keyboard, length, pattern and autofill (AC4)', () => {
        renderWithProviders(
            <Form appearance="empty" onSubmit={async () => undefined}>
                <Tel name="phone" label="Phone" />
                <Input name="code" label="Code" inputMode="numeric" maxLength={6} pattern="[0-9]{6}" autoComplete="one-time-code" />
            </Form>
        );
        const phone = screen.getByLabelText('Phone') as HTMLInputElement;
        expect(phone.type).toBe('tel');
        expect(phone.autocomplete).toBe('tel');
        const code = screen.getByLabelText('Code') as HTMLInputElement;
        expect(code.inputMode).toBe('numeric');
        expect(code.maxLength).toBe(6);
        expect(code.pattern).toBe('[0-9]{6}');
        expect(code.autocomplete).toBe('one-time-code');
    });
});

// -- CR-169: a field built outside the framework -------------------------------

describe('Form — a field built outside the framework (CR-169)', () => {
    /** An app's own field: its value through useFormContext, its validation through useFieldValidation. */
    function OwnField({ name, label, required }: { name: string; label: string; required?: boolean }) {
        const { value, handleChange } = useFormContext({ name });
        const error = useFieldValidation(name, { required, label });
        return (
            <div>
                <button type="button" onClick={() => handleChange({ target: { name, value: ['m1', 'm2'] } } as never)}>{label}</button>
                <span data-testid="own-value">{JSON.stringify(value)}</span>
                {error && <span role="alert">{error}</span>}
            </div>
        );
    }
    function OwnForm({ onSubmit }: { onSubmit: (args: { record: Record<string, unknown> }) => void }) {
        const form = useFormController();
        return (
            <>
                <ActionButton label="Send" onClick={() => { void form.save(); }} />
                <Form controller={form} appearance="empty" defaultValues={{ models: [] }} onSubmit={onSubmit}>
                    <OwnField name="models" label="Models" required />
                </Form>
            </>
        );
    }

    it('blocks the form while empty and required, with the error of the framework; its value reaches the record', async () => {
        const onSubmit = vi.fn();
        renderWithProviders(<OwnForm onSubmit={onSubmit} />);
        fireEvent.click(screen.getByRole('button', { name: /send/i }));
        await waitFor(() => expect(screen.getByRole('alert')).toBeInTheDocument());
        expect(onSubmit).not.toHaveBeenCalled();
        fireEvent.click(screen.getByRole('button', { name: 'Models' }));
        await waitFor(() => expect(screen.queryByRole('alert')).not.toBeInTheDocument());
        fireEvent.click(screen.getByRole('button', { name: /send/i }));
        await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
        expect(onSubmit.mock.calls[0][0]).toEqual({ record: { models: ['m1', 'm2'] } });
    });
});
