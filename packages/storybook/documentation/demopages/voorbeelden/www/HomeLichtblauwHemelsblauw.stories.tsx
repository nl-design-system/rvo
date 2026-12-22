import type { Meta, StoryObj } from '@storybook/react-webpack5';
import HomeLichtblauwHemelsblauw from './HomeLichtblauwHemelsblauw';

export default {
  title: "Pagina's/Voorbeelden/www/Home lichtblauw hemelsblauw",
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

export const Default: Story = { name: 'HomeLichtblauwHemelsblauw' };
