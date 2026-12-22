import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Kosten from './Kosten';

export default {
  title: "Pagina's/Experimenteel/Jonge Vissers/Kosten",
  component: Kosten,
  parameters: {
    docs: {
      description: {
        component: 'Een overzicht van de kosten en de berekende subsidie in de aanvraag Jonge Vissers.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Kosten>;
type Story = StoryObj<typeof Kosten>;

export const Default: Story = { name: 'Kosten' };
