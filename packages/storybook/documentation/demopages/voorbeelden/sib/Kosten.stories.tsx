import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Kosten from './Kosten';

export default {
  title: "Pagina's/Voorbeelden/SIB/Kosten",
  component: Kosten,
  parameters: {
    docs: {
      description: {
        component: 'De stap in de aanvraag SIB Coaching waarin de gebruiker de kosten invult en een offerte uploadt.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Kosten>;
type Story = StoryObj<typeof Kosten>;

export const Default: Story = { name: 'Kosten' };
