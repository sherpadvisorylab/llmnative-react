import React, { Children, ReactElement, useMemo, useState } from 'react';
import { Wrapper } from "./GridSystem";
import type { MotionUIProps } from '../types';
import { useEnterMotion } from '../../motion';
import { useTheme } from '../../Theme';
import { cn } from '../../libs/cn';

export type TabPosition = "default" | "top" | "left" | "right" | "bottom";

/** Props for a single `<TabItem>` inside a `<Tab>`. */
interface TabItemProps {
    /** Tab header label (text or ReactNode). */
    label: React.ReactNode;
    /** Tab panel content. */
    children: React.ReactNode;
}

/** Props for a `<TabGroup>`: a group of `<TabItem>`s inside a `<Tab>` (CR-158). */
interface TabGroupProps {
    /** Heading of the group; without it the group has none (e.g. the first one). */
    label?: React.ReactNode;
    /** Accessible name of the group when `label` is not a string. */
    ariaLabel?: string;
    /** The `<TabItem>`s of the group. */
    children: React.ReactNode;
}

interface TabLayoutProps {
    menu: React.ReactNode;
    content: React.ReactNode;
    menuClassName?: string;
    contentClassName?: string;
}

type TabLayoutConfig = {
    shellClassName: string;
    menuClassName: string;
    contentClassName: string;
    itemClassName: string;
    triggerClassName: string;
    activeTriggerClassName: string;
    inactiveTriggerClassName: string;
};

/** Props for the `<Tab>` container. */
interface TabProps extends MotionUIProps {
    /** `<TabItem>` children that define the tabs. */
    children: React.ReactNode;
    /** 0-based index of the initially selected tab. Defaults to `0`. */
    defaultIndex?: number;
    /** Called with the new index whenever the active tab changes. */
    onChange?: (index: number) => void;
    /** Spatial layout of the tab bar: `"default"` (underline top), `"top"`, `"left"`, `"right"`, `"bottom"`. */
    layout?: TabPosition;
    /** Additional classes applied to the tablist container. */
    menuClassName?: string;
    /** Additional classes applied to the active pane wrapper. */
    contentClassName?: string;
}

const TAB_LAYOUTS: Record<TabPosition, TabLayoutConfig> = {
    default: {
        shellClassName: "space-y-4",
        menuClassName: "flex flex-wrap items-end gap-2 border-b border-border/70",
        contentClassName: "min-w-0",
        itemClassName: "shrink-0",
        triggerClassName: "inline-flex items-center rounded-t-lg border-b-2 px-3 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        activeTriggerClassName: "border-primary text-foreground",
        inactiveTriggerClassName: "border-transparent text-muted-foreground hover:text-foreground hover:border-border/80",
    },
    top: {
        shellClassName: "space-y-4",
        menuClassName: "inline-flex max-w-full flex-wrap gap-2 rounded-xl bg-muted/50 p-1.5",
        contentClassName: "min-w-0",
        itemClassName: "shrink-0",
        triggerClassName: "inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        activeTriggerClassName: "bg-card text-foreground shadow-sm ring-1 ring-border/60",
        inactiveTriggerClassName: "text-muted-foreground hover:bg-background/80 hover:text-foreground",
    },
    left: {
        // CR-161: a row, a column only below md — never a base class with its override (an app's own Tailwind loaded
        // after the framework would win with its `flex-col`).
        shellClassName: "flex h-full min-h-0 gap-5 max-md:flex-col md:items-start",
        menuClassName: "flex shrink-0 gap-2 overflow-x-auto md:w-64 md:flex-col md:overflow-visible",
        contentClassName: "min-h-0 min-w-0 flex-1 overflow-hidden rounded-2xl border border-border/60 bg-card/80 p-4 shadow-sm",
        itemClassName: "shrink-0 md:w-full",
        triggerClassName: "inline-flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        activeTriggerClassName: "bg-primary/10 text-primary shadow-sm ring-1 ring-primary/15",
        inactiveTriggerClassName: "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
    },
    right: {
        // CR-161: a row, a column only below md — never a base class with its override (an app's own Tailwind loaded
        // after the framework would win with its `flex-col`).
        shellClassName: "flex h-full min-h-0 gap-5 max-md:flex-col md:items-start",
        menuClassName: "max-md:order-1 flex shrink-0 gap-2 overflow-x-auto md:order-2 md:w-64 md:flex-col md:overflow-visible",
        contentClassName: "max-md:order-2 min-h-0 min-w-0 flex-1 overflow-hidden rounded-2xl border border-border/60 bg-card/80 p-4 shadow-sm md:order-1",
        itemClassName: "shrink-0 md:w-full",
        triggerClassName: "inline-flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        activeTriggerClassName: "bg-primary/10 text-primary shadow-sm ring-1 ring-primary/15",
        inactiveTriggerClassName: "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
    },
    bottom: {
        shellClassName: "space-y-4",
        menuClassName: "flex flex-wrap gap-2 rounded-xl bg-muted/50 p-1.5",
        contentClassName: "min-w-0 rounded-2xl border border-border/60 bg-card p-4 shadow-sm",
        itemClassName: "shrink-0",
        triggerClassName: "inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        activeTriggerClassName: "bg-card text-foreground shadow-sm ring-1 ring-border/60",
        inactiveTriggerClassName: "text-muted-foreground hover:bg-background/80 hover:text-foreground",
    },
};

export function getTabLayoutConfig(layout: TabPosition): TabLayoutConfig {
    return TAB_LAYOUTS[layout];
}

export function getTabTriggerClassName(layout: TabPosition, active: boolean, className?: string) {
    const config = getTabLayoutConfig(layout);
    const theme = useTheme("tab");

    return cn(
        "cursor-pointer",
        config.triggerClassName,
        theme.Tab.triggerClassName,
        active ? config.activeTriggerClassName : config.inactiveTriggerClassName,
        active ? theme.Tab.activeTriggerClassName : theme.Tab.inactiveTriggerClassName,
        className,
    );
}

/**
 * The class of the pane of the active tab. CR-163: only in the side layouts (`left`, `right`), whose box has a bounded
 * height, the pane scrolls on its own; in the others it grows with its content and the page scrolls it, so what sticks
 * out of it (a hidden tooltip of a chart) never adds a second scrollbar. `overflow-x-clip` keeps wide content inside
 * without making the pane a scroll container.
 */
export function getTabPaneClassName(className?: string, layout: TabPosition = "default") {
    const theme = useTheme("tab");
    const vertical = layout === "left" || layout === "right";
    return cn(
        vertical ? "min-h-0 min-w-0 h-full overflow-x-hidden overflow-y-auto" : "min-w-0 overflow-x-clip",
        theme.Tab.contentClassName,
        className,
    );
}

export const TabLayouts: Record<TabPosition, (props: TabLayoutProps) => React.ReactElement> = {
    default: ({menu, content, menuClassName, contentClassName}) => {
        const config = getTabLayoutConfig("default");
        const theme = useTheme("tab");
        return (
            <div className={config.shellClassName}>
                <div role="tablist" aria-orientation="horizontal" className={cn(config.menuClassName, theme.Tab.menuClassName, menuClassName)}>{menu}</div>
                <div className={cn(config.contentClassName, theme.Tab.contentClassName, contentClassName)}>{content}</div>
            </div>
        );
    },
    top: ({menu, content, menuClassName, contentClassName}) => {
        const config = getTabLayoutConfig("top");
        const theme = useTheme("tab");
        return (
            <div className={config.shellClassName}>
                <div role="tablist" aria-orientation="horizontal" className={cn(config.menuClassName, theme.Tab.menuClassName, menuClassName)}>{menu}</div>
                <div className={cn(config.contentClassName, theme.Tab.contentClassName, contentClassName)}>{content}</div>
            </div>
        );
    },
    left: ({menu, content, menuClassName, contentClassName}) => {
        const config = getTabLayoutConfig("left");
        const theme = useTheme("tab");
        return (
            <div className={config.shellClassName}>
                <div role="tablist" aria-orientation="vertical" className={cn(config.menuClassName, theme.Tab.menuClassName, menuClassName)}>{menu}</div>
                <div className={cn(config.contentClassName, theme.Tab.contentClassName, contentClassName)}>{content}</div>
            </div>
        );
    },
    right: ({menu, content, menuClassName, contentClassName}) => {
        const config = getTabLayoutConfig("right");
        const theme = useTheme("tab");
        return (
            <div className={config.shellClassName}>
                <div role="tablist" aria-orientation="vertical" className={cn(config.menuClassName, theme.Tab.menuClassName, menuClassName)}>{menu}</div>
                <div className={cn(config.contentClassName, theme.Tab.contentClassName, contentClassName)}>{content}</div>
            </div>
        );
    },
    bottom: ({menu, content, menuClassName, contentClassName}) => {
        const config = getTabLayoutConfig("bottom");
        const theme = useTheme("tab");
        return (
            <div className={config.shellClassName}>
                <div className={cn(config.contentClassName, theme.Tab.contentClassName, contentClassName)}>{content}</div>
                <div role="tablist" aria-orientation="horizontal" className={cn(config.menuClassName, theme.Tab.menuClassName, menuClassName)}>{menu}</div>
            </div>
        );
    },
};

export const TabItem: React.FC<TabItemProps> = () => null;

/**
 * A group of tabs (CR-158). In the vertical layouts (`left`, `right`) its `label` heads its tabs; where the tabs run in a
 * row (horizontal layouts, narrow screens) the groups are split by a divider. Tab indexes run across the groups.
 */
export const TabGroup: React.FC<TabGroupProps> = () => null;

type TabEntry = { item: ReactElement<TabItemProps>; index: number };
type TabSection = { label?: React.ReactNode; ariaLabel?: string; entries: TabEntry[] };

/** The tabs in their groups, indexed in order; `TabItem`s outside a group form groups without a heading. */
function tabSections(children: React.ReactNode): TabSection[] {
    const sections: TabSection[] = [];
    let index = 0;
    let loose: TabSection | undefined;
    const isItem = (child: unknown): child is ReactElement<TabItemProps> => React.isValidElement(child) && child.type === TabItem;
    for (const child of Children.toArray(children)) {
        if (isItem(child)) {
            if (!loose) sections.push(loose = { entries: [] });
            loose.entries.push({ item: child, index: index++ });
            continue;
        }
        loose = undefined;
        if (React.isValidElement<TabGroupProps>(child) && child.type === TabGroup) {
            const entries = Children.toArray(child.props.children).filter(isItem).map((item) => ({ item, index: index++ }));
            if (entries.length) sections.push({ label: child.props.label, ariaLabel: child.props.ariaLabel, entries });
        }
    }
    return sections;
}

const TabPane = ({
    children,
    motion,
    layout,
}: {
    children: React.ReactNode;
    motion?: MotionUIProps['motion'];
    layout: TabPosition;
}) => {
    const theme = useTheme("tab");
    const style = useEnterMotion(undefined, motion ?? theme.Tab.motion?.enter ?? 'fadeUp', theme.Tab.motion?.enter ?? 'fadeUp');

    return (
        <div style={style} className={getTabPaneClassName(undefined, layout)}>
            {children}
        </div>
    );
};

const Tab: React.FC<TabProps> = ({
    children,
    defaultIndex = 0,
    onChange,
    layout = "default",
    menuClassName = undefined,
    contentClassName = undefined,
    before = undefined,
    after = undefined,
    wrapperClassName = undefined,
    className = undefined,
    motion = undefined
}) => {
    const [active, setActive] = useState(defaultIndex);

    const handleTabClick = (index: number) => {
        setActive(index);
        onChange?.(index);
    };

    const sections = useMemo(() => tabSections(children), [children]);
    const items = sections.flatMap((section) => section.entries.map((entry) => entry.item));
    const grouped = sections.length > 1 || sections.some((section) => section.label !== undefined);
    const vertical = layout === "left" || layout === "right";

    const config = useMemo(() => getTabLayoutConfig(layout), [layout]);
    const TabLayout = TabLayouts[layout];
    const theme = useTheme("tab");

    return (
        <Wrapper className={cn(theme.Tab.wrapperClassName, wrapperClassName)}>
            {before}
            <div className={cn("min-w-0", theme.Tab.className, className)}>
                <TabLayout
                    menuClassName={menuClassName}
                    contentClassName={contentClassName}
                    menu={sections.map((section, sectionIndex) => {
                        const tabs = section.entries.map(({ item, index }) => (
                            <div key={index} className={cn(config.itemClassName, theme.Tab.itemClassName)}>
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected={index === active}
                                    onClick={() => handleTabClick(index)}
                                    className={getTabTriggerClassName(layout, index === active)}
                                >
                                    {item.props.label}
                                </button>
                            </div>
                        ));
                        if (!grouped) return tabs;
                        const name = section.ariaLabel ?? (typeof section.label === 'string' ? section.label : undefined);
                        return (
                            <div
                                key={`group-${sectionIndex}`}
                                role="group"
                                aria-label={name}
                                // Only breakpoint classes where the display changes, never a base class plus its override:
                                // an app that loads its own Tailwind after the framework would win with its base class.
                                className={cn(
                                    vertical ? "max-md:contents md:flex md:w-full md:flex-col md:gap-2" : "contents",
                                    vertical && sectionIndex > 0 && "md:mt-3",
                                )}
                            >
                                {sectionIndex > 0 && (
                                    <span aria-hidden="true" className={cn("w-px shrink-0 self-stretch bg-border/70", vertical && "md:hidden")} />
                                )}
                                {section.label !== undefined && vertical && (
                                    <div
                                        role="presentation"
                                        className={cn("px-3 pb-0.5 text-xs font-medium uppercase tracking-wide text-muted-foreground max-md:hidden", theme.Tab.groupLabelClassName)}
                                    >
                                        {section.label}
                                    </div>
                                )}
                                {tabs}
                            </div>
                        );
                    })}
                    content={
                        <TabPane key={active} motion={motion} layout={layout}>
                            {items[active]?.props?.children}
                        </TabPane>
                    }
                />
            </div>
            {after}
        </Wrapper>
    );
};

export default Tab;
