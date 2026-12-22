import type { Meta, StoryObj } from '@storybook/react-webpack5';
import UwOnderneming from './UwOnderneming';

export default {
  title: "Pagina's/Voorbeelden/SIB/Uw onderneming",
  component: UwOnderneming,
  parameters: {
    docs: {
      description: {
        component: 'De stap in de aanvraag SIB Coaching waarin de gebruiker de gegevens van zijn onderneming invult.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof UwOnderneming>;
type Story = StoryObj<typeof UwOnderneming>;

export const Default: Story = { name: 'Uw onderneming' };
