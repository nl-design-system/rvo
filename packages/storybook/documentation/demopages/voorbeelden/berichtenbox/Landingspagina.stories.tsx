import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Landingspagina from './Landingspagina';

export default {
  title: "Pagina's/Voorbeelden/Berichtenbox/Landingspagina",
  component: Landingspagina,
  parameters: {
    docs: {
      description: {
        component: 'De landingspagina van de Berichtenbox voor bedrijven, met uitleg en veelgestelde vragen.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Report>;
type Story = StoryObj<typeof Landingspagina>;

export const Default: Story = { name: 'Landingspagina' };
