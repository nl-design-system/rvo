import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Registerpagina from './Registerpagina';

export default {
  title: "Pagina's/Voorbeelden/www/Registerpagina",
  component: Registerpagina,
  parameters: {
    docs: {
      description: {
        component: 'De pagina van een dier op de huis- en hobbydierenlijst, met de beoordeling per risico in tabellen.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Registerpagina>;
type Story = StoryObj<typeof Registerpagina>;

export const Default: Story = { name: 'Registerpagina' };
