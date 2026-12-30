import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Prompt as PromptConf } from '../../conf/Prompt';
import { useI18n } from '../../I18n';
import type { AIModelPricing } from '../../providers/ai/AIProvider';
import { AsyncDropdown, Dropdown, DropdownItem } from '../blocks/Dropdown';
import Icon from '../ui/Icon';
import Badge, { type BadgeType } from '../ui/Badge';
import {
    buildTextCommandContext,
    ContextMenu,
    CONTEXT_MENU_SEARCH_THRESHOLD,
    getAutoClosedSuffixLength,
    setNativeValue,
    type ContextMenuItem,
    type EditorCommand,
    type EditorContext as ContextMenuEditorContext,
} from '../ui/fields/ContextMenu';
import { Wrapper } from '../ui/GridSystem';
import { useEditorHeight } from '../../libs/editorHeight';
import { useTheme } from '../../Theme';

/**
 * Chatbot — l'input/composer AI condiviso, estratto da `Prompt` (CR-071): textarea,
 * slash-command, allegati, model picker, dropdown tono/stile/lingua/voce/temperatura
 * opzionali, bottone invio/stop. NON dipende da `Form` (nessun `useFormContext`), NON
 * conosce provider AI/variabili di template — riceve solo ciò che gli viene passato e
 * restituisce a `onSubmit` il pacchetto risolto dell'interazione dell'utente. Chi lo usa
 * (`Prompt` in modalità RUN, o un consumer di conversazione multi-turno come Agentico nel
 * CMS) decide cosa fare con quel pacchetto — questa è la sua "politica", mai
 * responsabilità di Chatbot. Non renderizza una lista messaggi/transcript: quello resta
 * specifico di chi lo usa.
 */
export type ChatbotAction = {
    key: string;
    icon: string;
    label?: string;
    /** A menu opened by the action; without it the action is a button (`onClick`). */
    content?: React.ReactNode;
    /** What a button action does (CR-107). */
    onClick?: () => void;
    disabled?: boolean;
    /** Shows `label` next to the icon: a command that has to be read, not guessed. */
    showLabel?: boolean;
};

export interface ChatbotSubmitPayload {
    text: string;
    /** Grezzi — la conversione a un formato specifico (es. AIAttachment base64) resta
     * scelta del chiamante, mai di Chatbot. */
    files: File[];
    model: string;
    role?: string;
    voice?: string;
    style?: string;
    language?: string;
    temperature?: number;
}

export interface ChatbotModelOption {
    label: string;
    value: string;
    /** CR-175: shown small next to the label and searched too: what the provider calls the model when the
     * label is its name (`describeAIModel`), e.g. `claude-opus-4-5` or the alias `opus`. */
    detail?: string;
    /** Input/output price per 1M tokens, shown next to the label; a free model (both 0) gets
     * a highlighted row. `null` = price looked up but not found (flagged in the row);
     * omitted = the consumer has no pricing at all, nothing is shown. */
    pricing?: AIModelPricing | null;
    /** Section the option is listed under (e.g. its provider). When any option has one, the
     * picker renders one sticky header per group, in order of first appearance. */
    group?: string;
    /** A badge on the right of the header of its group (CR-121), e.g. how the group is paid; the
     * first option of a group that has one gives it. */
    groupBadge?: { label: string; variant?: BadgeType };
    /** CR-176: a row that says why its group has no model (its provider did not give them): shown muted, never picked. */
    unavailable?: boolean;
}

/** Consecutive-or-not options sharing a `group` end up in one section, keeping the order in
 * which each group first appears; options without a group form an unnamed leading section. */
export const groupModelOptions = (options: ChatbotModelOption[]): Array<{ group?: string; badge?: ChatbotModelOption['groupBadge']; options: ChatbotModelOption[] }> => {
    const sections = new Map<string | undefined, ChatbotModelOption[]>();
    for (const option of options) {
        const section = sections.get(option.group);
        if (section) section.push(option);
        else sections.set(option.group, [option]);
    }
    return [...sections].map(([group, items]) => ({ group, badge: items.find((item) => item.groupBadge)?.groupBadge, options: items }));
};

/** A price per 1M tokens as the model menu of `Chatbot` shows it (CR-169: public, for a picker of the app). */
export const formatModelPrice = (value: number) => {
    if (value === 0) return '0';
    if (value < 0.01) return String(Number(value.toPrecision(2)));
    return String(Number(value.toFixed(value < 1 ? 3 : 2)));
};

const normalizeSearch = (text: string) => text.toLocaleLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export const isFreeModelOption = (option: ChatbotModelOption) =>
    Boolean(option.pricing && option.pricing.input === 0 && option.pricing.output === 0);

export interface ChatbotProps {
    /** Attributo `name` nativo sulla textarea sottostante — puro attributo DOM, MAI un
     * binding a Form (Chatbot non lo legge/scrive): serve solo a chi ha bisogno di un
     * selettore stabile (test, e2e) sull'elemento reale. */
    name?: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    /** Turno in corso — mai usato per disabilitare il click (vedi bottone invio/stop
     * sotto): uno stato "stopping" transitorio parte subito al click, indipendente dal
     * vero completamento dell'abort. */
    running?: boolean;
    onStop?: () => void;
    /** "Non posso inviare ora" — il motivo (AI non configurata, ecc.) resta del chiamante,
     * Chatbot si limita a disabilitare il bottone invio. */
    disabled?: boolean;
    onSubmit: (payload: ChatbotSubmitPayload) => void;
    attachments?: boolean;
    commands?: EditorCommand[];
    commandsTrigger?: string;
    /**
     * CR-165: a button in the bar of the composer, after the attachment, that opens the menu of the `commands`: it writes
     * the trigger at the caret (a space before it when the text before does not end with one), focuses the textarea and
     * the menu opens, as when the trigger is typed. `true` = the label of the dictionary (`commandsMenu`), icon `slash`.
     */
    commandsButton?: boolean | { label?: string; icon?: string };
    /** CR-168: the search row on top of the menu of the `commands`; by default from 10 commands up. */
    commandsSearchable?: boolean;
    models?: ChatbotModelOption[];
    /**
     * CR-169: the menu of the models given by the app (e.g. one that picks the effort too), in place of the one of
     * `models`: the app keeps its value. Placed where the menu of the models is.
     */
    modelPicker?: React.ReactNode;
    /** CR-177: the menu of the models opened (the person is about to pick one): the moment to read them fresh. */
    onModelMenuOpen?: () => void;
    selectedModel?: string;
    onModelChange?: (id: string) => void;
    /** Testo del trigger del selettore modello quando `selectedModel` è vuoto — default
     * `dict.defaultOption` ("Default"), la stessa stringa generica riusata dagli altri
     * selettori (ruolo/lingua/voce/stile). Un consumer che non fornisce mai un default
     * automatico per il modello (nessun `defaultModel` implicito, l'utente DEVE scegliere)
     * può passare qui un testo più esplicito, es. "Scegli un modello…", senza dover
     * cambiare `dict.defaultOption` per tutti gli altri selettori. */
    modelPlaceholder?: string;
    /** Dropdown ruolo/lingua/voce/stile/temperatura — stato interno non controllato
     * (seedato da default*), incluso nel payload di ogni submit. Default `false`: un
     * consumer di chat libera (Agentico) non ne ha bisogno. */
    showSettings?: boolean;
    defaultRole?: string;
    defaultVoice?: string;
    defaultStyle?: string;
    defaultLanguage?: string;
    defaultTemperature?: number;
    actions?: ChatbotAction[];
    minHeight?: number;
    maxHeight?: number;
    /**
     * CR-167: a band at the top of the composer, inside its border, the whole width, above the attachments and the
     * textarea, with a line under it (e.g. the agent the chat talks to, with a button to leave it).
     */
    header?: React.ReactNode;
    /** CR-167: the classes of the band of `header` (theme `Prompt.headerClassName`). */
    headerClassName?: string;
    wrapperClassName?: string;
    className?: string;
}

const chatbotGhostIcon = 'h-7 w-7 cursor-pointer rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground';
const chatbotModelItem = 'gap-3';
const chatbotModelItemUnavailable = 'cursor-not-allowed text-muted-foreground opacity-70';
const chatbotModelItemFree = 'gap-3 bg-success/10 hover:bg-success/20 focus:bg-success/20';
const chatbotModelPrice = 'ml-auto shrink-0 whitespace-nowrap text-xs tabular-nums text-muted-foreground';
const chatbotModelDetail = 'ml-1.5 text-xs text-muted-foreground';
const chatbotModelPriceMissing = 'ml-auto shrink-0 whitespace-nowrap text-xs italic text-warning';
const chatbotModelTrigger = 'h-7 max-w-[140px] rounded-md px-2 text-xs gap-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground truncate';
const chatbotHeaderClass = 'flex min-w-0 items-center gap-2 border-b border-input bg-muted/40 px-3 py-1.5 text-xs text-foreground';
const chatbotTextareaClass = 'w-full resize-none border-0 bg-transparent px-4 py-3 text-sm shadow-none outline-none focus-visible:ring-0 placeholder:text-muted-foreground';

function modelShortLabel(modelRef?: string): string | null {
    if (!modelRef) return null;
    const afterSlash = modelRef.includes('/') ? modelRef.split('/').pop() : modelRef;
    return afterSlash || modelRef;
}

export function Chatbot({
    name,
    value,
    onChange,
    placeholder,
    running = false,
    onStop,
    disabled = false,
    onSubmit,
    attachments = false,
    commands,
    commandsTrigger,
    commandsButton,
    commandsSearchable: commandsSearchableProp,
    models = [],
    modelPicker = undefined,
    onModelMenuOpen = undefined,
    selectedModel,
    onModelChange,
    modelPlaceholder,
    showSettings = false,
    defaultRole = '',
    defaultVoice = '',
    defaultStyle = '',
    defaultLanguage = '',
    defaultTemperature,
    actions,
    minHeight = 96,
    maxHeight = 220,
    header,
    headerClassName,
    wrapperClassName,
    className,
}: ChatbotProps) {
    const theme = useTheme('prompt');
    const dict = useI18n('prompt');
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);
    const attachInputRef = useRef<HTMLInputElement>(null);
    const fieldId = useId();

    const [attachedFiles, setAttachedFiles] = useState<{ file: File; objectUrl: string }[]>([]);
    const [dragActive, setDragActive] = useState(false);
    // Contatore invece di un booleano semplice — il drag over l'area attraversa più
    // elementi figli (attachment tray, textarea, toolbar), ognuno genera un proprio
    // dragenter/dragleave: senza contare gli "enter" pendenti, il dragleave del figlio
    // interno disattiva l'overlay mentre il puntatore è ancora dentro il wrapper esterno.
    const dragCounterRef = useRef(0);
    const [stopping, setStopping] = useState(false);
    const [role, setRole] = useState(defaultRole);
    const [voice, setVoice] = useState(defaultVoice);
    const [style, setStyle] = useState(defaultStyle);
    const [language, setLanguage] = useState(defaultLanguage);
    const [temperature, setTemperature] = useState<number | undefined>(defaultTemperature);

    useEffect(() => { if (!running) setStopping(false); }, [running]);

    useEffect(() => {
        return () => { attachedFiles.forEach(({ objectUrl }) => URL.revokeObjectURL(objectUrl)); };
    }, [attachedFiles]);

    // The search of the model picker: on the name, the value and the group, accents ignored. Reloaded only when the
    // options change, not on every render of a consumer that passes a new array with the same models.
    const modelsRef = useRef(models);
    modelsRef.current = models;
    const modelsKey = JSON.stringify(models);
    const loadModels = useCallback(async (query: string) => {
        const needle = normalizeSearch(query.trim());
        const all = modelsRef.current;
        if (!needle) return all;
        return all.filter((opt) => [opt.label, opt.value, opt.detail ?? '', opt.group ?? ''].some((text) => normalizeSearch(text).includes(needle)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [modelsKey]);

    const removeAttachment = useCallback((idx: number) => {
        setAttachedFiles((prev) => {
            URL.revokeObjectURL(prev[idx].objectUrl);
            return prev.filter((_, i) => i !== idx);
        });
    }, []);

    // Condiviso tra il file input nascosto e il drop handler sotto — stessa conversione a
    // objectUrl in entrambi i casi, un solo posto che decide come un File "grezzo" diventa
    // un allegato in coda.
    const addFiles = useCallback((files: FileList | File[]) => {
        const newFiles = Array.from(files).map((file) => ({ file, objectUrl: URL.createObjectURL(file) }));
        setAttachedFiles((prev) => [...prev, ...newFiles]);
    }, []);

    // CR-124: files and images in the clipboard (a screenshot) become attachments, as when dropped; text stays text.
    // An image pasted without a name (the clipboard gives `image.png`) gets one of its own, so two stay apart.
    const handlePaste = useCallback((e: React.ClipboardEvent<HTMLTextAreaElement>) => {
        if (!attachments) return;
        const files = Array.from(e.clipboardData.items)
            .filter((item) => item.kind === 'file')
            .map((item) => item.getAsFile())
            .filter((file): file is File => !!file);
        if (!files.length) return;
        e.preventDefault();
        const stamp = new Date().toISOString().replace(/\D/g, '').slice(0, 14);
        addFiles(files.map((file, index) => (!file.name || file.name === 'image.png'
            ? new File([file], `pasted-${stamp}${files.length > 1 ? `-${index + 1}` : ''}.${(file.type.split('/')[1] || 'png').replace('jpeg', 'jpg')}`, { type: file.type })
            : file)));
    }, [attachments, addFiles]);

    const handleDragEnter = useCallback((e: React.DragEvent) => {
        if (!attachments || !e.dataTransfer.types.includes('Files')) return;
        e.preventDefault();
        dragCounterRef.current += 1;
        setDragActive(true);
    }, [attachments]);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        if (!attachments || !e.dataTransfer.types.includes('Files')) return;
        e.preventDefault();
    }, [attachments]);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        if (!attachments) return;
        e.preventDefault();
        dragCounterRef.current = Math.max(0, dragCounterRef.current - 1);
        if (dragCounterRef.current === 0) setDragActive(false);
    }, [attachments]);

    const handleDrop = useCallback((e: React.DragEvent) => {
        if (!attachments) return;
        e.preventDefault();
        dragCounterRef.current = 0;
        setDragActive(false);
        if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
    }, [attachments, addFiles]);

    // Auto-grow — stessa logica di TextArea (react/src/components/ui/fields/Input.tsx),
    // riapplicata qui perché TextArea è vincolato a useFormContext e Chatbot non deve
    // dipendere da Form.
    const height = useEditorHeight({ minHeight, maxHeight });
    useEffect(() => {
        const el = textareaRef.current;
        if (!el) return;
        el.style.height = 'auto';
        const nextHeight = Math.max(el.scrollHeight, height.resolvedMinHeight);
        const cappedHeight = height.resolvedMaxHeight ? Math.min(nextHeight, height.resolvedMaxHeight) : nextHeight;
        el.style.height = `${cappedHeight}px`;
        el.style.overflowY = height.resolvedMaxHeight && nextHeight > height.resolvedMaxHeight ? 'auto' : 'hidden';
    }, [value, height.resolvedMinHeight, height.resolvedMaxHeight]);

    const resolvedCommandsTrigger = commands?.length ? (commandsTrigger ?? '/') : undefined;
    const commandsSearchable = commandsSearchableProp ?? (commands?.length ?? 0) >= CONTEXT_MENU_SEARCH_THRESHOLD;
    const commandLookup = React.useMemo(
        () => new Map((commands ?? []).map((cmd) => [cmd.name, cmd])),
        [commands],
    );
    const commandMenuItems = React.useMemo(
        () => (commands ?? []).map((cmd) => ({
            key: cmd.name,
            label: `${resolvedCommandsTrigger ?? '/'}${cmd.label ?? cmd.name}`,
            value: cmd.name,
            icon: cmd.icon,
            avatar: cmd.avatar,
            description: cmd.description,
            group: cmd.group,
        })),
        [commands, resolvedCommandsTrigger],
    );
    // CR-168: one heading per group, in the order in which each group first appears; commands without a group first.
    const commandMenuNodes = React.useMemo(() => {
        const sections = new Map<string | undefined, typeof commandMenuItems>([[undefined, []]]);
        commandMenuItems.forEach((item) => {
            const section = sections.get(item.group);
            if (section) section.push(item);
            else sections.set(item.group, [item]);
        });
        return [...sections].flatMap(([group, items]) => [
            ...(group && items.length ? [<ContextMenu.Heading key={`group:${group}`}>{group}</ContextMenu.Heading>] : []),
            ...items.map((item) => (
                <ContextMenu.Item key={item.key} label={item.label} value={item.value} icon={item.icon} avatar={item.avatar} description={item.description} />
            )),
        ]);
    }, [commandMenuItems]);
    const applyCommandSelection = useCallback(async (item: ContextMenuItem, context: ContextMenuEditorContext) => {
        const cmd = commandLookup.get(item.value);
        if (!cmd) return;

        if (cmd.handler) {
            const newValue = await cmd.handler(buildTextCommandContext(context));
            const suffixLength = cmd.consumeSuffix
                ? getAutoClosedSuffixLength(context.textAfterCaret, cmd.consumeSuffix)
                : 0;
            context.replace(context.triggerRange.start, context.triggerRange.end + suffixLength, newValue);
            return;
        }

        context.replace(context.triggerRange.start, context.triggerRange.end, `${context.trigger}${cmd.name} `);
    }, [commandLookup]);

    // CR-165: the button that opens the menu of the commands, as the trigger typed at the caret.
    const commandsButtonOf = resolvedCommandsTrigger && commandMenuItems.length > 0 && commandsButton
        ? { label: (typeof commandsButton === 'object' && commandsButton.label) || dict.commandsMenu, icon: (typeof commandsButton === 'object' && commandsButton.icon) || 'slash' }
        : null;
    const openCommands = () => {
        const el = textareaRef.current;
        if (!el || !resolvedCommandsTrigger) return;
        const start = el.selectionStart ?? el.value.length;
        const end = el.selectionEnd ?? start;
        const before = el.value.slice(0, start);
        const text = `${before && !/\s$/.test(before) ? ' ' : ''}${resolvedCommandsTrigger}`;
        el.focus();
        setNativeValue(el, before + text + el.value.slice(end));
        el.selectionStart = el.selectionEnd = start + text.length;
        el.dispatchEvent(new Event('input', { bubbles: true }));
    };

    // The name of the model picked as its option says it (CR-121), else the end of its ref.
    const modelLabel = models.find((option) => option.value === selectedModel)?.label ?? modelShortLabel(selectedModel);

    const handleSubmit = () => {
        if (disabled || running) return;
        const files = attachedFiles.map((a) => a.file);
        onSubmit({
            text: value,
            files,
            model: selectedModel ?? '',
            ...(showSettings ? { role, voice, style, language, temperature } : {}),
        });
        attachedFiles.forEach(({ objectUrl }) => URL.revokeObjectURL(objectUrl));
        setAttachedFiles([]);
    };

    const handleClick = () => {
        if (running) { setStopping(true); onStop?.(); return; }
        handleSubmit();
    };

    const textarea = (
        <textarea
            id={fieldId}
            name={name}
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onPaste={handlePaste}
            placeholder={placeholder}
            className={className || chatbotTextareaClass}
            style={{ maxHeight }}
            onKeyDown={(e) => {
                // With `commands`, ContextMenu listens on this textarea natively, so its keydown
                // runs before this React one: while the menu is open, Enter selects the
                // highlighted command and is `preventDefault`ed there. Enter that reaches us
                // untouched (menu closed) sends; Shift+Enter and IME composition stay in the text.
                if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing && !e.nativeEvent.defaultPrevented) {
                    e.preventDefault();
                    handleClick();
                }
            }}
        />
    );

    return (
        <Wrapper className={wrapperClassName || theme.Prompt.wrapperClassName}>
            <div
                className={`group relative rounded-xl border shadow-sm transition-shadow focus-within:shadow-md focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-0 ${
                    dragActive ? 'border-primary ring-2 ring-primary' : 'border-input'
                }`}
                onDragEnter={handleDragEnter}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                {attachments && dragActive && (
                    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-primary/5">
                        <div className="flex items-center gap-2 rounded-lg bg-background px-3 py-1.5 text-xs font-medium text-primary shadow">
                            <Icon name="paperclip" size={13} />
                            {dict.dropFilesHere}
                        </div>
                    </div>
                )}
                <div className="overflow-hidden rounded-t-xl">
                    {header && (
                        <div className={headerClassName || theme.Prompt.headerClassName || chatbotHeaderClass} data-chatbot-header="">
                            {header}
                        </div>
                    )}
                    {attachedFiles.length > 0 && (
                        <div className="flex gap-2 overflow-x-auto border-b border-input px-3 py-2.5">
                            {attachedFiles.map(({ file, objectUrl }, i) => (
                                <div key={objectUrl} className="relative shrink-0">
                                    {file.type.startsWith('image/') ? (
                                        <div className="h-16 w-16 overflow-hidden rounded-lg border border-input bg-muted/30">
                                            <img src={objectUrl} alt={file.name} className="h-full w-full object-cover" />
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-2 rounded-lg border border-input bg-muted/30 px-2.5 py-2 text-xs">
                                            <Icon name="file-text" size={18} className="shrink-0 text-muted-foreground" />
                                            <div className="max-w-[100px]">
                                                <p className="truncate font-medium text-foreground">{file.name}</p>
                                                <p className="text-muted-foreground">{(file.size / 1024).toFixed(0)} KB</p>
                                            </div>
                                        </div>
                                    )}
                                    <button
                                        type="button"
                                        className="absolute -right-1.5 -top-1.5 flex h-4 w-4 cursor-pointer items-center justify-center rounded-full bg-foreground text-background shadow"
                                        onClick={() => removeAttachment(i)}
                                    >
                                        <Icon name="x" size={9} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                    {resolvedCommandsTrigger && commandMenuItems.length > 0 ? (
                        <ContextMenu
                            trigger={resolvedCommandsTrigger}
                            searchable={commandsSearchable}
                            searchPlaceholder={dict.commandsSearch}
                            onSelect={(item, context) => { void applyCommandSelection(item, context); }}
                        >
                            {commandMenuNodes}
                            {textarea}
                        </ContextMenu>
                    ) : textarea}
                </div>

                {attachments && (
                    <input
                        ref={attachInputRef}
                        type="file"
                        multiple
                        className="hidden"
                        onChange={(e) => {
                            if (e.target.files) {
                                addFiles(e.target.files);
                                e.target.value = '';
                            }
                        }}
                    />
                )}

                <div className="relative flex items-center gap-1 rounded-b-xl border-t border-input px-2 py-1">
                    {(attachments || commandsButtonOf || (actions?.length ?? 0) > 0) && (
                        <>
                            {attachments && (
                                <button
                                    type="button"
                                    title={dict.attachFiles}
                                    className={`${chatbotGhostIcon} flex items-center justify-center`}
                                    onClick={() => attachInputRef.current?.click()}
                                >
                                    <Icon name="paperclip" size={13} />
                                </button>
                            )}
                            {commandsButtonOf && (
                                <button
                                    type="button"
                                    title={commandsButtonOf.label}
                                    aria-label={commandsButtonOf.label}
                                    className={`${chatbotGhostIcon} flex items-center justify-center`}
                                    // Keeps the caret where it is: the trigger goes where the person was writing.
                                    onMouseDown={(event) => event.preventDefault()}
                                    onClick={openCommands}
                                >
                                    <Icon name={commandsButtonOf.icon} size={13} />
                                </button>
                            )}
                            {actions?.map((action) => (
                                action.content ? (
                                    <Dropdown
                                        key={action.key}
                                        trigger={{ icon: action.icon, title: action.label }}
                                        placement="top"
                                        position="start"
                                        triggerClassName={chatbotGhostIcon}
                                    >
                                        {action.content}
                                    </Dropdown>
                                ) : (
                                    <button
                                        key={action.key}
                                        type="button"
                                        title={action.label}
                                        aria-label={action.label}
                                        disabled={action.disabled}
                                        onClick={action.onClick}
                                        className={action.showLabel && action.label
                                            ? `${chatbotGhostIcon} flex w-auto items-center gap-1.5 px-2 text-xs disabled:cursor-not-allowed disabled:opacity-50`
                                            : `${chatbotGhostIcon} flex items-center justify-center disabled:cursor-not-allowed disabled:opacity-50`}
                                    >
                                        <Icon name={action.icon} size={13} />
                                        {action.showLabel && action.label && <span className="whitespace-nowrap">{action.label}</span>}
                                    </button>
                                )
                            ))}
                            <div className="mx-1 h-4 w-px shrink-0 bg-border" />
                        </>
                    )}

                    {modelPicker ?? (models.length > 0 && (
                        // CR-137: the menu of the framework with its search and its groups (sticky headers).
                        <AsyncDropdown<ChatbotModelOption>
                            trigger={{ icon: 'cpu', text: modelLabel ?? modelPlaceholder ?? dict.defaultOption }}
                            onOpenChange={(open) => { if (open) onModelMenuOpen?.(); }}
                            placement="top"
                            position="start"
                            triggerClassName={chatbotModelTrigger}
                            loadItems={loadModels}
                            debounceMs={0}
                            getItemId={(opt) => opt.value}
                            getItemGroup={(opt) => opt.group}
                            renderGroupHeader={(group, options) => {
                                const badge = options.find((opt) => opt.groupBadge)?.groupBadge
                                    ?? models.find((opt) => opt.group === group && opt.groupBadge)?.groupBadge;
                                return badge ? (
                                    <span className="flex items-center justify-between gap-2">
                                        <span className="min-w-0 truncate">{group}</span>
                                        <Badge variant={badge.variant ?? 'light'}>{badge.label}</Badge>
                                    </span>
                                ) : group;
                            }}
                            getItemClassName={(opt) => (opt.unavailable ? chatbotModelItemUnavailable : isFreeModelOption(opt) ? chatbotModelItemFree : opt.pricing !== undefined ? chatbotModelItem : undefined)}
                            selectedId={selectedModel ?? null}
                            onSelect={(opt) => { if (!opt.unavailable) onModelChange?.(opt.value); }}
                            renderItem={(opt) => (
                                <>
                                    <span className="min-w-0">
                                        {opt.label}
                                        {opt.detail && <span className={chatbotModelDetail}>{opt.detail}</span>}
                                    </span>
                                    {opt.pricing ? (
                                        <span className={chatbotModelPrice} title={dict.modelPricing}>
                                            ${formatModelPrice(opt.pricing.input)} / ${formatModelPrice(opt.pricing.output)}
                                        </span>
                                    ) : opt.pricing === null ? (
                                        <span className={chatbotModelPriceMissing}>{dict.modelPriceNotFound}</span>
                                    ) : null}
                                </>
                            )}
                        />
                    ))}

                    {showSettings && (
                        <>
                            <Dropdown trigger={{ icon: 'user', title: dict.role }} placement="top" position="start" triggerClassName={chatbotGhostIcon}>
                                <DropdownItem onClick={() => setRole('')}>{dict.defaultOption}</DropdownItem>
                                {PromptConf.getRoles().map((v) => (
                                    <DropdownItem key={v} onClick={() => setRole(v)}>{v}</DropdownItem>
                                ))}
                            </Dropdown>
                            <Dropdown trigger={{ icon: 'globe', title: dict.language }} placement="top" position="start" triggerClassName={chatbotGhostIcon}>
                                <DropdownItem onClick={() => setLanguage('')}>{dict.defaultOption}</DropdownItem>
                                {PromptConf.getLangs().map((v) => (
                                    <DropdownItem key={v} onClick={() => setLanguage(v)}>{v}</DropdownItem>
                                ))}
                            </Dropdown>
                            <Dropdown trigger={{ icon: 'mic', title: dict.voice }} placement="top" position="start" triggerClassName={chatbotGhostIcon}>
                                <DropdownItem onClick={() => setVoice('')}>{dict.defaultOption}</DropdownItem>
                                {PromptConf.getVoices().map((v) => (
                                    <DropdownItem key={v} onClick={() => setVoice(v)}>{v}</DropdownItem>
                                ))}
                            </Dropdown>
                            <Dropdown trigger={{ icon: 'feather', title: dict.style }} placement="top" position="start" triggerClassName={chatbotGhostIcon}>
                                <DropdownItem onClick={() => setStyle('')}>{dict.defaultOption}</DropdownItem>
                                {PromptConf.getStyles().map((v) => (
                                    <DropdownItem key={v} onClick={() => setStyle(v)}>{v}</DropdownItem>
                                ))}
                            </Dropdown>
                            <Dropdown trigger={{ icon: 'thermometer', title: dict.temperature }} placement="top" position="start" triggerClassName={chatbotGhostIcon}>
                                <DropdownItem>
                                    <input
                                        type="range"
                                        aria-label={dict.temperature}
                                        min={0} max={1} step={0.1}
                                        value={temperature ?? 0}
                                        onChange={(e) => setTemperature(Number(e.target.value))}
                                        className="w-full cursor-pointer accent-primary"
                                    />
                                </DropdownItem>
                            </Dropdown>
                        </>
                    )}

                    <div className="flex-1" />

                    <button
                        type="button"
                        onClick={handleClick}
                        disabled={running ? !onStop : disabled}
                        title={stopping ? dict.stopping : running ? dict.stop : dict.run}
                        aria-label={stopping ? dict.stopping : running ? dict.stop : dict.run}
                        className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                            running ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90' : 'bg-primary text-primary-foreground hover:bg-primary/90'
                        }`}
                    >
                        {stopping || (running && !onStop)
                            ? <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                            : <Icon name={running ? 'square' : 'send'} size={14} />}
                    </button>
                </div>
            </div>
        </Wrapper>
    );
}

export default Chatbot;
