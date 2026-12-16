import React, { createContext, useContext, useEffect, useState, useRef, useCallback, useMemo, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';

import { useLocation } from "react-router-dom";
import { Wrapper } from "../ui/GridSystem";
import { trimSlash, cleanRecord, normalizeKey, safeClone, recordsEqual } from "../../libs/utils";
import { useDataProvider } from "../../providers/data/DataProviderContext";
import Card from "../ui/Card";
import { ActionButton, BackLink, LoadingButton } from "../ui/Buttons";
import { getGlobalVars } from "../../Global";
import { useTheme } from "../../Theme";
import { useI18n, interpolate } from "../../I18n";
import Alert from "../ui/Alert";
import { FieldValue, RecordProps, RECORD_KEY } from "../../providers/data/DataProvider";
import { FormTree, ModelProps, buildFormFields } from "../Component";
import Breadcrumbs from "../blocks/Breadcrumbs";
import { DangerZone, type DangerZoneAction } from "../blocks/DangerZone";
import { UIProps } from '../';
import { cn } from '../../libs/cn';
import { labelText } from '../../libs/labelText';
import {
    FormControllerContext,
    getFormControllerStore,
    resetFormController,
    type FormActionEvent,
    type FormController,
    type FormDraftStatus,
    useFormController,
} from './form-controller';

export type ChangeHandler =
    | React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    | { target: { name: string; value?: FieldValue } };

type FormHandleChange = (event: ChangeHandler) => void;
// CR-081: il Context porta solo il riferimento allo store (stabile per tutta la vita del Form,
// vedi createRecordStore sotto) e wrapperClassName — mai `record` direttamente, altrimenti il
// `value` del Provider cambierebbe ad ogni keystroke come prima. La reattività per-campo passa
// da useSyncExternalStore dentro useFormContext, non più da questo Context.
interface FormProviderProps {
    store: RecordStore;
    wrapperClassName?: string;
}
export type FieldOnChange = (params: {event: ChangeHandler, name: string, value: FieldValue, record: RecordProps, onChange: FormHandleChange}) => void;
export type InputType = "text" | "number" | "email" | "tel" | "password" | "color" | "date" | "time" | "datetime-local" | "week" | "month" | "range" | "checkbox" | "radio" | "url" ;
export type LabelMode = "default" | "floating";

interface FormContextProps {
    name: string;
    onChange?: FieldOnChange;
    wrapperClassName?: string;
    inputType?: InputType;
    defaultValue?: FieldValue;
    inheritWrapperClassName?: boolean;
    /** Opt-in esplicito per i pochi consumer che leggono ALTRI campi del form (cross-field), non
     * solo il proprio `name` — es. interpolazione `{{variabile}}` da qualunque campo (Prompt.tsx).
     * Default `false`: il consumer si ri-renderizza solo quando cambia il proprio `name`, non ad
     * ogni cambiamento nel form. Un consumer che sottoscrive un path "genitore" (non-leaf, es. un
     * blocco di campi annidati) NON ha bisogno di questo flag: reagisce già a qualunque discendente
     * cambi, perché applyChangeToRecord clona ogni container lungo il percorso dalla radice alla
     * chiave finale, quindi il valore al path genitore cambia riferimento comunque. */
    subscribeToFullRecord?: boolean;
}
interface FormContextResult {
    value: FieldValue;
    handleChange: FormHandleChange;
    formWrapClass?: string;
    record: RecordProps;
}

const cloneContainer = (value: unknown): Record<string, unknown> | unknown[] => (
    Array.isArray(value)
        ? [...value]
        : (value && typeof value === "object")
            ? { ...(value as Record<string, unknown>) }
            : {}
);

const isArrayIndex = (value: string) => !Number.isNaN(Number(value));

const normalizeInputValue = (rawValue: FieldValue, inputType: InputType) => {
    if (!["number", "range"].includes(inputType)) return rawValue;
    return rawValue === "" || rawValue == null ? "" : Number(rawValue);
};

const createContainer = (nextKey?: string) => {
    return nextKey !== undefined && isArrayIndex(nextKey) ? [] : {};
};

const applyChangeToRecord = (
    source: RecordProps | undefined,
    event: ChangeHandler,
    inputType: InputType
): RecordProps => {
    const path = event.target.name.split(".");
    const nextValue = normalizeInputValue(event.target.value, inputType);

    const root = cloneContainer(source ?? {}) as RecordProps;
    let cursor: Record<string, unknown> = root as Record<string, unknown>;
    // Dynamic path traversal across nested objects/arrays.

    for (let i = 0; i < path.length - 1; i++) {
        const key = path[i];
        const nextKey = path[i + 1];
        const currentValue = cursor[key];

        cursor[key] =
            currentValue != null && typeof currentValue === "object"
                ? cloneContainer(currentValue)
                : createContainer(nextKey);

        cursor = cursor[key] as Record<string, unknown>;
    }

    const finalKey = path[path.length - 1];
    if (nextValue == null || nextValue === "") {
        if (Array.isArray(cursor) && isArrayIndex(finalKey)) {
            (cursor as unknown[]).splice(Number(finalKey), 1);
        } else {
            delete cursor[finalKey];
        }
    } else {
        cursor[finalKey] = nextValue;
    }

    return root;
};

/** Label of a field: a text, or a React node (e.g. the text with an info button next to it). */
export type FieldLabel = React.ReactNode;

export interface FormFieldProps extends UIProps {
    name: string;
    /** A text or a React node; where a text is needed (messages, `aria-label`) its text is used. */
    label?: FieldLabel;
    labelMode?: LabelMode;
    value?: FieldValue;
    required?: boolean;
    onChange?: FieldOnChange;
    defaultValue?: FieldValue;
    inheritWrapperClassName?: boolean;
}

interface SetFormFieldsNameProps {
    children: React.ReactNode;
    parentName: string;
    parentKey?: string;
    wrapperClassName?: string;
}

const FormContext = createContext<FormProviderProps | null>(null);

// -- Validation context -------------------------------------------------------

/** CR-169: what the `Form` checks on a field before saving or sending. */
export interface FieldValidationConstraints {
    required?: boolean;
    label?: FieldLabel;
    validator?: (value: FieldValue) => string | undefined | Promise<string | undefined>;
}

interface FormValidationContextValue {
    registerField: (name: string, ref: React.MutableRefObject<FieldValidationConstraints>) => void;
    unregisterField: (name: string) => void;
    clearFieldError: (name: string) => void;
    errors: Record<string, string>;
}

export const FormValidationContext = createContext<FormValidationContextValue | null>(null);

/**
 * Hook for field components to register themselves for validation and receive
 * their error message. Call it in every field that supports `required`.
 * CR-169: public, with `useFormContext`, for a field built outside the framework: it takes part in the validation of
 * the `Form` (required, validator) as the fields of the framework do.
 */
export const useFieldValidation = (name: string, constraints: FieldValidationConstraints): string | undefined => {
    const ctx = useContext(FormValidationContext);
    const constraintsRef = useRef<FieldValidationConstraints>(constraints);
    constraintsRef.current = constraints; // always up to date without re-triggering registration

    useEffect(() => {
        if (!ctx) return;
        ctx.registerField(name, constraintsRef);
        return () => ctx.unregisterField(name);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [name]);

    return ctx?.errors[name];
};

export const useFormContext = ({name, onChange, wrapperClassName, inputType = "text", defaultValue, inheritWrapperClassName = true, subscribeToFullRecord = false}: FormContextProps): FormContextResult => {
    const ctx = useContext(FormContext);
    if (!ctx) throw new Error("useFormContext must be used within a FormContext.Provider");
    if (!name) throw new Error("useFormContext: name is required");

    const validationCtx = useContext(FormValidationContext);

    // CR-081: selettore per-path invece di leggere l'intero record — getSnapshot ritorna lo
    // STESSO riferimento di prima quando il percorso `name` non è stato toccato dall'ultimo
    // edit (applyChangeToRecord clona solo il ramo del path scritto, mai i fratelli), quindi
    // useSyncExternalStore fa bail-out del re-render con Object.is, esattamente il meccanismo
    // che un useContext puro non può offrire. `subscribeToFullRecord` è l'opt-in esplicito per i
    // pochi consumer che devono reagire a QUALUNQUE campo (vedi il commento su
    // FormContextProps.subscribeToFullRecord).
    const getSnapshot = useCallback(() => {
        const record = ctx.store.getRecord();
        if (subscribeToFullRecord) return record ?? EMPTY_RECORD;
        const currentValue = name.split(".").reduce<FieldValue | undefined>(
            (acc, key) => {
                if (acc === null || acc === undefined) return undefined;
                if (Array.isArray(acc)) {
                    const idx = Number(key);
                    return isNaN(idx) ? undefined : acc[idx] as FieldValue | undefined;
                }
                if (typeof acc !== 'object') return undefined;
                return (acc as RecordProps)[key];
            },
            record
        );
        return currentValue;
    }, [ctx.store, name, subscribeToFullRecord]);

    const rawValue = useSyncExternalStore(ctx.store.subscribe, getSnapshot);

    const value = useMemo(() => {
        if (rawValue === undefined && defaultValue !== undefined) {
            return defaultValue ?? '';
        }
        return (rawValue as FieldValue | undefined) ?? '';
    }, [rawValue, defaultValue]);

    const handleChange = useCallback((event: ChangeHandler) => {
        validationCtx?.clearFieldError(event.target.name);
        let nextRecord: RecordProps | undefined;
        ctx.store.setRecord((prev) => {
            nextRecord = applyChangeToRecord(prev, event, inputType);
            return nextRecord;
        });
        onChange?.({
            event,
            name,
            value: event.target.value,
            record: nextRecord ?? {},
            onChange: (nextEvent) => {
                ctx.store.setRecord((prev) => applyChangeToRecord(prev, nextEvent, inputType));
            }
        });
    }, [validationCtx, ctx.store, onChange, name, inputType]);

    return {
        value,
        handleChange,
        formWrapClass: [wrapperClassName, inheritWrapperClassName ? ctx.wrapperClassName : undefined].filter(Boolean).join(" "),
        record: (subscribeToFullRecord ? rawValue as RecordProps : ctx.store.getRecord()) ?? {},
    };
};

type UseHandleDropProps = {
    name: string;
    value: FieldValue;
    handleChange?: FormHandleChange;
};

export const useHandleDrop = ({ name, value, handleChange }: UseHandleDropProps) => {
    return React.useCallback(
        (e: React.DragEvent<HTMLTextAreaElement | HTMLInputElement>) => {
            e.preventDefault();

            const target = e.target as HTMLTextAreaElement | HTMLInputElement;
            const raw = e.dataTransfer.getData("text/plain");
            const text = `${raw}`;

            target.focus();

            // Calculate caret position.
            const caretPosition = (() => {
                const position =
                    document.caretPositionFromPoint?.(e.clientX, e.clientY) ??
                    (document as unknown as { caretRangeFromPoint?: (x: number, y: number) => { offset?: number } }).caretRangeFromPoint?.(e.clientX, e.clientY);
                return position && "offset" in position
                    ? (position.offset ?? target.value.length)
                    : target.value.length;
            })();

            const valueStr = String(value ?? "");
            const newValue =
                valueStr.slice(0, caretPosition) +
                text +
                valueStr.slice(caretPosition);

            handleChange?.({
                target: {
                    value: newValue.trim(),
                    name,
                },
            });

            requestAnimationFrame(() => {
                const newPosition = caretPosition + text.length;
                target.setSelectionRange(newPosition, newPosition);
            });
        },
        [name, value, handleChange]
    );
};

function setParentName(name: string, parentName: string) {
    // CR-140: a name already under its parent (`items.0.name` in the row `items.0`) stays as it is.
    if (name.startsWith(`${parentName}.`)) return name;
    if (name.indexOf('.') === -1 || parentName.indexOf('.') === -1) return `${parentName}.${name}`;

    const min = Math.min(name.length, parentName.length);
    let i = 0;

    while (i < min && name.charCodeAt(i) === parentName.charCodeAt(i)) i++;

    const lastDot = name.lastIndexOf('.', i - 1);
    if (lastDot === -1) return `${parentName}.${name}`;

    return `${parentName}.${name.slice(lastDot + 1)}`;
}

export const setFormFieldsName = ({children, parentName, parentKey, wrapperClassName}: SetFormFieldsNameProps): React.ReactNode => {
    return React.Children.map(children, (child) => {
        if (!parentName || !React.isValidElement<React.PropsWithChildren<{
            name?: string;
            wrapperClassName?: string;
            before?: React.ReactNode;
            after?: React.ReactNode;
        }>>(child)) return child;

        const {name, children: childChildren} = child.props;
        const newProps: Record<string, unknown> = {};
        if (name) {
            newProps.name = setParentName(name, parentName);
            newProps.key = parentKey ?? newProps.name;
            newProps.wrapperClassName = child.props.wrapperClassName ?? wrapperClassName;

            if (child.props.before && React.isValidElement(child.props.before) ) {
                newProps.before = setFormFieldsName({
                    children: child.props.before,
                    parentName,
                    parentKey: `${newProps.key}.before` ,
                });
            }
            if (child.props.after && React.isValidElement(child.props.after) ) {
                newProps.after = setFormFieldsName({
                    children: child.props.after,
                    parentName,
                    parentKey: `${newProps.key}.after` ,
                });
            }
        }
        if (childChildren && typeof childChildren !== 'function') {
            newProps.children = setFormFieldsName({
                children: childChildren,
                parentName,
                parentKey,
                wrapperClassName,
            });
        }

        return React.cloneElement(child as React.ReactElement, newProps as Record<string, unknown>);
    });
};

export type FormSaveArgs = {
    record?: RecordProps;
    prevRecord?: RecordProps;
    storagePath?: string;
    action: 'create' | 'update';
}

export type FormDeleteArgs = {
    record?: RecordProps;
}

export type FormFinallyArgs = {
    record?: RecordProps;
    /** `submit` after `onSubmit` (action form); the others after a save or a delete. */
    action: 'create' | 'update' | 'delete' | 'submit';
}

/** What `onSubmit` receives: the record of the fields, as typed. */
export type FormSubmitArgs = {
    record: RecordProps;
}

/**
 * Called on save. Return a provider path to write the record there, `undefined` to write it at the
 * Form's `path` (nothing written without a `path`), `false` when it failed and the page already says
 * why (nothing written, no notice, `save()` resolves `false`). Throwing shows its message in the Form's notice.
 */
export type FormSaveHandler = (args: FormSaveArgs) => Promise<string | undefined | false>;
export type FormDeleteHandler = (args: FormDeleteArgs) => Promise<string | undefined>;
export type FormFinallyHandler = (args: FormFinallyArgs) => Promise<boolean>;
/**
 * The action of an action form. Throwing shows its message in the Form's notice; returning `false` means it
 * failed and the page already says why (no notice, no `onComplete`, `save()` resolves `false`).
 */
export type FormSubmitHandler = (args: FormSubmitArgs) => Promise<void | false> | void | false;

/**
 * CR-142 — the danger zone of a Form (`Form.dangerZone`): set, it replaces the Delete button of the footer. Its first
 * action deletes the record (the same `onDelete` and path as the button), confirmed by typing a key; `actions` follow.
 */
export interface FormDangerZone {
    /** Title of the zone. Default: "Danger zone" in the language of the app. */
    title?: React.ReactNode;
    description?: React.ReactNode;
    /**
     * The deletion, first action of the zone (only on a record that exists, as the Delete button): its texts and the
     * key to type, by default the key of the record. `false`: no deletion, only `actions`.
     */
    delete?: false | {
        title?: React.ReactNode;
        description?: React.ReactNode;
        label?: string;
        /** The key the person types to delete: the name of the record, its id. */
        key?: string | ((record: RecordProps) => string);
    };
    /** Other actions after the deletion (block, disable, anonymize…), from the record when a function. */
    actions?: DangerZoneAction[] | ((args: { record: RecordProps }) => DangerZoneAction[]);
}

/** Props shared by both kinds of Form: the one that saves a record and the one that runs an action. */
interface FormCommonProps {
    /**
     * CR-142: the danger zone at the bottom of the form, in place of the Delete button of the footer: the deletion
     * first (with a key to type), then `actions`. Omitted, the Form has its Delete button as before.
     */
    dangerZone?: FormDangerZone;
    /** Visual wrapper: `"card"` adds a card shell; `"empty"` renders bare. */
    appearance?: "card" | "empty";
    /** Shared controller for external actions, custom save buttons and draft state. */
    controller?: FormController;
    /** Custom content rendered in the form header area. */
    header?: React.ReactNode;
    /** Custom content rendered in the form footer area. */
    footer?: React.ReactNode;
    /** Transform the record after loading from the provider. */
    onLoad?: (record: RecordProps) => void;
    /** Called on every field change with the current record state. */
    onRecordChange?: (record: RecordProps) => void;
    /** Called after a save, a delete or a submit that worked. Return `false` to suppress default navigation. */
    onComplete?: FormFinallyHandler;
    /** Log field-change events to the console (dev helper). */
    log?: boolean;
    /** Show the inline notice banner (saved, deleted, required fields, errors). Defaults to `true`; `false` lets an error of `onSave`/`onSubmit` reject `save()` instead. */
    showNotice?: boolean;
    /**
     * Stable bucket that isolates this form's local draft. Omit to disable draft persistence.
     * The Form appends its own path/route identity, so one bucket safely serves many forms.
     */
    draftBucket?: string;
    /** When provided, the save/delete notice is rendered sticky at the top of this container
     *  instead of inline in the form footer. Ideal for full-page forms outside a modal. */
    noticeAnchorRef?: React.RefObject<HTMLElement | null>;
    /** Render a Back navigation button in the footer. */
    showBack?: boolean;
    /** CSS classes on the outermost wrapper element. */
    wrapperClassName?: string;
    /** CSS classes on the header container. */
    headerClassName?: string;
    /** CSS classes on the form body element. */
    className?: string;
    /** CSS classes on the footer container. */
    footerClassName?: string;
    /**
     * CSS classes on the native `<form>` element itself — distinct from `wrapperClassName`
     * (the outer `Wrapper` div) and `className` ("card" appearance's body). Needed whenever
     * a layout must cascade real height/flex context through the form (e.g. a full-height
     * field like `CodeEditor`'s `minHeight="fill"`) instead of reaching in via an arbitrary
     * `[&>form]:` child selector on `wrapperClassName`.
     */
    formClassName?: string;
    /** Field elements, a render-prop receiving the field tree, or a record-aware function. */
    children?: React.ReactNode | ((fields: FormTree) => React.ReactNode) | ((args: { record?: RecordProps }) => React.ReactNode);
    /** Initial field values (a new record, or the proposed values of an action). */
    defaultValues?: RecordProps;
}

/** What a Form that saves a record takes: where, how and what it writes. */
interface FormSaveOptions {
    /** Provider path the record is read from and written to. Omitted: read from the route hash if any, else nothing read; nothing written unless `onSave` returns a path. */
    path?: string;
    /** Generate a custom primary key for new records instead of auto-push. */
    keyGenerator?: (record: RecordProps) => string;
    /**
     * Called on save, after the fields are valid and only when one changed. Return a provider path to
     * write the record there, `undefined` to write it at `path`. To run an action instead (call a
     * command, send a code) use `onSubmit`.
     */
    onSave?: FormSaveHandler;
    /** Called before deletion. Return a path override or `undefined`. */
    onDelete?: FormDeleteHandler;
}

/**
 * A Form that saves a record: it reads it from `path`, writes it there (or where `onSave` says),
 * shows "Saved", and saves only when a field changed. It shows its own Save button in the card.
 */
export interface FormSaveProps extends FormCommonProps, FormSaveOptions {
    onSubmit?: never;
}

/**
 * An action form: it saves nothing. On submit (Enter in a field, or `useFormController().save()` from
 * your own button) it checks the fields and calls `onSubmit({ record })`, changed or not. No Save
 * button, no "Saved": the button and what follows are yours; an error of `onSubmit` shows in its
 * notice. It takes no `path`, `onSave`, `onDelete` or `keyGenerator`.
 */
export interface FormSubmitProps extends FormCommonProps {
    /** The action: e.g. `({ record }) => call('requestLoginCode', record)`. */
    onSubmit: FormSubmitHandler;
    path?: never;
    keyGenerator?: never;
    onSave?: never;
    onDelete?: never;
}

/** Public props for `<Form>`: a Form that saves a record (`FormSaveProps`) or an action form (`FormSubmitProps`, with `onSubmit`). */
export type FormProps = FormSaveProps | FormSubmitProps;

/** What the inner Form takes: either kind, checked by `Form`. */
interface FormDataProps extends FormCommonProps, FormSaveOptions {
    onSubmit?: FormSubmitHandler;
}

interface FormDatabaseProps extends FormDataProps {
    path: string;
}
interface FormModelProps extends Omit<FormCommonProps, 'children'>, FormSaveOptions {
    model: ModelProps;
    children?: ((fields: FormTree) => React.ReactNode);
}

function Form(props: FormProps) {
    const location = useLocation();
    const { path, keyGenerator, defaultValues, children, ...rest } = props as FormDataProps;

    // An action form saves nothing: never with what a saving Form takes (JavaScript callers too).
    if (rest.onSubmit && (path !== undefined || keyGenerator || rest.onSave || rest.onDelete)) {
        throw new Error('Form: onSubmit makes an action form, which saves nothing: it takes no path, onSave, onDelete or keyGenerator.');
    }
    if (rest.onSubmit) {
        return <FormData children={children} defaultValues={defaultValues} {...rest} />;
    }

    const getDbPath = (p: string | undefined) => (
        p ?? (location.hash
            ? `${trimSlash(location.pathname)}/${location.hash.slice(1)}`
            : undefined)
    );

    const dbPath = getDbPath(path);

    // keyGenerator -> always FormData (create mode, no DB read).
    return defaultValues || !dbPath || keyGenerator
        ? <FormData children={children} defaultValues={defaultValues} path={path} keyGenerator={keyGenerator} {...rest} />
        : <FormDatabase children={children} defaultValues={defaultValues} path={dbPath} keyGenerator={keyGenerator} {...rest} />;
}

export const FormDatabase = (props: FormDatabaseProps) => {
    const { path, defaultValues, ...rest } = props;
    const db = useDataProvider();
    const common = useI18n('common');

    const [record, setRecord] = useState<RecordProps | undefined>(undefined);

    useEffect(() => {
        db.read(path).then(data => {
            setRecord({ ...defaultValues, ...data});
        }).catch(error => {
            console.error(error);
            setRecord({});
        });
    }, [db, path, defaultValues]);

    if (!record) {
        return <p className={"p-4"}><span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />{common.loading}</p>;
    }

    return <FormData {...rest} defaultValues={record} path={path} />;
};

type NoticeProps = {
    type: "danger" | "success" | "info" | "warning" | "primary" | "secondary" | "light" | "dark";
    message: string;
};

type DraftNoticeState = FormDraftStatus;

const createRecordSnapshot = (value: RecordProps | undefined): string => (
    JSON.stringify(cleanRecord(value ?? {}))
);

const parseDraftRecord = (raw: string | null): RecordProps | undefined => {
    if (!raw) return undefined;

    try {
        const parsed = JSON.parse(raw) as unknown;
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
            return parsed as RecordProps;
        }
    } catch {
        return undefined;
    }

    return undefined;
};

// CR-081: store esterno per il record del Form, stesso pattern già in uso in form-controller.ts
// (useSyncExternalStore). Prima `record` viveva in un useState di FormData e veniva propagato ai
// campi tramite un React Context il cui `value` si ricreava ad ogni keystroke — React Context non
// fa subscription selettiva, quindi OGNI consumer di useFormContext (anche su un campo diverso da
// quello appena editato) si ri-renderizzava ad ogni carattere digitato in QUALUNQUE punto del
// form. Spostare il record in questo store disaccoppia "chi possiede il dato" (questo store) da
// "chi lo consuma" (useFormContext, sotto, con un selettore per-path via useSyncExternalStore) —
// FormData stesso continua a sottoscriversi con un selettore identità (nessun cambio di
// comportamento per la sua logica interna: isDirty, draft, controllerStore, handleSave restano
// tutti invariati, solo la fonte del dato cambia da useState a questo store).
type RecordUpdater = RecordProps | undefined | ((prev: RecordProps | undefined) => RecordProps | undefined);
interface RecordStore {
    getRecord: () => RecordProps | undefined;
    setRecord: (updater: RecordUpdater) => void;
    subscribe: (listener: () => void) => () => void;
}
function createRecordStore(initial: RecordProps | undefined): RecordStore {
    let record = initial;
    const listeners = new Set<() => void>();
    return {
        getRecord: () => record,
        setRecord: (updater) => {
            record = typeof updater === 'function'
                ? (updater as (prev: RecordProps | undefined) => RecordProps | undefined)(record)
                : updater;
            listeners.forEach((listener) => listener());
        },
        subscribe: (listener) => {
            listeners.add(listener);
            return () => listeners.delete(listener);
        },
    };
}
// Riferimento stabile per il selettore "record intero" (subscribeToFullRecord) quando il record è
// undefined — mai un `{}` letterale nuovo ad ogni chiamata di getSnapshot, altrimenti
// useSyncExternalStore vedrebbe uno snapshot "diverso" ad ogni render (Object.is su due oggetti
// letterali distinti è sempre false) e ri-renderizzerebbe all'infinito.
const EMPTY_RECORD: RecordProps = {};

const FormData = ({
    children,
    appearance = undefined,
    controller = undefined,
    header = undefined,
    footer = undefined,
    path = undefined,
    defaultValues = undefined,
    keyGenerator = undefined,
    onLoad = undefined,
    onRecordChange = undefined,
    onSave = undefined,
    onDelete = undefined,
    onComplete = undefined,
    log = false,
    showNotice = true,
    onSubmit = undefined,
    draftBucket = undefined,
    noticeAnchorRef = undefined,
    showBack = false,
    wrapperClassName = undefined,
    headerClassName = undefined,
    className = undefined,
    footerClassName = undefined,
    formClassName = undefined,
    dangerZone = undefined
}: FormDataProps) => {
    const location = useLocation();
    const theme = useTheme("form");
    const dict = useI18n('form');
    const dictDanger = useI18n('dangerZone');
    const db = useDataProvider();
    const formController = useFormController(controller);
    const controllerStore = getFormControllerStore(formController);

    const recordStoreRef = useRef<RecordStore | undefined>(undefined);
    if (!recordStoreRef.current) recordStoreRef.current = createRecordStore(defaultValues);
    const recordStore = recordStoreRef.current;
    // Selettore identità: FormData possiede il record, deve reagire a QUALSIASI cambiamento —
    // stesso identico comportamento di prima (`useState`), solo la fonte del dato cambia.
    const record = useSyncExternalStore(recordStore.subscribe, recordStore.getRecord);
    const setRecord = recordStore.setRecord;
    const [isSaving, setIsSaving] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const isNewRecord = !defaultValues?.[RECORD_KEY];
    const baselineRecordRef = useRef<RecordProps>(safeClone(defaultValues ?? {}));
    const [baselineSnapshot, setBaselineSnapshot] = useState(() => createRecordSnapshot(defaultValues));
    const [draftNoticeState, setDraftNoticeState] = useState<DraftNoticeState>(null);
    const draftFlushRef = useRef<{
        storageKey?: string;
        record?: RecordProps;
        isDirty: boolean;
    }>({ isDirty: false });

    const draftStorageKey = useMemo(() => {
        if (!draftBucket) return undefined;
        const normalizedBucket = normalizeKey(draftBucket);
        const identity = path || `${location.pathname}${location.hash || ''}`;
        const normalizedIdentity = normalizeKey(identity);
        return normalizedBucket && normalizedIdentity
            ? `llmnative.form-draft.${normalizedBucket}.${normalizedIdentity}`
            : undefined;
    }, [draftBucket, location.pathname, location.hash, path]);

    // An action form submits as it is (its values may already be the submission); a saving one needs a change.
    const isAction = Boolean(onSubmit);
    const requireChanges = !isAction;
    const canSave = Boolean(onSubmit || onSave || path || !isNewRecord);
    const canDelete = Boolean(onDelete || !isNewRecord);
    // BUG FISSATO: girava `createRecordSnapshot` (clone ricorsivo completo di TUTTO il record +
    // JSON.stringify) dentro un useMemo con `record` come dep — quindi ad OGNI keystroke su
    // QUALUNQUE campo, anche il più piccolo, anche quando il record contiene blocchi di codice
    // lunghi (Template/CSS/JS) e uno schema esteso. Non può diventare debounced (un test esistente,
    // Form.test.tsx "lets an external button reuse native dirty state...", verifica che il
    // bottone Save si abiliti SINCRONAMENTE subito dopo un change, senza waitFor) — quindi la
    // comparazione resta sincrona, ma `recordsEqual` (stessa semantica di normalizzazione di
    // cleanRecord, nessuna allocazione) esce alla prima differenza trovata invece di clonare e
    // serializzare l'intero albero ad ogni carattere.
    const isDirty = useMemo(
        () => !recordsEqual(record, baselineRecordRef.current),
        [record, baselineRecordRef.current]
    );
    const noChangesToSave = dict.noChangesToSave ?? 'No changes to save';
    const draftRestoreTitle = dict.draftRestoreTitle ?? 'Unsaved changes found';
    const draftRestoreMessage = dict.draftRestoreMessage ?? 'A local draft is available for this form. Restore it or discard it.';
    const draftRestoreAction = dict.draftRestoreAction ?? 'Restore';
    const draftDiscardAction = dict.draftDiscardAction ?? 'Discard';
    const draftRestoredTitle = dict.draftRestoredTitle ?? 'Draft restored';
    const draftRestoredMessage = dict.draftRestoredMessage ?? 'The local draft has been restored. You can still discard it for a few seconds.';

    const clearDraftStorage = useCallback(() => {
        if (!draftStorageKey || typeof localStorage === 'undefined') return;
        localStorage.removeItem(draftStorageKey);
    }, [draftStorageKey]);

    const readStoredDraft = useCallback(() => {
        if (!draftStorageKey || typeof localStorage === 'undefined') return undefined;
        return parseDraftRecord(localStorage.getItem(draftStorageKey));
    }, [draftStorageKey]);

    const restoreBaselineRecord = useCallback(() => {
        setRecord(safeClone(baselineRecordRef.current));
    }, []);

    const [notification, setNotification] = useState<NoticeProps | undefined>(undefined);
    const notice = useCallback(({ message, type = "danger" }: NoticeProps) => {
        if (showNotice) {
            setNotification({ type, message });
        }
    }, [showNotice]);

    const [errors, setErrors] = useState<Record<string, string>>({});
    const fieldRefs = useRef<Record<string, React.MutableRefObject<FieldValidationConstraints>>>({});
    const containerRef = useRef<HTMLFormElement>(null);
    const recordRef = useRef(record);
    const defaultValuesRef = useRef(defaultValues);
    const onSaveRef = useRef(onSave);
    const onSubmitRef = useRef(onSubmit);
    const onDeleteRef = useRef(onDelete);
    const onCompleteRef = useRef(onComplete);
    const pathRef = useRef(path);
    const logRef = useRef(log);

    const discardStoredDraft = useCallback(() => {
        clearDraftStorage();
        restoreBaselineRecord();
        setDraftNoticeState(null);
    }, [clearDraftStorage, restoreBaselineRecord]);

    const restoreStoredDraft = useCallback(() => {
        const storedDraft = readStoredDraft();
        if (!storedDraft) {
            setDraftNoticeState(null);
            return;
        }

        setRecord(safeClone(storedDraft));
        setDraftNoticeState("restored");
    }, [readStoredDraft]);

    const resetForm = useCallback(() => {
        setErrors({});
        setNotification(undefined);
        setDraftNoticeState(null);
        restoreBaselineRecord();
    }, [restoreBaselineRecord]);

    const registerField = useCallback((name: string, ref: React.MutableRefObject<FieldValidationConstraints>) => {
        fieldRefs.current[name] = ref;
    }, []);

    const unregisterField = useCallback((name: string) => {
        delete fieldRefs.current[name];
    }, []);

    const clearFieldError = useCallback((name: string) => {
        setErrors(prev => {
            if (!prev[name]) return prev;
            const { [name]: _, ...rest } = prev;
            return rest;
        });
    }, []);

    const validateFields = useCallback(async (): Promise<boolean> => {
        const newErrors: Record<string, string> = {};
        for (const [fieldName, constraintsRef] of Object.entries(fieldRefs.current)) {
            const { required, label, validator } = constraintsRef.current;
            const value = fieldName
                .split('.')
                .reduce<FieldValue | undefined>(
                    (acc, key) => {
                        if (acc === null || acc === undefined) return undefined;
                        if (Array.isArray(acc)) return acc[Number(key)] as FieldValue | undefined;
                        if (typeof acc !== 'object') return undefined;
                        return (acc as RecordProps)[key];
                    },
                    recordRef.current
                );
            if (required) {
                const empty =
                    value === null ||
                    value === undefined ||
                    (typeof value === 'string' && value.trim() === '') ||
                    (Array.isArray(value) && value.length === 0);
                if (empty) {
                    // A label may be a node: the message uses its text.
                    const field = labelText(label);
                    newErrors[fieldName] = field
                        ? interpolate(dict.requiredField, { field })
                        : dict.requiredFieldGeneric;
                    continue;
                }
            }
            if (validator) {
                const msg = await validator(value);
                if (msg) newErrors[fieldName] = msg;
            }
        }
        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) {
            const firstName = Object.keys(newErrors)[0];
            requestAnimationFrame(() => {
                containerRef.current
                    ?.querySelector<HTMLElement>(`[name="${CSS.escape(firstName)}"]`)
                    ?.focus();
            });
        }
        return Object.keys(newErrors).length === 0;
    }, [dict]);

    const computeSavePath = useCallback((rec: RecordProps): string | undefined => {
        if (!path) return undefined;
        const base = trimSlash(path);
        if (isNewRecord) {
            const segments = base.split('/').filter(Boolean);
            // Even segment count = doc path (e.g. /table/id) - ID already embedded, save directly.
            if (segments.length % 2 === 0 && !keyGenerator) {
                return `/${base}`;
            }
            const key = keyGenerator?.(rec) ?? Date.now().toString();
            return `/${base}/${key}`;
        }
        const key = rec[RECORD_KEY];
        if (!key) return path;
        const segments = base.split('/').filter(Boolean);
        const parent = segments[segments.length - 1] === key
            ? segments.slice(0, -1).join('/')
            : base;
        return `/${parent}/${key}`;
    }, [path, keyGenerator, isNewRecord]);

    const handleFinally = useCallback(async (action: FormFinallyArgs['action']) => {
        if (action !== 'submit' && logRef.current && pathRef.current && db) {
            const when = new Date().toISOString();
            const user = getGlobalVars("user");
            db.set(`/log/${pathRef.current}/${normalizeKey(when)}`, {
                user: user?.email ?? 'unknown',
                when,
                action,
                record: recordRef.current,
            });
        }

        // An action says nothing of its own: what follows it is the caller's.
        if (action !== 'submit') notice({ message: action === 'delete' ? dict.deleteSuccess : dict.saveSuccess, type: "success" });

        return (await onCompleteRef.current?.({record: recordRef.current, action})) ?? true;
    }, [db, notice, dict]);

    const handleSave = useCallback(async (event?: FormActionEvent): Promise<boolean> => {
        event?.preventDefault?.();
        if (requireChanges && !isDirty) {
            showNotice && setNotification({ message: noChangesToSave, type: "info" });
            return false;
        }

        flushSync(() => {
            setErrors({});
            showNotice && setNotification(undefined);
        });
        if (!(await validateFields())) {
            showNotice && setNotification({ message: dict.noticeRequiredFields, type: "warning" });
            return false;
        }

        // The error of onSave/onSubmit in the notice; without a notice, save() rejects with it.
        const failed = (error: unknown): false => {
            if (!showNotice) throw error;
            const message = error instanceof Error && error.message ? error.message : typeof error === 'string' && error ? error : dict.saveError;
            setNotification({ message, type: "danger" });
            return false;
        };

        if (onSubmitRef.current) {
            setIsSaving(true);
            try {
                if ((await onSubmitRef.current({ record: safeClone(recordRef.current ?? {}) })) === false) return false;
            } catch (error) {
                return failed(error);
            } finally {
                setIsSaving(false);
            }
            clearDraftStorage();
            setDraftNoticeState(null);
            return await handleFinally('submit');
        }

        const action = isNewRecord ? "create" : "update";
        setIsSaving(true);
        try {
            const returned = onSaveRef.current
                ? await onSaveRef.current({
                    record: recordRef.current,
                    prevRecord: defaultValuesRef.current,
                    action,
                    storagePath: pathRef.current,
                })
                : undefined;
            if (returned === false) return false;
            const recordStoragePath = returned ?? computeSavePath(recordRef.current ?? {});

            recordStoragePath && await db.set(recordStoragePath, cleanRecord(recordRef.current));
            baselineRecordRef.current = safeClone(recordRef.current ?? {});
            setBaselineSnapshot(createRecordSnapshot(recordRef.current));
            clearDraftStorage();
            setDraftNoticeState(null);
        } catch (error) {
            return failed(error);
        } finally {
            setIsSaving(false);
        }
        return await handleFinally(action);
    }, [clearDraftStorage, computeSavePath, db, dict.noticeRequiredFields, dict.saveError, handleFinally, isDirty, isNewRecord, noChangesToSave, requireChanges, showNotice, validateFields]);

    const handleDelete = useCallback(async (event?: FormActionEvent): Promise<boolean> => {
        event?.preventDefault?.();
        showNotice && setNotification(undefined);

        setIsDeleting(true);
        try {
            const recordStoragePath =
                (onDeleteRef.current && await onDeleteRef.current({ record: recordRef.current }))
                ?? computeSavePath(recordRef.current ?? {});

            recordStoragePath && await db.remove(recordStoragePath);
            clearDraftStorage();
            setDraftNoticeState(null);
            return await handleFinally("delete");
        } finally {
            setIsDeleting(false);
        }
    }, [clearDraftStorage, computeSavePath, db, handleFinally, showNotice]);

    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => {
        const nextDefaultValues = safeClone(defaultValues ?? {});

        if (defaultValues) {
            setRecord(nextDefaultValues);
            onLoad?.(safeClone(nextDefaultValues));
        }

        baselineRecordRef.current = nextDefaultValues;
        setBaselineSnapshot(createRecordSnapshot(nextDefaultValues));

        if (!draftBucket) {
            setDraftNoticeState(null);
            return;
        }

        const storedDraft = readStoredDraft();
        if (storedDraft && createRecordSnapshot(storedDraft) !== createRecordSnapshot(nextDefaultValues)) {
            setDraftNoticeState("restore");
            return;
        }

        setDraftNoticeState(null);
    }, [JSON.stringify(defaultValues), draftBucket, onLoad, readStoredDraft]);

    useEffect(() => {
        recordRef.current = record;
        if (record !== undefined) onRecordChange?.(record);
    }, [record, onRecordChange]);

    useEffect(() => {
        defaultValuesRef.current = defaultValues;
        onSaveRef.current = onSave;
        onSubmitRef.current = onSubmit;
        onDeleteRef.current = onDelete;
        onCompleteRef.current = onComplete;
        pathRef.current = path;
        logRef.current = log;
    }, [defaultValues, log, onComplete, onDelete, onSave, onSubmit, path]);

    useEffect(() => {
        if (!draftStorageKey || typeof localStorage === 'undefined' || record === undefined) return;

        if (!isDirty) {
            const storedDraft = readStoredDraft();
            if (storedDraft && createRecordSnapshot(storedDraft) !== baselineSnapshot) {
                return;
            }
            localStorage.removeItem(draftStorageKey);
            return;
        }

        const timer = window.setTimeout(() => {
            try {
                localStorage.setItem(draftStorageKey, JSON.stringify(cleanRecord(record)));
            } catch {
                // Most commonly QuotaExceededError — a record with an unsent base64 file upload
                // (no StorageProvider/uploadPath wired for that field) can easily exceed the
                // ~5-10MB localStorage budget on its own. Left uncaught, this silently stops
                // updating the draft: localStorage keeps the last write that DID fit, so a later
                // "Restore" brings back a state from before the oversized change — not a partial
                // one, since nothing partial was ever written.
                notice({ type: 'warning', message: dict.draftSaveError ?? 'Could not save a local draft — the change is too large for browser storage (e.g. an unsent image upload). Save the form to keep it.' });
            }
        }, 150);

        return () => window.clearTimeout(timer);
    }, [baselineSnapshot, draftStorageKey, isDirty, notice, readStoredDraft, record]);

    // The debounced write above keeps typing cheap, but route changes can unmount a form before
    // its timer fires. Keep the latest dirty snapshot separately and flush it on unmount so a
    // user never loses the final edit while navigating away immediately.
    useEffect(() => {
        draftFlushRef.current = {
            storageKey: draftStorageKey,
            record,
            isDirty,
        };
    }, [draftStorageKey, isDirty, record]);

    useEffect(() => () => {
        const { storageKey, record: draftRecord, isDirty: hasDirtyDraft } = draftFlushRef.current;
        if (!storageKey || !hasDirtyDraft || !draftRecord || typeof localStorage === 'undefined') return;
        // Same quota risk as the debounced write above, but this runs on unmount (route change) —
        // no UI left to notify, so this is a best-effort flush: swallow and let the last
        // successful draft stand rather than throw during teardown.
        try {
            localStorage.setItem(storageKey, JSON.stringify(cleanRecord(draftRecord)));
        } catch { /* best-effort flush on unmount — nothing to notify */ }
    }, []);

    useEffect(() => {
        controllerStore.bindActions({
            save: handleSave,
            delete: handleDelete,
            reset: resetForm,
            restoreDraft: restoreStoredDraft,
            discardDraft: discardStoredDraft,
        });
    }, [controllerStore, discardStoredDraft, handleDelete, handleSave, resetForm, restoreStoredDraft]);

    useEffect(() => {
        controllerStore.setState({
            record: recordRef.current,
            isNewRecord,
            isDirty,
            canSave,
            canDelete,
            isSaving,
            isDeleting,
            saveDisabled: !canSave || (requireChanges && !isDirty) || isSaving,
            deleteDisabled: !canDelete || isDeleting,
            hasDraft: draftNoticeState !== null,
            draftStatus: draftNoticeState,
            errors,
            hasErrors: Object.keys(errors).length > 0,
        });
        // `record` (not just recordRef) MUST be a dep — otherwise this only re-publishes to
        // the controller store when isDirty/canSave/etc. happen to flip (typically once, on
        // the first keystroke), leaving controller.record frozen after that even though the
        // user keeps typing. Any caller reading useFormController().record outside of the
        // Form's own save flow (e.g. a custom submit button reading it directly) would see a
        // stale snapshot from the first edit, not the latest one.
    }, [canDelete, canSave, controllerStore, draftNoticeState, errors, isDeleting, isDirty, isNewRecord, isSaving, record, requireChanges]);

    useEffect(() => () => resetFormController(formController), [controllerStore]);

    const handleFormKeyDown = useCallback((keyboardEvent: React.KeyboardEvent<HTMLFormElement>) => {
        if (keyboardEvent.defaultPrevented) return;
        const isSaveShortcut = (keyboardEvent.ctrlKey || keyboardEvent.metaKey) && keyboardEvent.key.toLowerCase() === 's';
        if (!isSaveShortcut || formController.saveDisabled) return;

        keyboardEvent.preventDefault();
        void formController.save();
    }, [formController]);

    const handleSubmitKey = useCallback((keyboardEvent: React.KeyboardEvent<HTMLFormElement>) => {
        if (!isAction || keyboardEvent.defaultPrevented || keyboardEvent.key !== 'Enter') return;
        if (keyboardEvent.shiftKey || keyboardEvent.altKey || keyboardEvent.nativeEvent.isComposing) return;
        const target = keyboardEvent.target as HTMLElement;
        if (!(target instanceof HTMLInputElement) || ['checkbox', 'radio', 'button', 'submit', 'file', 'color', 'range'].includes(target.type)) return;
        if (target.getAttribute('role') === 'combobox' || target.getAttribute('aria-expanded') === 'true') return;
        keyboardEvent.preventDefault();
        if (!formController.saveDisabled) void formController.save();
    }, [formController, isAction]);

    const validationContextValue = useMemo(() => ({
        registerField,
        unregisterField,
        clearFieldError,
        errors,
    }), [registerField, unregisterField, clearFieldError, errors]);

    // CR-081: `store` è stabile per tutta la vita del Form (creato una sola volta in un ref) —
    // questo `useMemo` quindi non ricrea più `formCtx` ad ogni keystroke come prima (quando
    // dipendeva da `record`), eliminando il fan-out di re-render sui consumer di useFormContext.
    const formCtx = useMemo(() => ({ store: recordStore, wrapperClassName: "mb-3" as const }), [recordStore]);

    const components = useMemo(() => (
        <FormControllerContext.Provider value={formController}>
            <FormContext.Provider value={formCtx}>
                <FormValidationContext.Provider value={validationContextValue}>
                    {typeof children === 'function' ? children({record} as unknown as FormTree & { record?: RecordProps | undefined }) : children}
                </FormValidationContext.Provider>
            </FormContext.Provider>
        </FormControllerContext.Provider>
    ), [children, formController, formCtx, record, validationContextValue]);

    const notificationEl = useMemo(() => notification ? (
        <Alert
            variant={notification.type}
            appearance={noticeAnchorRef ? "default" : "text"}
            placement={noticeAnchorRef ? "sticky" : "inline"}
            anchorRef={noticeAnchorRef}
            timeout={notification.type === 'success' ? 3000 : undefined}
            onClose={notification.type === 'success' ? () => setNotification(undefined) : undefined}
        >
            {notification.message}
        </Alert>
    ) : null, [notification, noticeAnchorRef]);

    const draftNoticeEl = useMemo(() => {
        if (!draftNoticeState) return null;

        const title = draftNoticeState === "restore" ? draftRestoreTitle : draftRestoredTitle;
        const message = draftNoticeState === "restore" ? draftRestoreMessage : draftRestoredMessage;

        return (
            <Alert
                variant={draftNoticeState === "restore" ? "warning" : "info"}
                timeout={draftNoticeState === "restored" ? 6000 : undefined}
                onClose={draftNoticeState === "restored" ? () => setDraftNoticeState(null) : undefined}
            >
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                        <div className="font-medium">{title}</div>
                        <div className="text-sm opacity-90">{message}</div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                        {draftNoticeState === "restore" ? (
                            <>
                                <ActionButton
                                    label={draftRestoreAction}
                                    variant="warning"
                                    onClick={() => restoreStoredDraft()}
                                />
                                <ActionButton
                                    label={draftDiscardAction}
                                    variant="outline-secondary"
                                    onClick={() => discardStoredDraft()}
                                />
                            </>
                        ) : (
                            <ActionButton
                                label={draftDiscardAction}
                                variant="outline-secondary"
                                onClick={() => discardStoredDraft()}
                            />
                        )}
                    </div>
                </div>
            </Alert>
        );
    }, [
        discardStoredDraft,
        draftDiscardAction,
        draftNoticeState,
        draftRestoreAction,
        draftRestoreMessage,
        draftRestoreTitle,
        draftRestoredMessage,
        draftRestoredTitle,
        restoreStoredDraft,
    ]);

    // CR-142: the danger zone, the deletion first (as the Delete button would: a record that exists, or `onDelete`).
    const dangerZoneEl = useMemo(() => {
        if (!dangerZone) return null;
        const current = record ?? EMPTY_RECORD;
        const actions: DangerZoneAction[] = [];
        if (!isAction && dangerZone.delete !== false && (onDelete || !isNewRecord)) {
            const opts = dangerZone.delete ?? {};
            const key = typeof opts.key === 'function' ? opts.key(current) : opts.key;
            actions.push({
                id: 'delete',
                title: opts.title ?? dictDanger.deleteTitle,
                description: opts.description ?? dictDanger.deleteDescription,
                label: opts.label ?? dictDanger.deleteLabel,
                icon: 'trash-2',
                confirm: { key: key || String(current[RECORD_KEY] ?? '') || dictDanger.deleteLabel },
                onConfirm: () => formController.delete(),
            });
        }
        const extra = typeof dangerZone.actions === 'function' ? dangerZone.actions({ record: current }) : dangerZone.actions ?? [];
        actions.push(...extra);
        return <DangerZone title={dangerZone.title} description={dangerZone.description} actions={actions} />;
    }, [dangerZone, dictDanger, formController, isAction, isNewRecord, onDelete, record]);

    const displayComponent = useMemo(() => {
        switch (appearance) {
            case "empty":
                return <>{draftNoticeEl}{components}{notificationEl}{dangerZoneEl}</>;
            case "card":
            default:
                return (
                    <Card
                        header={header || (isAction ? undefined : <Breadcrumbs rootItem={(isNewRecord ? dict.headerAdd : dict.headerEdit)} trail={path || undefined} />)}
                        footer={(footer || notificationEl || (!isNewRecord && !dangerZone) || onSave || (onDelete && !dangerZone) || showBack || !!path) && <>
                            {footer}
                            {notificationEl}
                            {!isAction && (onSave || !!path || !isNewRecord) && <LoadingButton
                                className={cn(theme.Form.buttonSaveClass, formController.saveDisabled && "cursor-not-allowed opacity-50")}
                                label={dict.buttonSave}
                                title={formController.saveDisabled && !isDirty ? noChangesToSave : undefined}
                                disabled={formController.saveDisabled}
                                loading={formController.isSaving}
                                onClick={(event) => formController.save(event)}
                            />}
                            {!isAction && !dangerZone && (onDelete || !isNewRecord) && <LoadingButton
                                className={theme.Form.buttonDeleteClass}
                                label={dict.buttonDelete}
                                disabled={formController.deleteDisabled}
                                loading={formController.isDeleting}
                                onClick={(event) => formController.delete(event)}
                            />}
                            {showBack && <BackLink
                                className={theme.Form.buttonBackClass}
                                label={dict.buttonBack}
                            />}
                        </>}
                        headerClassName={headerClassName || theme.Form.Card.headerClassName}
                        bodyClassName={className || theme.Form.Card.bodyClassName}
                        footerClassName={footerClassName || theme.Form.Card.footerClassName}
                    >
                        <>
                            {draftNoticeEl}
                            {components}
                            {dangerZoneEl}
                        </>
                    </Card>
                );
        }
    }, [appearance, className, components, dangerZone, dangerZoneEl, isAction, dict.buttonBack, dict.buttonDelete, dict.buttonSave, dict.headerAdd, dict.headerEdit, draftNoticeEl, footer, footerClassName, formController, header, headerClassName, isDirty, isNewRecord, noChangesToSave, notificationEl, onDelete, onSave, path, showBack, theme.Form.buttonDeleteClass, theme.Form.buttonSaveClass, theme.Form.buttonBackClass, theme.Form.Card.bodyClassName, theme.Form.Card.footerClassName, theme.Form.Card.headerClassName]);

    return (
        <Wrapper className={wrapperClassName || theme.Form.wrapperClassName}>
            <form
                ref={containerRef}
                className={formClassName}
                noValidate
                onSubmit={event => event.preventDefault()}
                onKeyDownCapture={handleFormKeyDown}
                onKeyDown={(event) => { handleFormKeyDown(event); handleSubmitKey(event); }}
            >
                {displayComponent}
            </form>
        </Wrapper>
    );
};

export function FormModel({
    model,
    children,
    ...formProps
}: FormModelProps) {
    const [ fields, defaults ] = React.useMemo(() => {
        if (!model) return [{}, {}];
        return buildFormFields(model);
    }, [model]);

    const location = useLocation();
    const getDbPath = (p: string | undefined) => (
        p ?? (location.hash
            ? `${trimSlash(location.pathname)}/${location.hash.slice(1)}`
            : undefined)
    );

    console.log("formnodel nodes", children && children(fields));
    const dbPath = getDbPath(formProps.path);
    if (!dbPath) return null;

    return (
        <FormDatabase path={dbPath} defaultValues={defaults as RecordProps} {...formProps}>
            {children && children(fields)}
        </FormDatabase>

    );
}

export default Form;
