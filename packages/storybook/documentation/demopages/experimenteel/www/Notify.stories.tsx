import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Notify from './Notify';

export default {
  title: "Pagina's/Experimenteel/www/Notify",
  component: Notify,
  parameters: {
    docs: {
      description: {
        component: 'Een pagina over het budget van de ISDE, waarop de gebruiker zich kan aanmelden voor updates.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Notify>;
type Story = StoryObj<typeof Notify>;

export const Default: Story = { name: 'Notify' };
