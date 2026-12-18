import type { Meta, StoryObj } from '@storybook/react-webpack5';
import Content from './Content';

export default {
  title: "Pagina's/Experimenteel/Algemeen/Content",
  component: Content,
  parameters: {
    docs: {
      description: {
        component: 'Een overzicht van de koppen en tekstgroottes voor een contentpagina.',
      },
    },
    status: {
      type: 'WORK IN PROGRESS',
    },
  },
} satisfies Meta<typeof Content>;
type Story = StoryObj<typeof Content>;

export const Default: Story = { name: 'Content' };
