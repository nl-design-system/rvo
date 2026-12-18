import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Akkoord from './Akkoord';

export default {
  title: "Pagina's/Experimenteel/de Regelmaat/Akkoord",
  component: Akkoord,
  parameters: {
    docs: {
      description: {
        component: 'Het scherm van de app de Regelmaat waarin de gebruiker akkoord gaat met de voorwaarden.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
    viewport: {
      defaultViewport: 'mobile2',
    },
  },
} satisfies Meta<typeof Akkoord>;
type Story = StoryObj<typeof Akkoord>;

export const Default: Story = { name: 'Akkoord' };
