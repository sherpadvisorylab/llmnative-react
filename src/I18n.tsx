import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { en } from './conf/i18n/en';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface I18nDict {
    common: {
        save:            string;
        cancel:          string;
        delete:          string;
        close:           string;
        back:            string;
        search:          string;
        loading:         string;
        noDataFound:     string;
        pageNavigation:  string;
        previous:        string;
        next:            string;
        notFoundMessage: string;
        goHome:          string;
        /** The button that opens the menu on a small screen (the header of the scaffold). */
        openNavigation:  string;
        /** CR-129 — a read the database refused or lost. */
        loadError:  string;
        /** CR-131 — the name of the menu of the sections of a page. */
        pageSections: string;
    };
    auth: {
        signIn:         string;
        signOut:        string;
        connect:        string;
        connected:      string;
        authenticated:  string;
        notConfigured:  string;
        notImplemented: string;
    };
    /** CR-127 — the access screens. */
    access: {
        email: string;
        emailPlaceholder: string;
        password: string;
        newPassword: string;
        name: string;
        showPassword: string;
        hidePassword: string;
        or: string;
        continue: string;
        backToSignIn: string;
        emailRequired: string;
        emailInvalid: string;
        passwordRequired: string;
        nameRequired: string;
        signInTitle: string;
        signInTitleApp: string;
        signInDescription: string;
        signInSubmit: string;
        forgotPassword: string;
        noAccount: string;
        signUpLink: string;
        continueWith: string;
        codeRequest: string;
        usePassword: string;
        useCode: string;
        signUpTitle: string;
        signUpDescription: string;
        signUpSubmit: string;
        haveAccount: string;
        signInLink: string;
        terms: string;
        termsRequired: string;
        passwordRules: string;
        ruleLength: string;
        ruleNumber: string;
        ruleCase: string;
        ruleSymbol: string;
        ruleMet: string;
        ruleNotMet: string;
        checkEmailTitle: string;
        checkEmailSignUp: string;
        checkEmailHint: string;
        resend: string;
        resendIn: string;
        resent: string;
        useOtherEmail: string;
        forgotTitle: string;
        forgotDescription: string;
        forgotSubmit: string;
        forgotSent: string;
        resetTitle: string;
        resetDescription: string;
        resetDescriptionFor: string;
        resetSubmit: string;
        resetDoneTitle: string;
        resetDone: string;
        linkExpiredTitle: string;
        linkExpired: string;
        requestNewLink: string;
        verifyTitle: string;
        verifyPending: string;
        verifyPendingNoEmail: string;
        verifyChecking: string;
        verifyDoneTitle: string;
        verifyDone: string;
        verifiedContinue: string;
        notVerifiedYet: string;
        codeTitle: string;
        codeDescription: string;
        codeLabel: string;
        codeDigit: string;
        codeSubmit: string;
        codeNotReceived: string;
        deniedTitle: string;
        denied: string;
        signInOther: string;
        errorGeneric: string;
        errorCredentials: string;
        errorEmailInUse: string;
        errorWeakPassword: string;
        errorInvalidEmail: string;
        errorTooManyRequests: string;
        errorNetwork: string;
        errorInvalidCode: string;
        errorExpiredLink: string;
        errorDisabled: string;
        errorCancelled: string;
        errorNotSupported: string;
    };
    form: {
        headerAdd:            string;
        headerEdit:           string;
        buttonSave:           string;
        buttonDelete:         string;
        buttonBack:           string;
        requiredField:        string;
        requiredFieldGeneric: string;
        saveSuccess:          string;
        saveError:            string;
        deleteSuccess:        string;
        noticeRequiredFields: string;
        noChangesToSave?:     string;
        draftRestoreTitle?:   string;
        draftRestoreMessage?: string;
        draftRestoreAction?:  string;
        draftDiscardAction?:  string;
        draftRestoredTitle?:  string;
        draftRestoredMessage?: string;
        draftSaveError?:      string;
    };
    grid: {
        buttonAdd:     string;
        deleteConfirm: string;
        emptyState:    string;
        filtersButton:              string;
        filtersPanelTitle:          string;
        filtersClearAll:            string;
        filtersSelectPlaceholder:   string;
        filtersRangeFrom:           string;
        filtersRangeTo:             string;
        filtersRangeMin:            string;
        filtersRangeMax:            string;
        filtersSelectedCountTemplate: string;
        tableView:   string;
        galleryView: string;
        boardView: string;
        boardMoveTo: string;
        boardMoved: string;
        boardMoveFailed: string;
        boardEmptyColumn: string;
        columns:     string;
        fields:      string;
    };
    select: {
        placeholder: string;
        loading:     string;
    };
    modal: {
        save:   string;
        delete: string;
        cancel: string;
        close:  string;
        ok:     string;
        yes:    string;
        no:     string;
    };
    upload: {
        clickOrDrag:   string;
        dropToUpload:  string;
        uploadMore:    string;
        editFileName:  string;
        editorImage:   string;
        loaded:        string;
        removeFile:    string;
        uploadAnother: string;
        dropToParse:   string;
        insertFromUrl: string;
        urlPlaceholder: string;
        invalidUrl:    string;
    };
    notifications: {
        title:       string;
        seeAll:      string;
        markAllRead: string;
        empty:       string;
        emptyHint:   string;
    };
    code: {
        copyCode:             string;
        copy:                 string;
        copied:               string;
        codeLanguageDefault:  string;
    };
    table: {
        noDataFound:   string;
        selectAllRows: string;
        sortBy:        string;
        sortByCurrent: string;
        selectRow:     string;
        reorderRow:    string;
    };
    gallery: {
        selectItem: string;
    };
    sortableList: {
        handle: string;
        moved:  string;
    };
    crop: {
        enableCrop:         string;
        variants:           string;
        outputFile:         string;
        active:             string;
        removeVariant:      string;
        fileName:           string;
        altText:            string;
        altTextPlaceholder: string;
    };
    imageEditor: {
        title:          string;
        save:           string;
        undo:           string;
        redo:           string;
        zoomOut:        string;
        zoomIn:         string;
        crop:           string;
        flipHorizontal: string;
        flipVertical:   string;
        rotate:         string;
        freeDrawing:    string;
        arrow:          string;
        text:           string;
        rectangle:      string;
        circle:         string;
        triangle:       string;
    };
    prompt: {
        noProviders:            string;
        aiNotConfiguredEdit:    string;
        aiNotConfiguredRun:     string;
        aiNotConfiguredShort:  string;
        toggleOnTitle:          string;
        toggleOffTitle:         string;
        closeEditor:            string;
        editSettings:           string;
        /** CR-165: the button of the composer that opens the menu of the commands. */
        commandsMenu:           string;
        commandsSearch:         string;
        attachFiles:            string;
        dropFilesHere:          string;
        modelPricing:           string;
        modelPriceNotFound:     string;
        /** CR-176: the row of a provider whose models could not be read from it, and its badge. */
        modelsUnavailable:      string;
        modelsUnavailableBadge: string;
        attachmentsNotSupported: string;
        run:                    string;
        runFailed:              string;
        noMatchingCommands:     string;
        tokenUsage:             string;
        tokenInput:             string;
        tokenOutput:            string;
        tokenContext:           string;
        tokenCost:              string;
        tokenTime:              string;
        tokenUsageEmpty:        string;
        hidePreview:            string;
        showPreview:            string;
        noProvider:             string;
        noResponse:             string;
        promptLabel:            string;
        defaultOption:          string;
        role:                   string;
        language:               string;
        voice:                  string;
        style:                  string;
        temperature:            string;
        stop:                   string;
        stopping:               string;
    };
    layout: {
        maxElements:  string;
        noSpace:      string;
        dragToMove:   string;
        remove:       string;
        dragToResize: string;
        dragHere:     string;
    };
    sideNav: {
        expandGroup:     string;
        collapseGroup:   string;
        expandSidebar:   string;
        collapseSidebar: string;
    };
    autocomplete: {
        noResults:         string;
        create:            string;
        createPlaceholder: string;
        remove:            string;
    };
    /** CR-098: the buttons of `Repeat` (`removeItem` with `{index}`, the number of the row). */
    repeat: {
        add:        string;
        addItem:    string;
        removeItem: string;
    };
    iconPicker: {
        title:             string;
        choose:            string;
        change:            string;
        none:              string;
        searchPlaceholder: string;
        noResults:         string;
        count:             string;
        tooMany:           string;
    };
    addressAutocomplete: {
        placeholder:     string;
        noResults:       string;
        searching:       string;
        notConfigured:   string;
        loadError:       string;
    };
    errorBoundary: {
        title:            string;
        description:      string;
        technicalDetails: string;
        debugInformation: string;
        context:          string;
        time:             string;
        agent:            string;
        componentTree:    string;
        copyDebug:        string;
        copied:           string;
        sendReport:       string;
        sending:          string;
        reportSent:       string;
        reportFailed:     string;
        tryAgain:         string;
        goHome:           string;
    };
    /** CR-142: the danger zone of a record (`DangerZone`, `Form.dangerZone`). */
    dangerZone: {
        title:             string;
        cancel:            string;
        typeToConfirm:     string;
        copy:              string;
        copied:            string;
        deleteTitle:       string;
        deleteDescription: string;
        deleteLabel:       string;
    };
    /** CR-144: the canvas of a network (`NetworkCanvas`). `{n}` is a number. */
    networkCanvas: {
        title:     string;
        level:     string;
        search:    string;
        noResults: string;
        next:      string;
        more:      string;
        expand:    string;
        collapse:  string;
    };
    /** CR-150: the calendar (`Calendar`). `{n}` is a number. */
    calendar: {
        title:           string;
        today:           string;
        previous:        string;
        next:            string;
        previousMonth:   string;
        nextMonth:       string;
        view:            string;
        views:           { day: string; week: string; month: string; agenda: string };
        calendars:       string;
        searchCalendars: string;
        noCalendars:     string;
        maxSelected:     string;
        allDay:          string;
        more:            string;
        noEvents:        string;
        loading:         string;
    };
    themeSwitcher: {
        title:               string;
        subtitle:            string;
        colorMode:           string;
        light:               string;
        dark:                string;
        primaryColor:        string;
        borderRadius:        string;
        sharp:               string;
        rounded:             string;
        font:                string;
        statusColors:        string;
        theme:               string;
        themeDescription:    string;
        iconLibrary:         string;
        weight:              string;
        blue:                string;
        violet:              string;
        green:               string;
        rose:                string;
        orange:              string;
        slate:               string;
        success:             string;
        warning:             string;
        info:                string;
        danger:              string;
        lucideDescription:   string;
        phosphorDescription: string;
        weightThin:          string;
        weightLight:         string;
        weightRegular:       string;
        weightBold:          string;
        weightFill:          string;
    };
    /** Image fields: `ImageField` and the image dialogs of `RichText`. */
    imageField: {
        openOriginal:       string;
        crop:               string;
        cropTitle:          string;
        cropImage:          string;
        editImage:          string;
        generatingVariants: string;
        responsiveVariants: string;
        variantsGenerated:  string;
        imageUrl:           string;
        imageUrlHint:       string;
        altText:            string;
        altTextHint:        string;
        altPlaceholder:     string;
        linkUrl:            string;
        optionalHint:       string;
        newTab:             string;
        sameTab:            string;
        insertImage:        string;
        insertImages:       string;
        include:            string;
        insert:             string;
        insertCount:        string;
    };
    richText: {
        bold:           string;
        italic:         string;
        underline:      string;
        strike:         string;
        heading1:       string;
        heading2:       string;
        heading3:       string;
        bulletList:     string;
        orderedList:    string;
        blockquote:     string;
        inlineCode:     string;
        codeBlock:      string;
        link:           string;
        undo:           string;
        redo:           string;
        clearFormat:    string;
        paragraphStyle: string;
        normal:         string;
        insertTable:    string;
        insertTableSize: string;
        addRowAbove:    string;
        addRowBelow:    string;
        addColumnLeft:  string;
        addColumnRight: string;
        deleteRow:      string;
        deleteColumn:   string;
        deleteTable:    string;
        uploadImage:    string;
        uploadDocument: string;
        sourceCode:     string;
        source:         string;
        words:          string;
        chars:          string;
        editLink:       string;
        removeLink:     string;
        altPlaceholder: string;
    };
    tabDynamic: {
        addTab: string;
    };
    breadcrumbs: {
        label: string;
        /** CR-152 — the menu of the levels a narrow screen hides in the trail of `PageTitle`. */
        more: string;
    };
    /** CR-109 — ChatReasoning and ChatQuestions (code blocks of ChatMarkdown use `code`). */
    chat: {
        reasoning:          string;
        reasoningStreaming: string;
        reasoningFor:       string;
        durationSeconds:    string;
        durationMinutes:    string;
        questions:          string;
        questionTab:        string;
        review:             string;
        reviewHint:         string;
        other:              string;
        otherPlaceholder:   string;
        recommended:        string;
        chooseOne:          string;
        chooseMany:         string;
        keyboardHint:       string;
        /** CR-110 — hint while typing the free-text answer (Enter adds a line). */
        textKeyboardHint:   string;
        next:               string;
        back:               string;
        submit:             string;
        noAnswer:           string;
        answered:           string;
        /** CR-123 — ChatActivity: the work of an agent (`{count}` in activityCount, activityFailed, activityFiles). */
        activityCount: string;
        activityFailed: string;
        activityCommands: string;
        activityHide: string;
        activityLog: string;
        activitySteps: string;
        activityFiles: string;
        activityChanges: string;
        activityEmpty: string;
    };
    /** CR-134 — the page of the AI connections (`AIConnections`). */
    aiConnections: {
        intro: string;
        subscriptions: string;
        usage: string;
        connected: string;
        connect: string;
        saveChanges: string;
        disconnect: string;
        disconnectConfirm: string;
        savedSecret: string;
        keepSecret: string;
        whereToFind: string;
        rejected: string;
        readOnly: string;
        accounts: string;
        addAccount: string;
        addAccountSave: string;
        accountLabel: string;
        accountUnnamed: string;
        accountAddedOn: string;
        removeAccount: string;
        removeAccountConfirm: string;
        accountsOrderHint: string;
        ready: string;
        exhausted: string;
        available: string;
        order: string;
        orderAuto: string;
        orderReset: string;
        orderAutoHint: string;
        orderManualHint: string;
        orderProvider: string;
        orderKind: string;
        orderState: string;
        subscription: string;
        byUse: string;
        models: string;
        modelsLoading: string;
        modelsNone: string;
        regionEu: string;
        regionUs: string;
        regionGlobal: string;
        regionUnknown: string;
        outsideRegion: string;
        notAllowed: string;
        structuredNative: string;
        structuredPrompted: string;
        price: string;
    };
    /** CR-157 — the connections as boxes (`ConnectionBoard`, `ConnectionList`). */
    connections: {
        subscriptions: string;
        usage: string;
        countOne: string;
        countMany: string;
        none: string;
        title: string;
        add: string;
        empty: string;
        unnamed: string;
        addedOn: string;
        ready: string;
        exhausted: string;
        renameAria: string;
        removeAria: string;
        orderHint: string;
        renameTitle: string;
        name: string;
        save: string;
        cancel: string;
        remove: string;
        removeConfirm: string;
    };
    /** CR-112 — the charts: empty state, totals, the scale of the heatmaps, the data table. */
    charts: {
        noData:    string;
        total:     string;
        less:      string;
        more:      string;
        dataTable: string;
        sequence: string;
    };
}

type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] };
export type I18nLocale = DeepPartial<I18nDict>;

type DotNestedKeyOf<T> = T extends object
    ? {
        [K in Extract<keyof T, string>]:
            T[K] extends object
                ? `${K}` | `${K}.${DotNestedKeyOf<T[K]>}`
                : `${K}`;
    }[Extract<keyof T, string>]
    : never;

type PathValue<T, P extends string> =
    P extends `${infer K}.${infer Rest}`
        ? K extends keyof T
            ? PathValue<T[K], Rest>
            : never
        : P extends keyof T
            ? T[P]
            : never;

export type I18nTranslations = Partial<Record<string, I18nLocale>>;

export interface I18nConfig {
    locale?:       string;
    translations?: I18nTranslations;
}

export interface I18nController {
    dict:             I18nDict;
    locale:           string;
    availableLocales: string[];
    setLocale:        (locale: string) => void;
    registerTranslations: (locale: string, translations: I18nLocale) => void;
}

export function defineLocaleMessages<T extends I18nLocale>(locale: T): T {
    return locale;
}

export function createTranslations<T extends I18nTranslations>(translations: T): T {
    return translations;
}

// ---------------------------------------------------------------------------
// interpolate — pure helper, use it anywhere without the context
// ---------------------------------------------------------------------------

export function interpolate(template: string, vars: Record<string, string | number>): string {
    return template.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}

// ---------------------------------------------------------------------------
// Deep merge (two levels — enough for I18nDict)
// ---------------------------------------------------------------------------

function deepMerge(base: I18nDict, patch: DeepPartial<I18nDict>): I18nDict {
    const isObject = (value: unknown): value is Record<string, unknown> =>
        typeof value === 'object' && value !== null && !Array.isArray(value);

    const mergeObjects = (baseValue: unknown, patchValue: unknown): unknown => {
        if (!isObject(baseValue) || !isObject(patchValue)) return patchValue ?? baseValue;

        const merged: Record<string, unknown> = { ...baseValue };
        for (const key of Object.keys(patchValue)) {
            merged[key] = key in merged
                ? mergeObjects(merged[key], patchValue[key])
                : patchValue[key];
        }
        return merged;
    };

    return mergeObjects(base, patch) as I18nDict;
}

// ---------------------------------------------------------------------------
// Cookie helpers — SSR-safe, no external dependency
// ---------------------------------------------------------------------------

const LOCALE_COOKIE = 'llmnative_locale';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function readLocaleCookie(): string | null {
    if (typeof document === 'undefined') return null;
    const m = document.cookie.match(/(?:^|;\s*)llmnative_locale=([^;]+)/);
    return m ? decodeURIComponent(m[1]) : null;
}

function writeLocaleCookie(locale: string): void {
    if (typeof document === 'undefined') return;
    document.cookie = `${LOCALE_COOKIE}=${encodeURIComponent(locale)}; max-age=${COOKIE_MAX_AGE}; path=/; SameSite=Lax`;
}

// ---------------------------------------------------------------------------
// Context + Provider
// ---------------------------------------------------------------------------

const I18nContext = createContext<I18nController | null>(null);

interface I18nProviderProps {
    children: React.ReactNode;
    config?:  I18nConfig;
}

export const I18nProvider = ({ children, config }: I18nProviderProps) => {
    const [runtimeTranslations, setRuntimeTranslations] = useState<I18nTranslations>({});

    const availableLocales = useMemo<string[]>(() => {
        const keys = [
            ...Object.keys(config?.translations ?? {}),
            ...Object.keys(runtimeTranslations),
        ];
        return Array.from(new Set(['en', ...keys.filter((k) => k !== 'en')]));
    }, [config?.translations, runtimeTranslations]);

    const [locale, setLocaleState] = useState<string>(() => {
        const cookie = readLocaleCookie();
        if (cookie && availableLocales.includes(cookie)) return cookie;
        return config?.locale ?? 'en';
    });

    const dict = useMemo<I18nDict>(() => {
        const configPatch = config?.translations?.[locale];
        const runtimePatch = runtimeTranslations[locale];

        let merged = en;
        if (configPatch) merged = deepMerge(merged, configPatch);
        if (runtimePatch) merged = deepMerge(merged, runtimePatch);

        return merged;
    }, [locale, config?.translations, runtimeTranslations]);

    const setLocale = useCallback((next: string) => {
        writeLocaleCookie(next);
        setLocaleState(next);
    }, []);

    const registerTranslations = useCallback((targetLocale: string, translations: I18nLocale) => {
        setRuntimeTranslations((current) => {
            const previous = current[targetLocale];
            const nextLocaleTranslations = previous
                ? deepMerge(previous as I18nDict, translations)
                : translations;

            return {
                ...current,
                [targetLocale]: nextLocaleTranslations,
            };
        });
    }, []);

    const controller = useMemo<I18nController>(
        () => ({ dict, locale, availableLocales, setLocale, registerTranslations }),
        [dict, locale, availableLocales, setLocale, registerTranslations],
    );

    return <I18nContext.Provider value={controller}>{children}</I18nContext.Provider>;
};

// ---------------------------------------------------------------------------
// Hook — two overloads:
//   useI18n()           → full controller { dict, locale, setLocale }
//   useI18n('grid')     → dict.grid slice, typed as I18nDict['grid']
// ---------------------------------------------------------------------------

export function useI18n(): I18nController;
export function useI18n<P extends DotNestedKeyOf<I18nDict>>(namespace: P): PathValue<I18nDict, P>;
export function useI18n<P extends DotNestedKeyOf<I18nDict>>(namespace?: P): I18nController | PathValue<I18nDict, P> {
    const ctx = useContext(I18nContext);
    if (!ctx) throw new Error('useI18n must be used inside <App> or <I18nProvider>.');
    if (namespace === undefined) return ctx;

    return namespace
        .split('.')
        .reduce<unknown>((acc, key) => (acc as Record<string, unknown>)?.[key], ctx.dict) as PathValue<I18nDict, P>;
}

/**
 * Internal (not exported from the package): the dictionary of the nearest `<I18nProvider>`, or
 * the English one when there is none — for components that may render outside the provider,
 * like the root `ErrorBoundary` of `<App>`.
 */
export function useI18nDictOrEnglish(): I18nDict {
    return useContext(I18nContext)?.dict ?? en;
}

/**
 * Internal (not exported from the package): the dictionary and the locale of the nearest
 * `<I18nProvider>`, English when there is none — for the charts (CR-112), which format numbers in
 * the locale and may render outside the provider.
 */
export function useI18nOrEnglish(): { dict: I18nDict; locale: string } {
    const ctx = useContext(I18nContext);
    return ctx ? { dict: ctx.dict, locale: ctx.locale } : { dict: en, locale: 'en' };
}
