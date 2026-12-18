import type { Meta, StoryObj } from '@storybook/react-webpack5';
import RegisterAlternativepagina from './RegisterAlternativepagina';

export default {
  title: "Pagina's/Voorbeelden/www/Registerpagina alternatief",
  component: RegisterAlternativepagina,
  parameters: {
    docs: {
      description: {
        component: 'Een andere opbouw van de pagina van een dier op de huis- en hobbydierenlijst, zonder tabellen.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof RegisterAlternativepagina>;
type Story = StoryObj<typeof RegisterAlternativepagina>;

export const Default: Story = { name: 'Registerpagina alternatief' };
