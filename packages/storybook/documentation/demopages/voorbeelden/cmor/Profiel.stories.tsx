import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Profiel from './Profiel';

export default {
  title: "Pagina's/Voorbeelden/CMOR/Profiel",
  component: Profiel,
  parameters: {
    docs: {
      description: {
        component: 'Het profiel van de klant met zakelijke gegevens en contactgegevens.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Profiel>;
type Story = StoryObj<typeof Profiel>;

export const Default: Story = { name: 'Profiel' };
