import type { Meta, StoryObj } from '@storybook/react-webpack5';
import StelJeVraag from './StelJeVraag';

export default {
  title: "Pagina's/Voorbeelden/www/Stel je vraag (AI chat dialog)",
  component: StelJeVraag,
  // Hidden from the sidebar, only reachable through a direct link
  tags: ['!dev'],
  parameters: {
    docs: {
      description: {
        component: 'Een chatvenster waarin de gebruiker vragen stelt aan een digitale assistent die werkt met AI.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof StelJeVraag>;
type Story = StoryObj<typeof StelJeVraag>;

export const Default: Story = { name: 'Stel je vraag (AI chat dialog)' };
