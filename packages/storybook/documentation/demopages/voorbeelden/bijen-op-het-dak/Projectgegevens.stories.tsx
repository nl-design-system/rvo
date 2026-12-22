import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Projectgegevens from './Projectgegevens';

export default {
  title: "Pagina's/Voorbeelden/Bijen op het dak/Projectgegevens",
  component: Projectgegevens,
  parameters: {
    docs: {
      description: {
        component: 'De stap in de aanvraag Bijen op het dak waarin de gebruiker de gegevens van het project invult.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Projectgegevens>;
type Story = StoryObj<typeof Projectgegevens>;

export const Default: Story = { name: 'Projectgegevens' };
