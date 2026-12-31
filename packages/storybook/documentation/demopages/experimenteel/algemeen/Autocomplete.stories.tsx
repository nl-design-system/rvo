import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Autocomplete from './Autocomplete';

export default {
  title: "Pagina's/Experimenteel/Algemeen/Autocomplete",
  component: Autocomplete,
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        component: 'Een zoekveld dat tijdens het typen suggesties toont en links om direct naar een pagina te gaan.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Autocomplete>;
type Story = StoryObj<typeof Autocomplete>;

export const Default: Story = { name: 'Autocomplete' };
