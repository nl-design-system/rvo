import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Training from './Training';

export default {
  title: "Pagina's/Voorbeelden/Training/Training",
  component: Training,
  parameters: {
    docs: {
      description: {
        component: 'De overzichtspagina van de training IMVO, met alle modules.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Training>;
type Story = StoryObj<typeof Training>;

export const Default: Story = { name: 'Training' };
