/**
 * @license CC0-1.0
 * Copyright (c) 2026
 */
import clsx from 'clsx';
import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { handleTabsKeyDown } from './keyboard';
import '@nl-rvo/css-tabs/tabs.css';
import { TabItemProps, TabsItem, TabsPanelPadding, TabsProps } from './Tabs.types';

export const TabItem: React.FC<TabItemProps> = () => null;

TabItem.displayName = 'TabItem';

const isTabItemElement = (child: React.ReactNode): child is React.ReactElement<TabItemProps> =>
  React.isValidElement(child) && child.type === TabItem;

const clamp = (value: number, max: number): number => Math.max(0, Math.min(value, max - 1));

const panelPaddingClass = (side: 'top' | 'right' | 'bottom' | 'left', value: TabsPanelPadding): string =>
  `rvo-tabs__panel--padding-${side}-${value}`;

export const Tabs = ({
  items,
  tabs,
  activeTab,
  defaultActiveTab = 0,
  onChange,
  ariaLabel = 'Tabs',
  activationMode = 'auto',
  size = 'md',
  panelPadding = 'md',
  panelPaddingTop,
  panelPaddingRight,
  panelPaddingBottom,
  panelPaddingLeft,
  panelBorder = true,
  children,
  className,
  ...rest
}: TabsProps) => {
  const reactId = useId();
  const isControlled = typeof activeTab === 'number';

  const normalizedItems = useMemo<TabsItem[]>(() => {
    if (items && items.length > 0) {
      return items.map((item, index) => ({
        ...item,
        id: item.id ?? `${reactId}-${index}`,
      }));
    }

    if (tabs && tabs.length > 0) {
      return tabs.map((t, index) => ({
        label: t.label,
        before: t.before,
        after: t.after,
        panel: t.panel ?? t.content ?? null,
        disabled: t.disabled,
        id: t.id ?? `${reactId}-${index}`,
      }));
    }

    if (children) {
      return React.Children.toArray(children)
        .filter(isTabItemElement)
        .map((child, index) => ({
          label: child.props.label,
          before: child.props.before,
          after: child.props.after,
          panel: child.props.children,
          disabled: child.props.disabled,
          id: child.props.id ?? `${reactId}-${index}`,
        }));
    }

    return [];
  }, [items, tabs, children, reactId]);

  useEffect(() => {
    if (tabs && !items) {
      console.warn('[Tabs] The `tabs` prop is deprecated. Use `items` instead.');
    }
    if (!items && !tabs && !children) {
      console.warn('[Tabs] Missing tab data. Provide `items` (preferred), legacy `tabs`, or child `TabItem` nodes.');
    }
  }, [tabs, items, children]);

  const [internalIndex, setInternalIndex] = useState<number>(clamp(defaultActiveTab, normalizedItems.length));

  useEffect(() => {
    if (!isControlled) {
      setInternalIndex((i) => clamp(i, normalizedItems.length));
    }
  }, [normalizedItems.length, isControlled]);

  const selectedIndex = clamp(isControlled ? (activeTab as number) : internalIndex, normalizedItems.length);

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!isControlled) {
      setInternalIndex((i) => clamp(i, normalizedItems.length));
    }
  }, [normalizedItems.length, isControlled]);

  const selectTab = (index: number) => {
    if (!normalizedItems[index] || normalizedItems[index]?.disabled) return;

    if (!isControlled) {
      setInternalIndex(index);
    }
    onChange?.(index);
  };

  const focusTab = (index: number) => {
    tabRefs.current[index]?.focus();
  };

  return (
    <div className={clsx('rvo-tabs', `rvo-tabs--${size}`, className)} {...rest}>
      <div
        className="rvo-tabs__tablist"
        role="tablist"
        aria-label={ariaLabel}
        onKeyDown={(event) =>
          handleTabsKeyDown<TabsItem>({
            event,
            items: normalizedItems,
            selectedIndex,
            activationMode,
            focusTab,
            selectTab,
            tabRefs,
          })
        }
      >
        {normalizedItems.map((item, index) => {
          const selected = index === selectedIndex;

          return (
            <button
              key={item.id}
              ref={(el) => (tabRefs.current[index] = el)}
              id={`tab-${item.id}`}
              type="button"
              role="tab"
              className={clsx(
                'rvo-tabs__tab',
                selected && 'rvo-tabs__tab--active',
                item.disabled && 'rvo-tabs__tab--disabled',
              )}
              aria-selected={selected}
              aria-controls={`panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              onClick={() => selectTab(index)}
            >
              {item.before}
              <span className="rvo-tabs__label">{item.label}</span>
              {item.after}
            </button>
          );
        })}
      </div>

      {normalizedItems.map((item, index) => {
        const selected = index === selectedIndex;
        return (
          <div
            key={item.id}
            id={`panel-${item.id}`}
            className={clsx(
              'rvo-tabs__panel',
              panelPaddingClass('top', panelPaddingTop ?? panelPadding),
              panelPaddingClass('right', panelPaddingRight ?? panelPadding),
              panelPaddingClass('bottom', panelPaddingBottom ?? panelPadding),
              panelPaddingClass('left', panelPaddingLeft ?? panelPadding),
              !panelBorder && 'rvo-tabs__panel--no-border',
            )}
            role="tabpanel"
            aria-labelledby={`tab-${item.id}`}
            hidden={!selected}
            tabIndex={selected ? 0 : -1}
          >
            {item.panel}
          </div>
        );
      })}
    </div>
  );
};
