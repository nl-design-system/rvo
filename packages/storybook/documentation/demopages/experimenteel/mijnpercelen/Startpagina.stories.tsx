import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Startpagina from './Startpagina';

export default {
  title: "Pagina's/Experimenteel/Mijn Percelen/Startpagina",
  component: Startpagina,
  parameters: {
    docs: {
      description: {
        component: 'De startpagina van Mijn Percelen met uitleg voordat de gebruiker begint.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Startpagina>;
type Story = StoryObj<typeof Startpagina>;

export const Default: Story = { name: 'Startpagina' };
