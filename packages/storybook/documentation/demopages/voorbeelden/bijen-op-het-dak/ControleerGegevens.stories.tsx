import type { Meta, StoryObj } from '@storybook/react-webpack5';
import ControleerGegevens from './ControleerGegevens';

export default {
  title: "Pagina's/Voorbeelden/Bijen op het dak/Controleer gegevens",
  component: ControleerGegevens,
  parameters: {
    docs: {
      description: {
        component:
          'De stap in de aanvraag Bijen op het dak waarin de gebruiker zijn gegevens uit Mijn RVO controleert.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof ControleerGegevens>;
type Story = StoryObj<typeof ControleerGegevens>;

export const Default: Story = { name: 'Controleer gegevens' };
