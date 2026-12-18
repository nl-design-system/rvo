import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Loading from './Loading';

export default {
  title: "Pagina's/Experimenteel/Algemeen/Loading",
  component: Loading,
  parameters: {
    docs: {
      description: {
        component: 'Een testpagina voor de laadindicator die laat zien dat er iets wordt geladen.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Loading>;
type Story = StoryObj<typeof Loading>;

export const Default: Story = { name: 'Loading' };
