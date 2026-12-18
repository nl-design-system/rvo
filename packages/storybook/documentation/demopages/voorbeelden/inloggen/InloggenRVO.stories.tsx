/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import InloggenRVO from './InloggenRVO';

export default {
  title: "Pagina's/Voorbeelden/Inloggen/Inloggen bij RVO",
  component: InloggenRVO,
  parameters: {
    docs: {
      description: {
        component:
          'Een inlogpagina waarop de gebruiker eerst kiest of hij inlogt als bedrijf, als particulier of voor iemand anders.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof InloggenRVO>;
type Story = StoryObj<typeof InloggenRVO>;

export const Default: Story = { name: 'Inloggen bij RVO' };
