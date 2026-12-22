import type { Meta, StoryObj } from '@storybook/react-webpack5';
import VoordatUStart from './VoordatUStart';

export default {
  title: "Pagina's/Experimenteel/WBSO/Voordat u start",
  component: VoordatUStart,
  parameters: {
    docs: {
      description: {
        component:
          'De eerste pagina van de WBSO-aanvraag, met wat de gebruiker nodig heeft en waaraan hij moet voldoen.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof VoordatUStart>;
type Story = StoryObj<typeof VoordatUStart>;

export const Default: Story = { name: 'Voordat u start' };
