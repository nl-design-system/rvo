import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Bevestiging from './Bevestiging';

export default {
  title: "Pagina's/Voorbeelden/Bijen op het dak/Bevestiging",
  component: Bevestiging,
  parameters: {
    docs: {
      description: {
        component: 'De bevestiging na het versturen van een aanvraag voor de subsidie Bijen op het dak.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Bevestiging>;
type Story = StoryObj<typeof Bevestiging>;

export const Default: Story = { name: 'Bevestiging' };
