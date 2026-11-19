/**
 * @license CC0-1.0
 * Copyright (c) 2021 Community for NL Design System
 */
import { render, screen } from '@testing-library/react';
import { Tabs } from '../src/Tabs';
import { describe, it, expect } from 'vitest';

describe('Tabs', () => {
  it('Default Render', () => {
    render(
      <Tabs
        data-testid="tabs-test"
        items={[
          {
            label: 'Tab 1',
            panel: 'Panel 1 Content',
          },
          {
            label: 'Tab 2',
            panel: 'Panel 2 Content',
          },
          {
            label: 'Tab 3',
            panel: 'Panel 3 Content',
          },
        ]}
      />,
    );

    const element = screen.getByTestId('tabs-test');
    expect(element).toHaveClass('rvo-tabs');
  });

  describe('panel padding', () => {
    const items = [{ label: 'Tab 1', panel: 'Panel 1 Content' }];
    const getPanel = () => screen.getByRole('tabpanel');
    const paddingClasses = () =>
      Array.from(getPanel().classList)
        .filter((c) => c.startsWith('rvo-tabs__panel--padding-'))
        .sort();

    it('uses md padding on all sides by default', () => {
      render(<Tabs items={items} />);
      expect(paddingClasses()).toEqual([
        'rvo-tabs__panel--padding-bottom-md',
        'rvo-tabs__panel--padding-left-md',
        'rvo-tabs__panel--padding-right-md',
        'rvo-tabs__panel--padding-top-md',
      ]);
    });

    it('removes the padding on all sides with panelPadding="none"', () => {
      render(<Tabs items={items} panelPadding="none" />);
      expect(paddingClasses()).toEqual([
        'rvo-tabs__panel--padding-bottom-none',
        'rvo-tabs__panel--padding-left-none',
        'rvo-tabs__panel--padding-right-none',
        'rvo-tabs__panel--padding-top-none',
      ]);
    });

    it('sets a size on all sides with panelPadding', () => {
      render(<Tabs items={items} panelPadding="lg" />);
      expect(paddingClasses()).toEqual([
        'rvo-tabs__panel--padding-bottom-lg',
        'rvo-tabs__panel--padding-left-lg',
        'rvo-tabs__panel--padding-right-lg',
        'rvo-tabs__panel--padding-top-lg',
      ]);
    });

    it('lets the side-specific props override panelPadding', () => {
      render(<Tabs items={items} panelPadding="xl" panelPaddingTop="sm" panelPaddingBottom="none" />);
      expect(paddingClasses()).toEqual([
        'rvo-tabs__panel--padding-bottom-none',
        'rvo-tabs__panel--padding-left-xl',
        'rvo-tabs__panel--padding-right-xl',
        'rvo-tabs__panel--padding-top-sm',
      ]);
    });
  });
});
