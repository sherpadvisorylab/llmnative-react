/**
 * SideNav — collapsible sidebar block.
 *
 * Accepts either `menuKey` (reads from App menuConfig via useMenu) or explicit `items`.
 * Features: collapse to icon-only, hover-expand overlay, groups, active state, animated sub-menu, badges.
 *
 * Active state is computed manually via useLocation (not NavLink.isActive) to avoid
 * React Router quirks with the "/" root path and the `end` flag.
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useMenu, type UseMenuItem } from '../../App';
import { useTheme } from '../../Theme';
import { useI18n } from '../../I18n';
import { cn } from '../../libs/cn';
import Icon from '../ui/Icon';

// ── Constants ──────────────────────────────────────────────────────────────

const W_EXPANDED = 208;
const W_COLLAPSED = 52;

// ── Types ──────────────────────────────────────────────────────────────────

export interface SideNavItemDef {
    path: string;
    title?: string;
    icon?: string;
    group?: string;
    /** Match exact path only (needed for "/" to avoid matching everything). Default: false. */
    end?: boolean;
    /** Badge label shown next to the item title. Collapsed: dot indicator. */
    badge?: string | number;
    children?: SideNavItemDef[];
}

/** What a slot of the sidebar knows (CR-151): whether it is drawn wide, collapsed, and how to switch. */
export interface SideNavSlotContext {
    /** Drawn wide: not collapsed, or collapsed and hovered. */
    readonly expanded: boolean;
    readonly collapsed: boolean;
    readonly toggle: () => void;
}

/** A slot of the sidebar: content (hidden while collapsed) or a function of its state (always drawn). */
export type SideNavSlot = React.ReactNode | ((context: SideNavSlotContext) => React.ReactNode);

export interface SideNavProps {
    /** Menu key registered in App menuConfig — calls useMenu() internally */
    menuKey?: string;
    /** Explicit items — alternative to menuKey */
    items?: SideNavItemDef[];
    /**
     * Items pinned at the bottom of the sidebar, above the footer and outside the scrolling
     * list (e.g. Settings). Same shape as `items`: groups, children, badges and active state
     * work the same way. In `embedded` mode they follow the main items, separated by a border.
     */
    bottomItems?: SideNavItemDef[];
    /** Initial collapsed state for UNCONTROLLED usage (ignored once `collapsed` is passed —
     * see below). Default false. */
    defaultCollapsed?: boolean;
    /**
     * Controlled collapsed state — pass this (together with `onCollapsedChange`) when the
     * consumer needs to decide collapse state itself, e.g. auto-collapsing to icon-only once
     * its own layout detects the content area has gotten too narrow (a sibling panel opened,
     * a responsive breakpoint, ...). SideNav has no notion of viewport/layout on its own by
     * design (a reusable block can't assume what surrounds it) — the consumer computes the
     * decision and controls this component the standard React way. Omit both props (the
     * default) for the previous uncontrolled behavior, driven entirely by the footer toggle
     * button and `defaultCollapsed`. */
    collapsed?: boolean;
    /** Required together with `collapsed` — called with the next value on every user action
     * that would otherwise flip internal state (the footer toggle button). The consumer owns
     * the state and decides whether/how to apply it (e.g. only honoring the toggle when its
     * own auto-collapse condition isn't currently forcing collapsed). */
    onCollapsedChange?: (collapsed: boolean) => void;
    /** Show icon slot. Default true. */
    showIcons?: boolean;
    /** Show collapse/expand toggle button in the footer. Default true. */
    showCollapseButton?: boolean;
    /** Optional content rendered in the footer alongside the collapse button; as a function (CR-151) it gets the
     * state of the sidebar and is always drawn (e.g. the account, its avatar alone while collapsed). */
    footer?: SideNavSlot;
    /**
     * Optional content rendered in a pinned header at the top of the sidebar.
     * Hidden when empty (default). As a function (CR-151) it gets the state of the sidebar and is always drawn.
     */
    header?: SideNavSlot;
    /** Where the collapse button is (CR-151): in the footer (default) or in the header, at its end. */
    collapseButtonPlacement?: 'footer' | 'header';
    /**
     * Embedded mode — renders only the nav items without the sidebar shell
     * (no sticky wrapper, no collapse button). Use inside drawers or panels.
     */
    embedded?: boolean;
}

interface GroupDef {
    key: string;
    items: SideNavItemDef[];
}

// ── Helpers ────────────────────────────────────────────────────────────────

function mapMenuItems(items: UseMenuItem[]): SideNavItemDef[] {
    return items.map(item => ({
        path: item.path,
        title: item.title,
        icon: item.icon,
        group: item.group as string | undefined,
        end: (item as any).end as boolean | undefined,
        badge: (item as any).badge as string | number | undefined,
        children: item.children ? mapMenuItems(item.children as UseMenuItem[]) : undefined,
    }));
}

/** Returns true when `pathname` matches this item's path. */
function isPathActive(pathname: string, path: string, end?: boolean): boolean {
    if (end) return pathname === path;
    // prefix match, but "/" without end would match everything — guard it
    return pathname === path || (path !== '/' && pathname.startsWith(path + '/'));
}

function buildGroups(items: SideNavItemDef[]): GroupDef[] {
    const map = new Map<string, SideNavItemDef[]>();
    for (const item of items) {
        const g = item.group ?? 'General';
        if (!map.has(g)) map.set(g, []);
        map.get(g)!.push(item);
    }
    return [...map.entries()].map(([key, its]) => ({ key, items: its }));
}

// ── Badge pill ─────────────────────────────────────────────────────────────

function BadgePill({ value }: { value: string | number }) {
    const theme = useTheme('sideNav');
    return (
        <span className={cn(
            'ml-auto shrink-0 text-[10px] font-semibold leading-none px-1.5 py-[3px] rounded-full bg-primary/15 text-primary',
            theme.SideNav.itemBadgeClassName,
        )}>
            {value}
        </span>
    );
}

// ── Sub-items list ─────────────────────────────────────────────────────────

function SubItems({ children, open }: { children: SideNavItemDef[]; open: boolean }) {
    const { pathname } = useLocation();
    const theme = useTheme('sideNav');
    return (
        <div
            style={{
                maxHeight: open ? `${children.length * 34 + 8}px` : '0px',
                overflow: 'hidden',
                transition: 'max-height 200ms ease',
            }}
        >
            <div className="py-0.5 space-y-0.5">
                {children.map(child => {
                    const active = isPathActive(pathname, child.path, child.end);
                    return (
                        <Link
                            key={child.path}
                            to={child.path}
                            aria-current={active ? 'page' : undefined}
                            className={cn(
                                'flex items-center rounded-md pl-9 pr-3 py-[6px] text-sm transition-colors',
                                theme.SideNav.subItemClassName,
                                active ? theme.SideNav.subItemActiveClassName : theme.SideNav.subItemInactiveClassName,
                            )}
                        >
                            <span className="flex-1 truncate">{child.title}</span>
                            {child.badge !== undefined && <BadgePill value={child.badge} />}
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}

// ── Single nav item ────────────────────────────────────────────────────────

interface NavItemProps {
    item: SideNavItemDef;
    expanded: boolean;
    open: boolean;
    showIcons: boolean;
    onToggle: (path: string) => void;
}

function NavItem({ item, expanded, open, showIcons, onToggle }: NavItemProps) {
    const { pathname } = useLocation();
    const theme = useTheme('sideNav');
    const dict = useI18n('sideNav');
    const hasChildren = (item.children?.length ?? 0) > 0;

    const isActive    = isPathActive(pathname, item.path, item.end);
    const childActive = hasChildren && item.children!.some(c => isPathActive(pathname, c.path, c.end));

    const activeClass = isActive
        ? theme.SideNav.itemActiveClassName
        : childActive
            ? theme.SideNav.itemChildActiveClassName
            : theme.SideNav.itemInactiveClassName;

    const iconSlot = showIcons ? (
        <span className={cn('relative shrink-0 flex items-center justify-center w-[18px] h-[18px]', theme.SideNav.itemIconClassName)}>
            {item.icon
                ? <Icon name={item.icon} size={17} />
                : <span className="w-1.5 h-1.5 rounded-full bg-current opacity-30" />
            }
            {/* Collapsed badge: dot indicator */}
            {!expanded && item.badge !== undefined && (
                <span className={cn(
                    'absolute -top-0.5 -right-1 w-[7px] h-[7px] rounded-full bg-primary ring-1 ring-background',
                    theme.SideNav.itemCollapsedBadgeClassName,
                )} />
            )}
        </span>
    ) : null;

    const labelStyle = {
        opacity: expanded ? 1 : 0,
        maxWidth: expanded ? '200px' : '0px',
        overflow: 'hidden' as const,
        whiteSpace: 'nowrap' as const,
        transition: 'opacity 150ms ease, max-width 200ms ease',
    };

    const baseClass = cn(
        'flex items-center w-full rounded-md px-2 py-[7px] text-sm transition-colors gap-2.5',
        theme.SideNav.itemClassName,
    );

    if (hasChildren) {
        return (
            <div>
                <div className="flex items-center gap-0.5">
                    <Link
                        to={item.path}
                        title={!expanded ? item.title : undefined}
                        aria-current={isActive ? 'page' : undefined}
                        className={cn(
                            'flex-1 flex items-center gap-2.5 rounded-md px-2 py-[7px] text-sm transition-colors',
                            theme.SideNav.itemClassName,
                            activeClass,
                        )}
                    >
                        {iconSlot}
                        <span style={labelStyle} className={theme.SideNav.itemTextClassName}>{item.title}</span>
                        {expanded && item.badge !== undefined && <BadgePill value={item.badge} />}
                    </Link>
                    {expanded && (
                        <button
                            onClick={() => onToggle(item.path)}
                            className={cn(
                                'shrink-0 flex items-center justify-center w-6 h-6 rounded transition-colors text-muted-foreground/50 hover:text-foreground hover:bg-accent',
                                theme.SideNav.itemToggleClassName,
                            )}
                            title={open ? dict.collapseGroup : dict.expandGroup}
                            aria-label={open ? dict.collapseGroup : dict.expandGroup}
                        >
                            <span style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 200ms ease' }}>
                                <Icon name="chevron-down" size={13} />
                            </span>
                        </button>
                    )}
                </div>
                {expanded && <SubItems children={item.children!} open={open} />}
            </div>
        );
    }

    return (
        <Link
            to={item.path}
            title={!expanded ? item.title : undefined}
            aria-current={isActive ? 'page' : undefined}
            className={cn(baseClass, activeClass)}
        >
            {iconSlot}
            <span style={labelStyle} className={theme.SideNav.itemTextClassName}>{item.title}</span>
            {expanded && item.badge !== undefined && <BadgePill value={item.badge} />}
        </Link>
    );
}

// ── Group ──────────────────────────────────────────────────────────────────

function NavGroup({
    group, expanded, openItems, showIcons, onToggle,
}: {
    group: GroupDef;
    expanded: boolean;
    openItems: Set<string>;
    showIcons: boolean;
    onToggle: (path: string) => void;
}) {
    const singleGroup = group.key === 'General';
    const theme = useTheme('sideNav');
    return (
        <div className="mb-1">
            {!singleGroup && (
                <div
                    style={{ height: expanded ? undefined : '1px' }}
                    className={expanded
                        ? 'px-2 pb-0.5 pt-3 first:pt-1'
                        : cn('mx-2 my-2 bg-border/40', theme.SideNav.groupDividerClassName)
                    }
                >
                    {expanded && (
                        <span className={cn(
                            'text-[10.5px] font-semibold uppercase tracking-widest text-muted-foreground/50 select-none',
                            theme.SideNav.groupLabelClassName,
                        )}>
                            {group.key}
                        </span>
                    )}
                </div>
            )}
            <div className="space-y-0.5">
                {group.items.map(item => (
                    <NavItem
                        key={item.path}
                        item={item}
                        expanded={expanded}
                        open={openItems.has(item.path)}
                        showIcons={showIcons}
                        onToggle={onToggle}
                    />
                ))}
            </div>
        </div>
    );
}

// ── Main component ─────────────────────────────────────────────────────────

export default function SideNav({
    menuKey,
    items: itemsProp,
    bottomItems = [],
    defaultCollapsed = false,
    collapsed: collapsedProp,
    onCollapsedChange,
    showIcons = true,
    showCollapseButton = true,
    footer,
    header,
    collapseButtonPlacement = 'footer',
    embedded = false,
}: SideNavProps) {
    const { pathname } = useLocation();
    const theme = useTheme('sideNav');
    const dict = useI18n('sideNav');
    const menuItems = useMenu(menuKey ?? '');
    const resolvedItems: SideNavItemDef[] = itemsProp ?? (menuKey ? mapMenuItems(menuItems) : []);

    const isControlled = collapsedProp !== undefined;
    const [uncontrolledCollapsed, setUncontrolledCollapsed] = useState(defaultCollapsed);
    const collapsed: boolean = collapsedProp !== undefined ? collapsedProp : uncontrolledCollapsed;
    const setCollapsed = useCallback((updater: boolean | ((prev: boolean) => boolean)) => {
        const next = typeof updater === 'function' ? updater(collapsed) : updater;
        if (isControlled) onCollapsedChange?.(next);
        else setUncontrolledCollapsed(next);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isControlled, collapsed, onCollapsedChange]);
    const [hovered, setHovered] = useState(false);
    const [openItems, setOpenItems] = useState<Set<string>>(new Set());
    const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const isExpanded = !collapsed || hovered;
    // CR-151: what the slots know, and where the collapse button goes.
    const toggleCollapsed = () => { setCollapsed(c => !c); setHovered(false); };
    const slotContext: SideNavSlotContext = { expanded: isExpanded, collapsed, toggle: toggleCollapsed };
    const toggleInHeader = showCollapseButton && collapseButtonPlacement === 'header';
    const toggleInFooter = showCollapseButton && collapseButtonPlacement !== 'header';
    const collapseButton = (
        <button
            type="button"
            onClick={toggleCollapsed}
            title={collapsed ? dict.expandSidebar : dict.collapseSidebar}
            aria-label={collapsed ? dict.expandSidebar : dict.collapseSidebar}
            className={cn(
                'shrink-0 flex items-center justify-center rounded-md w-8 h-8 transition-colors text-muted-foreground hover:text-foreground hover:bg-accent',
                theme.SideNav.collapseButtonClassName,
            )}
        >
            {/* CR-162: the panel of the sidebar, to open it while collapsed and to close it while open. */}
            <Icon name={collapsed ? 'panel-left-open' : 'panel-left-close'} size={16} />
        </button>
    );

    // Auto-open parent groups when navigating to a child route
    useEffect(() => {
        setOpenItems(prev => {
            const next = new Set(prev);
            [...resolvedItems, ...bottomItems].forEach(item => {
                if (item.children?.some(c => isPathActive(pathname, c.path, c.end))) {
                    next.add(item.path);
                }
            });
            return next;
        });
    }, [pathname]);

    const toggleItem = useCallback((path: string) => {
        setOpenItems(prev => {
            const next = new Set(prev);
            next.has(path) ? next.delete(path) : next.add(path);
            return next;
        });
    }, []);

    const handleMouseEnter = () => {
        if (!collapsed) return;
        if (leaveTimer.current) clearTimeout(leaveTimer.current);
        setHovered(true);
    };
    const handleMouseLeave = () => {
        if (!collapsed) return;
        leaveTimer.current = setTimeout(() => setHovered(false), 80);
    };

    if (resolvedItems.length === 0 && bottomItems.length === 0) return null;

    const groups = buildGroups(resolvedItems);
    const bottomGroups = buildGroups(bottomItems);
    const renderGroups = (list: GroupDef[], expanded: boolean) => list.map(group => (
        <NavGroup
            key={group.key}
            group={group}
            expanded={expanded}
            openItems={openItems}
            showIcons={showIcons}
            onToggle={toggleItem}
        />
    ));

    // Embedded mode: plain nav list, no wrapper shell, always fully expanded
    if (embedded) {
        return (
            <nav className={cn('px-1.5 py-2', theme.SideNav.navClassName)}>
                {renderGroups(groups, true)}
                {bottomGroups.length > 0 && (
                    <div className={cn('mt-2 border-t pt-2', theme.SideNav.bottomNavClassName)}>
                        {renderGroups(bottomGroups, true)}
                    </div>
                )}
            </nav>
        );
    }

    return (
        <div
            className={cn('min-h-0', theme.SideNav.wrapperClassName)}
            style={{ width: collapsed ? W_COLLAPSED : W_EXPANDED, height: '100%', transition: 'width 220ms cubic-bezier(0.4,0,0.2,1)', flexShrink: 0, position: 'relative' }}
        >
            <aside
                style={{
                    width: isExpanded ? W_EXPANDED : W_COLLAPSED,
                    transition: 'width 220ms cubic-bezier(0.4,0,0.2,1)',
                    position: collapsed ? 'absolute' : 'sticky',
                    top: 0,
                    zIndex: collapsed && hovered ? 50 : 10,
                    boxShadow: collapsed && hovered ? '4px 0 24px rgba(0,0,0,0.10)' : 'none',
                    height: '100%',
                    overflowX: 'hidden',
                    overflowY: 'hidden',
                }}
                className={cn(
                    'flex min-h-0 flex-col border-r bg-background',
                    theme.SideNav.shellClassName,
                    collapsed && hovered && theme.SideNav.overlayClassName,
                )}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                {(header || toggleInHeader) && (
                    <div className={cn('flex h-14 shrink-0 items-center gap-1 border-b px-1.5', theme.SideNav.headerClassName)}>
                        {typeof header === 'function' ? (
                            <div className="min-w-0 flex-1">{header(slotContext)}</div>
                        ) : header ? (
                            <div className="min-w-0 flex-1" style={{
                                opacity: isExpanded ? 1 : 0,
                                maxWidth: isExpanded ? '100%' : '0px',
                                overflow: 'hidden',
                                transition: 'opacity 150ms ease, max-width 200ms ease',
                            }}>
                                {header}
                            </div>
                        ) : <div className="flex-1" />}
                        {toggleInHeader && collapseButton}
                    </div>
                )}
                <nav className={cn('min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-1.5 py-2', theme.SideNav.navClassName)}>
                    {renderGroups(groups, isExpanded)}
                </nav>
                {bottomGroups.length > 0 && (
                    <div className={cn('shrink-0 border-t px-1.5 py-2', theme.SideNav.bottomNavClassName)}>
                        {renderGroups(bottomGroups, isExpanded)}
                    </div>
                )}
                {(toggleInFooter || footer) && (
                    <div className={cn('shrink-0 border-t px-1.5 py-2 flex items-center gap-1', theme.SideNav.footerClassName)}>
                        {toggleInFooter && collapseButton}
                        {typeof footer === 'function' ? (
                            <div className="min-w-0 flex-1">{footer(slotContext)}</div>
                        ) : footer ? (
                            <div style={{
                                flex: 1,
                                minWidth: 0,
                                opacity: isExpanded ? 1 : 0,
                                maxWidth: isExpanded ? '100%' : '0px',
                                overflow: 'hidden',
                                transition: 'opacity 150ms ease, max-width 200ms ease',
                            }}>
                                {footer}
                            </div>
                        ) : null}
                    </div>
                )}
            </aside>
        </div>
    );
}
