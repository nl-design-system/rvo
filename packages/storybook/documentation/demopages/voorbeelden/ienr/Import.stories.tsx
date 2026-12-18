import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Import from './Import';

export default {
  title: "Pagina's/Voorbeelden/I&R/Import",
  component: Import,
  parameters: {
    docs: {
      description: {
        component: 'Een formulier om de import van runderen te melden.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Import>;
type Story = StoryObj<typeof Import>;

export const Default: Story = { name: 'Import' };
