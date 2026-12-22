import type { Meta, StoryObj } from '@storybook/react-webpack5';
import HomeLichtblauwHemelsblauw from './HomeLichtblauwHemelsblauw';

export default {
  title: "Pagina's/Experimenteel/www/kleurvariaties/Home (Lichtblauw en Hemelsblauw)",
  component: HomeLichtblauwHemelsblauw,
  parameters: {
    docs: {
      description: {
        component: 'De homepage van rvo.nl in een kleurvariant met lichtblauw en hemelblauw.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof HomeLichtblauwHemelsblauw>;
type Story = StoryObj<typeof HomeLichtblauwHemelsblauw>;

export const Default: Story = { name: 'Home (Lichtblauw en Hemelsblauw)' };
