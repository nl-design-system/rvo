import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Documenten from './Documenten';

export default {
  title: "Pagina's/Voorbeelden/Bijen op het dak/Documenten",
  component: Documenten,
  parameters: {
    docs: {
      description: {
        component: 'De stap in de aanvraag Bijen op het dak waarin de gebruiker offertes en tekeningen uploadt.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Documenten>;
type Story = StoryObj<typeof Documenten>;

export const Default: Story = { name: 'Documenten' };
