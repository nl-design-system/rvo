/**
 * @license CC0-1.0
 * Copyright (c) 2021 Community for NL Design System
 */
import { render, screen } from '@testing-library/react';
import { ProgressTracker } from '../src/ProgressTracker';
import React from 'react';

const steps = [
  { state: 'completed' as const, label: 'Projectgegevens', link: '#', size: 'md' as const, line: 'straight' as const },
  { state: 'doing' as const, label: 'Gebouwen', link: '#', size: 'md' as const, line: 'straight' as const },
  { state: 'incomplete' as const, label: 'Documenten', link: '#', size: 'md' as const, line: 'none' as const },
];

describe('ProgressTracker', () => {
  it('renders the steps as an ol with an li per step', () => {
    render(<ProgressTracker steps={steps} />);

    const list = screen.getByRole('list');
    expect(list.tagName).toBe('OL');
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('does not override the accessible name of a step link with aria-label', () => {
    render(<ProgressTracker steps={steps} />);

    for (const link of screen.getAllByRole('link')) {
      expect(link).not.toHaveAttribute('aria-label');
    }
  });

  it('adds the status of completed and incomplete steps as visually hidden text in the link', () => {
    render(<ProgressTracker steps={steps} />);

    expect(screen.getByRole('link', { name: 'Projectgegevens, afgerond' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Documenten, nog open' })).toBeInTheDocument();
  });

  it('announces the current step once with aria-current and without a hidden status text', () => {
    render(<ProgressTracker steps={steps} />);

    const current = screen.getByRole('link', { name: 'Gebouwen' });
    expect(current).toHaveAttribute('aria-current', 'step');
    expect(current).not.toHaveTextContent('huidige stap');
  });

  it('supports translated status labels', () => {
    render(<ProgressTracker steps={steps} statusLabels={{ completed: 'completed', incomplete: 'open' }} />);

    expect(screen.getByRole('link', { name: 'Projectgegevens, completed' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Documenten, open' })).toBeInTheDocument();
  });

  it('supports a statusLabel override on a single step', () => {
    render(<ProgressTracker steps={[{ ...steps[0], statusLabel: 'klaar' }]} />);

    expect(screen.getByRole('link', { name: 'Projectgegevens, klaar' })).toBeInTheDocument();
  });

  it('renders the title above the list and links it with aria-labelledby', () => {
    render(<ProgressTracker title="Aanvraag WBSO" steps={steps} />);

    const list = screen.getByRole('list', { name: 'Aanvraag WBSO' });
    expect(list.tagName).toBe('OL');
    const title = screen.getByText('Aanvraag WBSO');
    expect(title.tagName).not.toBe('LI');
    expect(list).toHaveAttribute('aria-labelledby', title.id);
  });

  it('renders no title element without the title prop', () => {
    render(<ProgressTracker steps={steps} />);

    expect(screen.getByRole('list')).not.toHaveAttribute('aria-labelledby');
  });
});
