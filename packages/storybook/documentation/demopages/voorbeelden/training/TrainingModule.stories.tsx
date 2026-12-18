import type { Meta, StoryObj } from '@storybook/react-webpack5';
import TrainingModule from './TrainingModule';

export default {
  title: "Pagina's/Voorbeelden/Training/Training module",
  component: TrainingModule,
  parameters: {
    docs: {
      description: {
        component: 'De introductie van een module van de training IMVO.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof TrainingModule>;
type Story = StoryObj<typeof TrainingModule>;

export const Default: Story = { name: 'Training module' };
