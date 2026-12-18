import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Profiel from './Profiel';

export default {
  title: "Pagina's/Experimenteel/de Regelmaat/Profiel",
  component: Profiel,
  parameters: {
    docs: {
      description: {
        component: 'Een formulier waarin de gebruiker het profiel van zijn bedrijf invult voor de Regelmaat.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
    viewport: {
      defaultViewport: 'mobile2',
    },
  },
} satisfies Meta<typeof Profiel>;
type Story = StoryObj<typeof Profiel>;

export const Default: Story = { name: 'Profiel' };
