import { ProgressTracker } from '@nl-rvo/component-library-react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { defaultSteps } from './progress-tracker.stories';

export default {
  title: 'Componenten/Progress Tracker',
  component: ProgressTracker,
} satisfies Meta<typeof ProgressTracker>;
type Story = StoryObj<typeof ProgressTracker>;

export const Vergelijking: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '64px' }}>
      <div>
        <p>OUD</p>
        <ProgressTracker
          steps={[
            {
              state: 'start' as const,
              label: 'Progress Tracker',
              link: '#',
              size: 'md' as const,
              line: 'straight' as const,
            },
            ...defaultSteps.slice(0, 2),
          ]}
        />
      </div>
      <div>
        <p>NEW</p>
        <ProgressTracker title="Progress Tracker" steps={defaultSteps.slice(0, 2)} />
      </div>
    </div>
  ),
};
