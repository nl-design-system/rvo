import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Samenvatting from './Samenvatting';

export default {
  title: "Pagina's/Experimenteel/Mijn Percelen/Samenvatting",
  component: Samenvatting,
  parameters: {
    docs: {
      description: {
        component: 'Een samenvatting van de gewijzigde percelen in een tabel.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Samenvatting>;
type Story = StoryObj<typeof Samenvatting>;

export const Default: Story = { name: 'Samenvatting' };
