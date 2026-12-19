import React from 'react';
import { createPortal } from 'react-dom';
import {Link} from "react-router-dom";
import {useTheme} from "../../Theme";
import { useI18n } from '../../I18n';
import {Wrapper} from "../ui/GridSystem";
import { BadgeOverlay, BadgeProps, BadgeType } from "../ui/Badge";
import Menu from './Menu';
import { cn } from '../../libs/cn';
import { useMotionState, usePressMotion } from '../../motion';
import type { MotionUIProps } from '../types';
import Icon from '../ui/Icon';

/** Shorthand config for the dropdown trigger when it renders as a button + icon. */
interface DropdownTogglerProps {
    icon?: string;
    text?: string;
    title?: string;
}
export interface DropdownProps extends MotionUIProps {
    children: React.ReactNode;
    /** Dropdown trigger: string (label), React element, or `DropdownTogglerProps` object. */
    trigger?: string | React.ReactNode | DropdownTogglerProps;
    badge?: BadgeProps;
    /** Fixed header rendered inside the dropdown menu. */
    header?: React.ReactNode;
    footer?: React.ReactNode;
    /** Uncontrolled open state default. */
    defaultOpen?: boolean;
    /** Controlled open state. */
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Close after an official `DropdownItem` selection. Defaults to `true`. */
    closeOnSelect?: boolean;
    /** When `true`, the menu stays open regardless of interaction. */
    staticOpen?: boolean;
    /** Horizontal alignment relative to the trigger. */
    position?: "start" | "end";
    /** Drop direction. */
    placement?: "auto" | "top" | "bottom";
    /** CSS positioning strategy. */
    strategy?: "fixed" | "absolute";
    triggerClassName?: string;
    /** CR-169: attributes of the trigger button (an `id` a label points to, `disabled`, `aria-invalid`…). */
    triggerProps?: DropdownTriggerProps;
    badgeClassName?: string;
    menuClassName?: string;
    headerClassName?: string;
    footerClassName?: string;
}

/** CR-169: the attributes an app may set on the trigger button. */
export type DropdownTriggerProps = Pick<React.ButtonHTMLAttributes<HTMLButtonElement>, 'id' | 'disabled' | 'aria-invalid' | 'aria-label' | 'aria-labelledby' | 'aria-describedby'>;

export type AsyncDropdownLoader<TItem> = (query: string, signal: AbortSignal) => Promise<TItem[]>;

export interface AsyncDropdownProps<TItem> extends Omit<DropdownProps, 'children' | 'header' | 'onOpenChange'> {
    /** Loads results when the menu opens and whenever the query changes. */
    loadItems: AsyncDropdownLoader<TItem>;
    getItemId: (item: TItem) => string;
    renderItem: (item: TItem) => React.ReactNode;
    /** Return `false` to keep the menu open (for example after a declined confirmation). */
    onSelect: (item: TItem) => void | boolean | Promise<void | boolean>;
    selectedId?: string | null;
    searchPlaceholder?: string;
    emptyState?: React.ReactNode;
    loadingState?: React.ReactNode;
    errorState?: (error: unknown) => React.ReactNode;
    debounceMs?: number;
    closeOnSelect?: boolean;
    inputClassName?: string;
    selectedClassName?: string;
    header?: React.ReactNode;
    onOpenChange?: (open: boolean) => void;
    /**
     * CR-136: the group of an item. With it the items are grouped (order of first appearance), each group under its
     * header, sticky below the search while the list scrolls — as the model picker of `Chatbot`.
     */
    getItemGroup?: (item: TItem) => string | undefined;
    /** CR-137: the content of the header of a group (default: its name), e.g. the name with a badge on the right. */
    renderGroupHeader?: (group: string, items: TItem[]) => React.ReactNode;
    /** CR-137: a class for the row of an item (e.g. a highlighted free model). */
    getItemClassName?: (item: TItem) => string | undefined;
    /**
     * CR-169: the section of an item, a heading above the groups (e.g. "Cloud" above its providers), sticky as they
     * are. The sections in the order each first appears; a group without a section stays as it is.
     */
    getItemSection?: (item: TItem) => string | undefined;
    /** CR-169: the content of the heading of a section (default: its name). */
    renderSectionHeader?: (section: string, items: TItem[]) => React.ReactNode;
    /**
     * CR-169: more choices, in order (`selectedIds`): a chosen item shows its number, the menu stays open, `onSelect`
     * gets the item and the app adds it or takes it away.
     */
    multiple?: boolean;
    /** CR-169: with `multiple`, the items chosen, in order. */
    selectedIds?: string[];
    /** CR-169: with `multiple`, how many at most: the others cannot be chosen once reached. */
    max?: number;
    /**
     * CR-169: the search on top: `true` (default) always, `false` never, a number only with more items than it (those
     * loaded without a query). Enter in the search chooses the first item shown.
     */
    searchable?: boolean | number;
    /** CR-169: a first item that chooses none (e.g. "As its skill"), marked when nothing is chosen; hidden while searching. */
    noneItem?: { label: React.ReactNode; onSelect: () => void };
    /** CR-169: `field` is the trigger of a form field (as wide as its row, as the other fields); `pill` (default) as today. */
    appearance?: 'pill' | 'field';
    /** CR-169: the field is in error (its border, `aria-invalid`). */
    invalid?: boolean;
    /** CR-169: what the field shows before its trigger, e.g. the choices of `multiple` as chips. */
    renderSelected?: () => React.ReactNode;
    /**
     * CR-169: the chosen ids `loadItems` does not give (no longer offered), as items, shown in their own group so they
     * can be seen and taken away. Without it they are not shown.
     */
    getMissingItem?: (id: string) => TItem;
    /** CR-169: the name of the group of the items no longer offered. */
    missingGroupLabel?: string;
}

/**
 * CR-169: the items that match a query, for a `loadItems`: by their text, or all the items of a group or a section
 * whose name matches. Case and accents do not count.
 */
export function searchDropdownItems<TItem>(items: readonly TItem[], query: string, { text, group, section }: {
    text: (item: TItem) => string;
    group?: (item: TItem) => string | undefined;
    section?: (item: TItem) => string | undefined;
}): TItem[] {
    const fold = (value: string) => value.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const typed = fold(query.trim());
    if (!typed) return [...items];
    const matches = (value: string | undefined) => Boolean(value) && fold(value!).includes(typed);
    return items.filter((item) => matches(text(item)) || matches(group?.(item)) || matches(section?.(item)));
}

interface DropdownButtonProps extends Pick<MotionUIProps, 'motion'> {
    children: React.ReactNode;
    badge?: BadgeProps;
    /** `"static"` — always visible; `"dynamic"` — shows/hides with the menu. */
    display?: "static" | "dynamic";
    className?: string;
    badgeClassName?: string;
    title?: string;
    onToggle?: () => void;
    open?: boolean;
    menuId?: string;
    buttonRef?: React.RefObject<HTMLButtonElement | null>;
    /** CR-169: attributes of the button. */
    triggerProps?: DropdownTriggerProps;
}

/** A secondary action of a menu item: an icon at its end, shown on hover or focus (CR-107). */
export interface DropdownItemAction {
    icon: string;
    /** Accessible name and tooltip. */
    label: string;
    onClick: () => void;
    /** Closes the menu after the action; by default it stays open. */
    closeOnClick?: boolean;
}

interface DropdownItemProps {
    /** Secondary actions, e.g. archive a row: icons shown on hover or focus (always on touch screens). */
    actions?: DropdownItemAction[];
    /** Link URL. When set, renders as `<a>`, otherwise as `<button>`. */
    url?: string;
    onClick?: React.MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
    className?: string;
    children: React.ReactNode;
    /** Leading icon name. */
    icon?: string;
}
interface DropdownHeaderProps {
    children: React.ReactNode;
    className?: string;
}
interface DropdownDividerProps {
    className?: string;
}

interface DropdownSelectionContextValue {
    closeOnSelect: boolean;
    close: () => void;
}

const DropdownSelectionContext = React.createContext<DropdownSelectionContextValue | null>(null);

/** Where the headings of the enclosing sections end, so a nested section sticks below them (CR-159). */
interface DropdownSectionContextValue {
    depth: number;
    top: number;
}
const ROOT_SECTION: DropdownSectionContextValue = { depth: 0, top: 0 };
const DropdownSectionContext = React.createContext<DropdownSectionContextValue>(ROOT_SECTION);

export const Dropdown = ({
                             children,
                             trigger,
                             badge              = undefined,
                             header             = undefined,
                             footer             = undefined,
                              defaultOpen        = false,
                              open: controlledOpen = undefined,
                              onOpenChange       = undefined,
                              closeOnSelect      = true,
                              staticOpen         = false,
                             position           = undefined,
                             placement          = "bottom",
                             strategy           = "fixed",
                             wrapperClassName          = undefined,
                             className          = undefined,
                             before                = undefined,
                             after               = undefined,
                             triggerClassName   = undefined,
                             triggerProps       = undefined,
                             menuClassName          = undefined,
                             badgeClassName         = undefined,
                             headerClassName        = undefined,
                             footerClassName        = undefined,
                             motion: motionConfig = undefined,

}: DropdownProps) => {
    const theme = useTheme("dropdown");
    const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
    const rootRef = React.useRef<HTMLDivElement>(null);
    const triggerRef = React.useRef<HTMLButtonElement>(null);
    const menuRef = React.useRef<HTMLDivElement>(null);
    const menuId = React.useId();
    const open = staticOpen ? true : controlledOpen ?? uncontrolledOpen;
    const [resolvedPlacement, setResolvedPlacement] = React.useState<'top' | 'bottom'>('bottom');
    const [maxMenuHeight, setMaxMenuHeight] = React.useState<number | undefined>(undefined);
    const [menuCoords, setMenuCoords] = React.useState<{ top?: number; bottom?: number; left?: number; right?: number } | null>(null);
    const renderToggle = !staticOpen && trigger !== undefined;
    const menuMotionStyle = useMotionState(open, motionConfig ?? theme.Dropdown.motion?.open ?? 'fadeDown', theme.Dropdown.motion?.open ?? 'fadeDown');

    const updateOpen = React.useCallback((nextOpen: boolean) => {
        if (staticOpen) return;
        if (controlledOpen === undefined) setUncontrolledOpen(nextOpen);
        onOpenChange?.(nextOpen);
    }, [staticOpen, controlledOpen, onOpenChange]);

    React.useEffect(() => {
        if (!open || staticOpen) return;

        const handlePointerDown = (event: PointerEvent) => {
            const target = event.target as Node;
            // menuRef is checked separately because the "fixed" strategy portals the menu
            // to document.body (see render below) — it's no longer a DOM descendant of rootRef.
            if (!rootRef.current?.contains(target) && !menuRef.current?.contains(target)) {
                updateOpen(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') updateOpen(false);
        };

        window.document.addEventListener('pointerdown', handlePointerDown);
        window.document.addEventListener('keydown', handleKeyDown);

        return () => {
            window.document.removeEventListener('pointerdown', handlePointerDown);
            window.document.removeEventListener('keydown', handleKeyDown);
        };
    }, [staticOpen, open, updateOpen]);
    React.useEffect(() => {
        if (!open || staticOpen || !triggerRef.current) return;
        // CR-171: once above, the menu stays above while open (no jump when a search shortens the list).
        let above = false;
        const place = () => {
            if (!triggerRef.current) return;
            const triggerRect = triggerRef.current.getBoundingClientRect();
            const spaceBelow = window.innerHeight - triggerRect.bottom - 8;
            const spaceAbove = triggerRect.top - 8;

            let resolved: 'top' | 'bottom';
            if (placement === 'auto') {
                // CR-171: the height the content asks for, not the menu's own (capped by its max height, and
                // without the items an AsyncDropdown loads after it opens): its parts' scroll heights.
                const parts = menuRef.current ? Array.from(menuRef.current.children) as HTMLElement[] : [];
                const menuHeight = parts.length ? parts.reduce((sum, part) => sum + part.scrollHeight, 0) : 240;
                // Above only when it does not fit below and there is more room above: otherwise it stays
                // below and scrolls within the room there (a trigger at the top of the page, e.g. a topbar).
                above = above || (spaceBelow < menuHeight + 8 && spaceAbove > spaceBelow);
                resolved = above ? 'top' : 'bottom';
                setResolvedPlacement(resolved);
            } else {
                resolved = placement === 'top' ? 'top' : 'bottom';
            }

            const available = resolved === 'top' ? spaceAbove : spaceBelow;
            setMaxMenuHeight(Math.max(160, available));

            if (strategy === 'absolute') return;

            // Fixed coords so menu escapes any stacking context (e.g. sticky topbar)
            const isEnd = position === 'end';
            const isStart = position === 'start';
            setMenuCoords(
                resolved === 'top'
                    ? {
                        bottom: window.innerHeight - triggerRect.top + 4,
                        ...(isEnd ? { right: window.innerWidth - triggerRect.right } : isStart ? { left: triggerRect.left } : { left: triggerRect.left }),
                      }
                    : {
                        top: triggerRect.bottom + 4,
                        ...(isEnd ? { right: window.innerWidth - triggerRect.right } : isStart ? { left: triggerRect.left } : { left: triggerRect.left }),
                      }
            );
        };
        place();
        // CR-171: the content arrives after the menu opens (the items an AsyncDropdown loads): placed again then.
        if (placement !== 'auto' || !menuRef.current || typeof MutationObserver === 'undefined') return;
        const observer = new MutationObserver(() => { if (!above) place(); });
        observer.observe(menuRef.current, { childList: true, subtree: true });
        return () => observer.disconnect();
    }, [open, placement, position, staticOpen, strategy]);

    function isDropdownToggler(button: unknown): button is DropdownTogglerProps {
        return (
            typeof button === "object" &&
            button !== null &&
            !React.isValidElement(button) &&
            ("icon" in button || "text" in button)
        );
    }

    const Button = renderToggle ? <DropdownButton className={triggerClassName} {...(triggerProps ? { triggerProps } : {})} badge={badge} badgeClassName={badgeClassName} motion={motionConfig} title={isDropdownToggler(trigger) ? trigger.title : undefined} onToggle={() => updateOpen(!open)} open={open} menuId={menuId} buttonRef={triggerRef}>
        {isDropdownToggler(trigger)
            ? <>
                {/* The icon keeps its size in a narrow trigger: the text is what gets cut. */}
                {trigger.icon && <Icon name={trigger.icon} className={trigger.text ? "mr-2 shrink-0" : "shrink-0"} />}
                {trigger.text !== undefined && trigger.text !== null && trigger.text !== '' ? <span className="min-w-0 truncate">{trigger.text}</span> : trigger.text}
            </>
            : trigger
        }
    </DropdownButton> : null;


    const resolvedWrapClass = wrapperClassName ?? theme.Dropdown.wrapperClassName ?? ((before || after) ? 'flex items-center gap-2' : undefined);

    const absolutePlacementClass = resolvedPlacement === 'top' ? 'bottom-full mb-1' : 'top-full mt-1';
    const absolutePositionClass = position === 'end' ? 'right-0' : 'left-0';

    const menuElement = (
        <DropdownSelectionContext.Provider value={{ closeOnSelect, close: () => updateOpen(false) }}>
        <div
             ref={menuRef}
             id={menuId}
             role="menu"
             aria-hidden={!open}
             className={cn(
                 "flex min-w-56 flex-col overflow-hidden rounded-xl border border-border/60 bg-popover/95 text-popover-foreground shadow-xl shadow-black/5 outline-none backdrop-blur supports-[backdrop-filter]:bg-popover/90 dark:shadow-black/20",
                 staticOpen ? "relative" : strategy === 'absolute' ? `absolute z-[200] ${absolutePlacementClass} ${absolutePositionClass}` : "fixed z-[200]",
                 menuClassName || theme.Dropdown.menuClassName
             )}
             style={staticOpen
                 ? undefined
                 : {
                     ...menuMotionStyle,
                     opacity: open ? 1 : 0,
                     visibility: open ? 'visible' : 'hidden',
                     pointerEvents: open ? undefined : 'none',
                     maxHeight: maxMenuHeight,
                     minWidth: triggerRef.current ? triggerRef.current.offsetWidth : undefined,
                     ...(strategy === 'fixed' ? menuCoords ?? {} : {}),
                 }}
             onClick={(e) => {
                 e.stopPropagation();
             }}
        >
            {/* CR-159: the header and the footer stay in place, only the body scrolls. */}
            {header && <div className={cn("shrink-0 px-3 pt-2 text-sm font-semibold", headerClassName || theme.Dropdown.headerClassName)}>
                {header}
                <DropdownDivider className="-mx-3 mb-0 mt-1.5" />
            </div>}
            <div data-dropdown-body="" className="min-h-0 flex-1 overflow-y-auto p-1">
                <DropdownSectionContext.Provider value={ROOT_SECTION}>
                    {children}
                </DropdownSectionContext.Provider>
            </div>
            {footer && <div className={cn("shrink-0", footerClassName || theme.Dropdown.footerClassName)}>
                <DropdownDivider className="mx-0 mt-0" />
                {footer}
            </div>}
        </div>
        </DropdownSelectionContext.Provider>
    );

    // "fixed" strategy computes viewport-relative coordinates specifically so the menu can
    // escape ancestor stacking contexts (sticky topbars, etc.) — but a transformed ancestor
    // (e.g. Modal's enter/exit animation) still traps a same-DOM-tree `position: fixed` node
    // by creating a new containing block, clipping it via the ancestor's own overflow-hidden.
    // Portaling to document.body sidesteps that entirely; "absolute"/static stay in-place
    // since they're deliberately positioned relative to the trigger's own layout flow.
    const canPortal = !staticOpen && strategy === 'fixed' && typeof document !== 'undefined';

    return (
        <Wrapper className={resolvedWrapClass}>
            {before}
            <div ref={rootRef} className={cn(staticOpen ? "inline-block text-left" : "relative inline-block text-left", className || theme.Dropdown.className)}>
                {Button}
                {canPortal ? createPortal(menuElement, document.body) : menuElement}
            </div>
            {after}
        </Wrapper>
    );
};


/**
 * Async/searchable extension of Dropdown. It owns only the interaction model; applications
 * supply their own data reader and selection action (site, tenant, entity, or any resource).
 */
export function AsyncDropdown<TItem>({
    loadItems,
    getItemId,
    renderItem,
    onSelect,
    selectedId = undefined,
    searchPlaceholder = undefined,
    emptyState = undefined,
    loadingState = undefined,
    errorState = undefined,
    debounceMs = 200,
    closeOnSelect = true,
    inputClassName = undefined,
    selectedClassName = undefined,
    header = undefined,
    open: controlledOpen = undefined,
    defaultOpen = false,
    onOpenChange = undefined,
    footer = undefined,
    headerClassName = undefined,
    staticOpen = false,
    getItemGroup = undefined,
    renderGroupHeader = undefined,
    getItemClassName = undefined,
    getItemSection = undefined,
    renderSectionHeader = undefined,
    multiple = false,
    selectedIds = undefined,
    max = undefined,
    searchable = true,
    noneItem = undefined,
    appearance = 'pill',
    invalid = false,
    renderSelected = undefined,
    getMissingItem = undefined,
    missingGroupLabel = undefined,
    ...dropdownProps
}: AsyncDropdownProps<TItem>) {
    const common = useI18n('common');
    // The search is in the header of the menu, which stays in place (CR-159); the groups stick at the top of the body.
    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
    const [query, setQuery] = React.useState('');
    const [items, setItems] = React.useState<TItem[]>([]);
    // CR-169: how many items there are without a query (a `searchable` number compares to it), once read.
    const [total, setTotal] = React.useState<number | null>(null);
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState<unknown>(null);
    const requestRef = React.useRef(0);
    const open = staticOpen || (controlledOpen ?? uncontrolledOpen);
    const withSearch = typeof searchable === 'number' ? (total ?? 0) > searchable || query !== '' : searchable;
    const chosen = React.useMemo(() => (multiple ? selectedIds ?? [] : selectedId ? [selectedId] : []), [multiple, selectedIds, selectedId]);

    const setOpen = React.useCallback((nextOpen: boolean) => {
        if (controlledOpen === undefined) setUncontrolledOpen(nextOpen);
        if (!nextOpen) setQuery('');
        onOpenChange?.(nextOpen);
    }, [controlledOpen, onOpenChange]);

    React.useEffect(() => {
        if (!open) return;
        const controller = new AbortController();
        const requestId = ++requestRef.current;
        const timeout = window.setTimeout(() => {
            setLoading(true);
            setError(null);
            void loadItems(query, controller.signal)
                .then((nextItems) => {
                    if (!controller.signal.aborted && requestId === requestRef.current) {
                        setItems(nextItems);
                        if (!query) setTotal(nextItems.length);
                    }
                })
                .catch((nextError: unknown) => {
                    if (!controller.signal.aborted && requestId === requestRef.current) {
                        setError(nextError);
                        setItems([]);
                    }
                })
                .finally(() => {
                    if (!controller.signal.aborted && requestId === requestRef.current) setLoading(false);
                });
        }, query ? debounceMs : 0);

        return () => { window.clearTimeout(timeout); controller.abort(); };
    }, [open, query, debounceMs, loadItems]);

    // Opened: the search takes the cursor (the menu stays mounted while closed, so `autoFocus` alone is not enough).
    React.useEffect(() => {
        if (!open || staticOpen || !withSearch) return;
        // Again a moment later: the menu becomes visible once it is placed, and a hidden input takes no focus.
        const timers = [0, 60, 150].map((delay) => window.setTimeout(() => {
            if (document.activeElement !== inputRef.current) inputRef.current?.focus();
        }, delay));
        return () => timers.forEach((timer) => window.clearTimeout(timer));
    }, [open, staticOpen, withSearch]);

    // CR-169: the chosen items no longer offered, in their own group first (only without a query, once the items are read).
    const missing = React.useMemo(() => (getMissingItem && !query && total !== null && !loading
        ? chosen.filter((id) => !items.some((item) => getItemId(item) === id)).map(getMissingItem)
        : []), [getMissingItem, query, total, loading, chosen, items, getItemId]);

    /** The items in their sections and groups, in the order each first appears; ungrouped items first. */
    const sections = React.useMemo(() => {
        type Group = { group?: string; items: TItem[]; missing?: boolean };
        const ordered: Array<{ section?: string; groups: Group[] }> = [];
        const place = (item: TItem, section: string | undefined, group: string | undefined, isMissing = false) => {
            let entry = ordered.find((candidate) => candidate.section === section);
            if (!entry) {
                entry = { section, groups: [] };
                if (section === undefined) ordered.unshift(entry); else ordered.push(entry);
            }
            let inGroup = entry.groups.find((candidate) => candidate.group === group && Boolean(candidate.missing) === isMissing);
            if (!inGroup) {
                inGroup = { group, items: [], ...(isMissing ? { missing: true } : {}) };
                if (group === undefined && !isMissing) entry.groups.unshift(inGroup); else entry.groups.push(inGroup);
            }
            inGroup.items.push(item);
        };
        for (const item of missing) place(item, undefined, missingGroupLabel, true);
        for (const item of items) place(item, getItemSection?.(item) || undefined, getItemGroup?.(item) || undefined);
        // The group of the missing ones before every other.
        const root = ordered.find((entry) => entry.section === undefined);
        if (root) root.groups.sort((left, right) => Number(Boolean(right.missing)) - Number(Boolean(left.missing)));
        return ordered;
    }, [items, missing, getItemGroup, getItemSection, missingGroupLabel]);
    /** The items as they are shown, top to bottom (Enter chooses the first). */
    const shown = React.useMemo(() => sections.flatMap((entry) => entry.groups.flatMap((group) => group.items)), [sections]);

    const handleSelect = React.useCallback(async (item: TItem) => {
        const selectionAccepted = await onSelect(item);
        // With more choices the menu stays open to choose the next.
        if (closeOnSelect && !multiple && selectionAccepted !== false) setOpen(false);
    }, [closeOnSelect, multiple, onSelect, setOpen]);
    const full = multiple && max !== undefined && chosen.length >= max;

    const field = appearance === 'field';
    const fieldTrigger = cn(
        'flex h-9 w-full min-w-0 items-center justify-between gap-2 rounded-md border bg-background px-3 py-1 text-left text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-50',
        invalid ? 'border-destructive focus-visible:ring-destructive/20' : 'border-input focus-visible:ring-ring',
    );
    // With what is chosen shown in the field, the box is the field and the trigger is plain inside it.
    const boxed = field && renderSelected !== undefined;
    const plainTrigger = 'flex h-7 w-full min-w-0 items-center justify-between gap-2 rounded px-1 text-left text-sm focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50';

    const menu = (
        <Dropdown
            {...dropdownProps}
            {...(field ? {
                className: cn(boxed ? 'relative min-w-[8rem] flex-1 text-left' : 'relative block w-full text-left', dropdownProps.className),
                triggerClassName: cn(boxed ? plainTrigger : fieldTrigger, dropdownProps.triggerClassName),
            } : {})}
            {...(invalid ? { triggerProps: { 'aria-invalid': true, ...dropdownProps.triggerProps } } : {})}
            // AsyncDropdown owns its asynchronous acceptance contract below; do not let the
            // generic item handler close it before `onSelect` can return false.
            closeOnSelect={false}
            staticOpen={staticOpen}
            open={open}
            onOpenChange={setOpen}
            {...(withSearch || header ? {
                header: (
                    <>
                        {withSearch && (
                            <div className="relative">
                                <Icon name="search" size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground/60" />
                                <input
                                    ref={inputRef}
                                    autoFocus
                                    value={query}
                                    onChange={(event) => setQuery(event.target.value)}
                                    onKeyDown={(event) => {
                                        // CR-169: Enter chooses the first item shown.
                                        if (event.key !== 'Enter' || loading) return;
                                        const first = shown.find((item) => !(full && !chosen.includes(getItemId(item))));
                                        if (!first) return;
                                        event.preventDefault();
                                        void handleSelect(first);
                                        if (multiple) setQuery('');
                                    }}
                                    placeholder={searchPlaceholder ?? common.search}
                                    aria-label={searchPlaceholder ?? common.search}
                                    className={cn('w-full rounded-md border border-border/60 bg-background py-1.5 pl-8 pr-2 text-sm font-normal text-foreground outline-none placeholder:text-muted-foreground focus:border-primary/50', inputClassName)}
                                />
                            </div>
                        )}
                        {header}
                    </>
                ),
                headerClassName: cn('px-3 pt-2', headerClassName),
            } : {})}
            footer={footer}
        >
            {noneItem && !query && (
                <DropdownItem
                    onClick={() => { noneItem.onSelect(); if (closeOnSelect && !multiple) setOpen(false); }}
                    className={cn(chosen.length === 0 && 'bg-accent text-accent-foreground', chosen.length === 0 && selectedClassName)}
                >
                    {noneItem.label}
                </DropdownItem>
            )}
            {loading ? (
                <div className="px-2 py-3 text-center text-sm text-muted-foreground">{loadingState ?? common.loading}</div>
            ) : error ? (
                <div className="px-2 py-3 text-center text-sm text-destructive">{errorState?.(error) ?? (error instanceof Error ? error.message : common.noDataFound)}</div>
            ) : shown.length === 0 ? (
                <div className="px-2 py-3 text-center text-sm text-muted-foreground">{emptyState ?? common.noDataFound}</div>
            ) : (() => {
                const row = (item: TItem) => {
                    const itemId = getItemId(item);
                    const at = chosen.indexOf(itemId);
                    const blocked = full && at < 0;
                    return (
                        <DropdownItem
                            key={itemId}
                            onClick={() => { if (!blocked) void handleSelect(item); }}
                            className={cn(getItemClassName?.(item), at >= 0 && 'bg-accent text-accent-foreground', at >= 0 && selectedClassName, blocked && 'cursor-not-allowed opacity-50')}
                        >
                            {multiple ? (
                                <span className="flex min-w-0 flex-1 items-center gap-2" aria-disabled={blocked || undefined}>
                                    {at >= 0
                                        ? <span data-order={at + 1} className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] leading-none text-primary-foreground">{at + 1}</span>
                                        : <span className="inline-block w-4 shrink-0" />}
                                    {renderItem(item)}
                                </span>
                            ) : renderItem(item)}
                        </DropdownItem>
                    );
                };
                const groupNodes = (groups: Array<{ group?: string; items: TItem[]; missing?: boolean }>) => groups.map(({ group, items: groupItems, missing: isMissing }) => group === undefined
                    ? <React.Fragment key={isMissing ? '__missing' : ''}>{groupItems.map(row)}</React.Fragment>
                    : (
                        <DropdownSection key={`${isMissing ? '__missing:' : ''}${group}`} label={!isMissing && renderGroupHeader ? renderGroupHeader(group, groupItems) : group} ariaLabel={group}>
                            {groupItems.map(row)}
                        </DropdownSection>
                    ));
                return sections.map(({ section, groups }) => section === undefined
                    ? <React.Fragment key="">{groupNodes(groups)}</React.Fragment>
                    : (
                        <DropdownSection key={`section:${section}`} label={renderSectionHeader ? renderSectionHeader(section, groups.flatMap((group) => group.items)) : section} ariaLabel={section}>
                            {groupNodes(groups)}
                        </DropdownSection>
                    ));
            })()}
        </Dropdown>
    );
    if (!boxed) return menu;
    return (
        <div className={cn('flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-md border bg-background px-2 py-1 text-sm shadow-sm transition-colors focus-within:ring-1', invalid ? 'border-destructive focus-within:ring-destructive/20' : 'border-input focus-within:ring-ring')}>
            {renderSelected!()}
            {menu}
        </div>
    );
}

export const DropdownButton = ({
                                   children,
                                   badge        = undefined,
                                   display      = "dynamic",
                                   className    = undefined,
                                   badgeClassName   = undefined,
                                   motion: motionConfig = undefined,
                                   title        = undefined,
                                   onToggle     = undefined,
                                   open         = false,
                                   menuId       = undefined,
                                   buttonRef    = undefined,
                                   triggerProps = undefined,
}: DropdownButtonProps) => {
    const theme = useTheme("dropdown");
    const motion = usePressMotion(false, {cursor: "pointer"}, motionConfig ?? theme.Dropdown.motion?.press ?? 'press');

    const button = (
        <button
            ref={buttonRef}
            type="button"
            title={title}
            className={cn("inline-flex items-center justify-center gap-2", className || theme.Dropdown.triggerClassName)}
            style={motion.style}
            aria-haspopup="menu"
            aria-expanded={open}
            aria-controls={menuId}
            {...triggerProps}
            onClick={onToggle}
            {...motion.pressHandlers}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onToggle?.();
                }
            }}
            data-display={display}
        >
            {children}
        </button>
    );

    return (
        <BadgeOverlay badge={badge} className={badgeClassName || theme.Dropdown.badgeClassName}>
            {button}
        </BadgeOverlay>
    );
};

export const DropdownItem = ({
                                 children,
                                 url        = undefined,
                                 onClick    = undefined,
                                 icon       = undefined,
                                 className  = undefined,
                                 actions    = undefined
}: DropdownItemProps) => {
    const theme = useTheme("dropdown");
    const dropdown = React.useContext(DropdownSelectionContext);
    const handleClick: React.MouseEventHandler<HTMLAnchorElement | HTMLButtonElement> = (event) => {
        onClick?.(event);
        if (!event.defaultPrevented && dropdown?.closeOnSelect) dropdown.close();
    };
    const item = icon 
        ? <span className="inline-flex min-w-0 items-center gap-2">
            <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-muted-foreground">
                <Icon name={icon} size={16} />
            </span>
            <span className="min-w-0">
                {children}
            </span>
        </span>
        : children;

    const main = url ? (
        <Link 
            to={url}
            onClick={handleClick}
            role="menuitem"
            className={cn("flex w-full cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground", className || theme.Dropdown.menuItemClass)}
        >
            {item}
        </Link>
    ) : onClick ? (
        <button 
            onClick={handleClick}
            role="menuitem"
            className={cn("flex w-full cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-left text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground", className || theme.Dropdown.menuItemClass)}
        >
            {item}
        </button>
    ) : (
        <span role="menuitem" className={cn("flex w-full select-none items-center rounded-sm px-2 py-1.5 text-sm", className || theme.Dropdown.menuItemClass)}>
            {item}
        </span>
    );
    if (!actions?.length) return main;

    // The row and its actions side by side (a button inside a button is not valid HTML): the
    // actions show on hover or when focused, always where there is no hover (touch screens).
    return (
        <div className="group/dropdown-item flex w-full min-w-0 items-center gap-0.5">
            <div className="min-w-0 flex-1">{main}</div>
            {actions.map((action) => (
                <button
                    key={action.label}
                    type="button"
                    title={action.label}
                    aria-label={action.label}
                    onClick={(event) => {
                        event.stopPropagation();
                        action.onClick();
                        if (action.closeOnClick) dropdown?.close();
                    }}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm text-muted-foreground opacity-0 transition-opacity hover:bg-accent hover:text-foreground focus:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring group-hover/dropdown-item:opacity-100 group-focus-within/dropdown-item:opacity-100 [@media(hover:none)]:opacity-100"
                >
                    <Icon name={action.icon} size={14} />
                </button>
            ))}
        </div>
    );
};

export const DropdownHeader = ({children, className}: DropdownHeaderProps) => {
    const theme = useTheme("dropdown");
    return (
        <div className={cn("px-2 py-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground", className || theme.Dropdown.menuHeaderClass)}>
            {children}
        </div>
    );
}

/** Props of a `DropdownSection` (CR-159). */
export interface DropdownSectionProps {
    /** Heading of the section, sticky while its items scroll. */
    label: React.ReactNode;
    /** Content at the right of the heading (a badge, a count). */
    aside?: React.ReactNode;
    /** Accessible name of the section when `label` is not a string. */
    ariaLabel?: string;
    children: React.ReactNode;
    className?: string;
    headerClassName?: string;
}

/**
 * A section of a menu with a sticky heading (CR-159). Sections nest: the heading of a nested section sticks right below
 * the heading of its parent, so two levels stay visible together (e.g. a source and, below it, a provider).
 */
export const DropdownSection = ({ label, aside, ariaLabel, children, className, headerClassName }: DropdownSectionProps) => {
    const theme = useTheme("dropdown");
    const parent = React.useContext(DropdownSectionContext);
    const headerRef = React.useRef<HTMLDivElement>(null);
    const [height, setHeight] = React.useState(0);
    const depth = parent.depth + 1;

    React.useLayoutEffect(() => {
        const element = headerRef.current;
        if (!element) return;
        const measure = () => setHeight(element.offsetHeight);
        measure();
        if (typeof ResizeObserver === 'undefined') return;
        const observer = new ResizeObserver(measure);
        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    const nested = React.useMemo(() => ({ depth, top: parent.top + height }), [depth, parent.top, height]);
    const name = ariaLabel ?? (typeof label === 'string' ? label : undefined);

    return (
        <div role="group" aria-label={name} className={className}>
            <div
                ref={headerRef}
                role="presentation"
                data-depth={depth}
                className={cn(
                    "sticky -mx-1 flex items-center justify-between gap-2 bg-popover px-3",
                    depth === 1
                        ? "border-b border-border/60 py-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground"
                        : "py-1 pl-5 text-[11px] font-medium text-muted-foreground/80",
                    theme.Dropdown.sectionHeaderClass,
                    headerClassName,
                )}
                // The body has a 4px padding: a heading sticks at its edge, a nested one right below its parent.
                style={{ top: parent.top - 4, zIndex: 20 - depth }}
            >
                {aside === undefined ? label : <><span className="min-w-0 truncate">{label}</span><span className="shrink-0">{aside}</span></>}
            </div>
            <DropdownSectionContext.Provider value={nested}>
                {children}
            </DropdownSectionContext.Provider>
        </div>
    );
};

export const DropdownDivider = ({className}: DropdownDividerProps) => {
    const theme = useTheme("dropdown");
    return <div className={cn("-mx-1 my-1 h-px bg-border/60", className || theme.Dropdown.menuDividerClass)} />;
}

interface DropdownMenuProps {
    menuKey: string;
    as?: 'ul' | 'ol';
    badges?: Record<string, { type?: BadgeType; children: string }>;
    before?: React.ReactNode;
    after?: React.ReactNode;
}

export const DropdownMenu = ({
    menuKey,
    as            = 'ul',
    badges        = {},
    before           = undefined,
    after          = undefined
}: DropdownMenuProps) => {
    const theme = useTheme("dropdown");

    return <Menu
        menuKey={menuKey}
        as={as}
        badges={badges}
        before={before}
        after={after}
        wrapperClassName={theme.Dropdown.Menu.wrapperClassName}
        className={theme.Dropdown.Menu.className}
        headerClassName={theme.Dropdown.Menu.headerClassName}
        itemClassName={theme.Dropdown.Menu.itemClassName}
        linkClassName={theme.Dropdown.Menu.linkClassName}
        iconClassName={theme.Dropdown.Menu.iconClassName}
        textClassName={theme.Dropdown.Menu.textClassName}
        badgeClassName={theme.Dropdown.Menu.badgeClassName}
        arrowClassName={theme.Dropdown.Menu.arrowClassName}
        submenuClassName={theme.Dropdown.Menu.submenuClassName}
    />
}
