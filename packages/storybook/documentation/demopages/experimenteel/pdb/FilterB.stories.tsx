import type { Meta, StoryObj } from '@storybook/react-webpack5';
import FilterB from './FilterB';

export default {
  title: "Pagina's/Experimenteel/projects.rvo.nl/Filter/Filter B",
  component: FilterB,
  parameters: {
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        component: 'Variant B van de zoekpagina van de projectendatabase, zonder de lijst met veelgebruikte landen.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof FilterB>;
type Story = StoryObj<typeof FilterB>;

export const Default: Story = { name: 'Filter B' };
