import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Uitvoerder from './Uitvoerder';

export default {
  title: "Pagina's/Voorbeelden/SIB/Uitvoerder",
  component: Uitvoerder,
  parameters: {
    docs: {
      description: {
        component: 'De stap in de aanvraag SIB Coaching waarin de gebruiker de coach opgeeft.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Uitvoerder>;
type Story = StoryObj<typeof Uitvoerder>;

export const Default: Story = { name: 'Uitvoerder' };
