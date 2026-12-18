import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Ondertekening from './Ondertekening';

export default {
  title: "Pagina's/Voorbeelden/SIB/Ondertekening",
  component: Ondertekening,
  parameters: {
    docs: {
      description: {
        component:
          'De laatste stap in de aanvraag SIB Coaching, met de verklaring en de gegevens van de ondertekenaar.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Ondertekening>;
type Story = StoryObj<typeof Ondertekening>;

export const Default: Story = { name: 'Ondertekening' };
