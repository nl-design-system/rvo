import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Report from './Report';

export default {
  title: "Pagina's/Voorbeelden/Algemeen/Report",
  component: Report,
  parameters: {
    docs: {
      description: {
        component: "De pagina van een project in de projectendatabase, met gegevens en foto's.",
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Report>;
type Story = StoryObj<typeof Report>;

export const Default: Story = { name: 'Report' };
