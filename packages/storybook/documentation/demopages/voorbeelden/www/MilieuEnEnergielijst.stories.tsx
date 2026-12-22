import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { MilieuEnEnergielijst } from './MilieuEnEnergielijst';

export default {
  title: "Pagina's/Voorbeelden/www/AI Zoek assistent",
  component: MilieuEnEnergielijst,
  parameters: {
    docs: {
      description: {
        component: 'De Milieu- en Energielijst met een digitale assistent die de filters kiest op basis van een vraag.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof MilieuEnEnergielijst>;
type Story = StoryObj<typeof MilieuEnEnergielijst>;

export const Default: Story = { name: 'AI Zoek assistent' };
